"""Check authored files without loading the local third-party reference kit."""
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote

root = Path(__file__).resolve().parents[1]
files = list(root.glob('*.*'))
for folder in ['src', 'scripts', 'content', 'docs', 'tests', '.github']:
    files.extend(p for p in (root / folder).rglob('*') if p.is_file())
count = 0
for path in files:
    if path.suffix == '.py':
        compile(path.read_text(encoding='utf-8'), str(path), 'exec')
    elif path.suffix in ['.js', '.mjs']:
        subprocess.run(['node', '--check', str(path)], check=True, capture_output=True)
    elif path.suffix == '.json':
        json.loads(path.read_text(encoding='utf-8'))
    elif path.suffix == '.md':
        for href in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding='utf-8')):
            if re.match(r'^[a-zA-Z]+:|^#', href):
                continue
            target = unquote(href.split('#')[0])
            if not (path.parent / target).is_file():
                raise SystemExit(f'{path.relative_to(root)}: broken local link: {href}')
    count += 1
ignore = (root / '.gitignore').read_text(encoding='utf-8')
for required in ['/reference/', '/local-media/', '/site/', '/output/', '.env']:
    if required not in ignore:
        raise SystemExit(f'.gitignore is missing {required}')
print(f'PASS: {count} authored files; syntax, JSON, local documentation links and exclusions.')
