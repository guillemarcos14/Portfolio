"""Import an authorized local reference kit without downloading or overwriting it."""
import argparse
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--from', dest='source', type=Path, required=True)
args = parser.parse_args()
source = args.source.resolve()
target = root / 'reference'
if target.exists():
    raise SystemExit('reference/ already exists; use a fresh checkout to import another kit.')
if not (source / 'pages' / 'index.html').is_file() or not (source / 'manifest.json').is_file():
    raise SystemExit('Expected manifest.json, pages/index.html and assets/ in the reference kit.')
manifest = json.loads((source / 'manifest.json').read_text(encoding='utf-8'))
for value in manifest.values():
    candidate = (source / value).resolve()
    if not candidate.is_relative_to(source) or not candidate.is_file():
        raise SystemExit(f'Invalid or missing reference asset: {value}')
shutil.copytree(source, target)
print('Imported local reference kit. reference/ is excluded from Git.')
