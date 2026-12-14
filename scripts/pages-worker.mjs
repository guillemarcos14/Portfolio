// Preserve Framer's query-based, inclusive, multipart CMS byte reads.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.endsWith('.framercms') || !url.searchParams.has('range')) {
      return env.ASSETS.fetch(request);
    }
    const ranges = url.searchParams.get('range').split(',');
    if (ranges.length > 64 || ranges.some(value => !/^\d+-\d+$/.test(value))) {
      return new Response('Invalid range', {status: 400});
    }
    url.searchParams.delete('range');
    const headers = new Headers(request.headers);
    headers.delete('range');
    headers.delete('if-none-match');
    headers.delete('if-modified-since');
    const source = await env.ASSETS.fetch(new Request(url, {headers}));
    if (!source.ok) return source;
    const bytes = new Uint8Array(await source.arrayBuffer());
    const parts = ranges.map(value => value.split('-').map(Number));
    if (parts.some(([start,end]) => !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || end >= bytes.length)) {
      return new Response('Range out of bounds', {status: 416});
    }
    const result = new Uint8Array(parts.reduce((total,[start,end]) => total + end - start + 1, 0));
    let offset = 0;
    for (const [start,end] of parts) {
      result.set(bytes.subarray(start,end+1),offset);
      offset += end-start+1;
    }
    return new Response(request.method === 'HEAD' ? null : result, {
      headers: {'Content-Type':'application/octet-stream','Content-Length':String(result.length),'Cache-Control':'no-cache'}
    });
  }
};
