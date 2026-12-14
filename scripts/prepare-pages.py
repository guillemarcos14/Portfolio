"""Prepare a separate local Cloudflare Pages artifact; never uploads anything."""
from pathlib import Path
import shutil, json, argparse

root = Path(__file__).resolve().parents[1]
source = root / 'site'
parser = argparse.ArgumentParser()
parser.add_argument('--output', default='pages-deploy', help='New folder name inside output/')
args = parser.parse_args()
if Path(args.output).name != args.output or args.output in ('.', '..'):
    raise SystemExit('Use a folder name inside output/.')
target = root / 'output' / args.output
if target.exists():
    raise SystemExit('Output already exists. Preserve/review it before preparing a new package.')
shutil.copytree(source, target)
shutil.copyfile(root / 'scripts' / 'pages-worker.mjs', target / '_worker.js')
(target / '_routes.json').write_text(json.dumps({'version':1,'include':['/assets/framerusercontent.com/cms/*'],'exclude':[]}), encoding='utf-8')
shutil.copyfile(target / '404' / 'index.html', target / '404.html')
files = [p for p in target.rglob('*') if p.is_file()]
oversize = [str(p.relative_to(target)) for p in files if p.stat().st_size > 25*1024*1024]
if oversize or len(files) > 20000:
    raise SystemExit(f'Pages limits exceeded: {oversize}, files={len(files)}')
print(f'Prepared {target}: {len(files)} files; {sum(p.stat().st_size for p in files)} bytes. NOT uploaded.')
