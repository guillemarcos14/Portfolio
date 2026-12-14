import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, copyFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {once} from 'node:events';
import net from 'node:net';
import {spawn} from 'node:child_process';
import worker from '../scripts/pages-worker.mjs';

test('preview serves route HTML, CMS multipart bytes, HTTP ranges, HEAD and 404', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'portfolio-test-'));
  let child;
  try {
    await mkdir(path.join(dir, 'site', 'desktop'), {recursive: true});
    await mkdir(path.join(dir, 'site', '404'), {recursive: true});
    await writeFile(path.join(dir, 'site', 'desktop', 'index.html'), '<h1>Desktop fixture</h1>');
    await writeFile(path.join(dir, 'site', '404', 'index.html'), '<h1>Not found</h1>');
    await writeFile(path.join(dir, 'site', 'fixture.framercms'), '0123456789');
    await copyFile(new URL('../server.mjs', import.meta.url), path.join(dir, 'server.mjs'));
    const socket = net.createServer();
    socket.listen(0, '127.0.0.1');
    await once(socket, 'listening');
    const port = socket.address().port;
    await new Promise(resolve => socket.close(resolve));
    child = spawn(process.execPath, ['server.mjs'], {
      cwd: dir, env: {...process.env, PORT: String(port)}, stdio: ['ignore', 'pipe', 'pipe']
    });
    await Promise.race([
      once(child.stdout, 'data'),
      once(child, 'exit').then(([code]) => {throw new Error(`Preview exited: ${code}`);})
    ]);
    const base = `http://127.0.0.1:${port}`;
    const page = await fetch(`${base}/desktop`);
    assert.equal(page.status, 200);
    assert.match(page.headers.get('content-type'), /text\/html/);
    assert.match(await page.text(), /Desktop fixture/);
    const cms = await fetch(`${base}/fixture.framercms?range=1-3,7-9`);
    assert.equal(cms.status, 200);
    assert.equal(await cms.text(), '123789');
    const range = await fetch(`${base}/fixture.framercms`, {headers: {range: 'bytes=2-5'}});
    assert.equal(range.status, 206);
    assert.equal(range.headers.get('content-range'), 'bytes 2-5/10');
    assert.equal(await range.text(), '2345');
    const head = await fetch(`${base}/fixture.framercms?range=0-2`, {method: 'HEAD'});
    assert.equal(head.headers.get('content-length'), '3');
    assert.equal(await head.text(), '');
    const missing = await fetch(`${base}/missing`);
    assert.equal(missing.status, 404);
    assert.match(await missing.text(), /Not found/);
  } finally {
    if (child && child.exitCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
    await rm(dir, {recursive: true, force: true});
  }
});

test('Pages worker preserves multipart CMS reads and rejects invalid ranges', async () => {
  const env = {ASSETS: {fetch: async () => new Response('0123456789')}};
  const call = (query, method = 'GET') => worker.fetch(
    new Request(`https://example.test/data.framercms?range=${query}`, {method}), env
  );
  const valid = await call('1-3,7-9');
  assert.equal(valid.status, 200);
  assert.equal(valid.headers.get('content-length'), '6');
  assert.equal(await valid.text(), '123789');
  assert.equal((await call('broken')).status, 400);
  assert.equal((await call('8-3')).status, 416);
  assert.equal((await call('0-100')).status, 416);
  assert.equal((await call(Array(65).fill('0-1').join(','))).status, 400);
  const head = await call('0-2', 'HEAD');
  assert.equal(head.headers.get('content-length'), '3');
  assert.equal(await head.text(), '');
  const ordinary = await worker.fetch(new Request('https://example.test/style.css'), env);
  assert.equal(await ordinary.text(), '0123456789');
});
