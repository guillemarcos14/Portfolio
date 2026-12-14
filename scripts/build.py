"""Reproducible local edition. Reference files are never modified."""
from pathlib import Path
import json, re, shutil, runpy
from bs4 import BeautifulSoup

ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'reference'
OUT=ROOT/'site'
runpy.run_path(str(ROOT/'scripts'/'make-translations.py'))
copy=json.loads((ROOT/'content'/'copy.json').read_text(encoding='utf-8'))
image_map=json.loads((ROOT/'content'/'image-map.json').read_text(encoding='utf-8'))
if not (SRC/'manifest.json').is_file():
    raise SystemExit('Missing local reference. Import your authorized template kit: python scripts/import-reference.py --from PATH. See docs/development.md.')
manifest=json.loads((SRC/'manifest.json').read_text(encoding='utf-8'))
home_refresh=json.loads((ROOT/'content'/'home-refresh.json').read_text(encoding='utf-8')).get('enabled',False) if (ROOT/'content'/'home-refresh.json').exists() else False

# The original template/runtime is a separately supplied local dependency.
missing = [str(p) for p in (SRC/'pages'/'index.html', SRC/'manifest.json') if not p.exists()]
if missing:
    raise SystemExit('Missing local reference. See docs/development.md; no third-party template is distributed here.')
missing_assets = [path for path in manifest.values() if not (SRC/path).is_file()]
if missing_assets:
    raise SystemExit(f'Incomplete reference kit: {len(missing_assets)} missing files.')

links={
 'https://www.docdroid.net/WyjIuyO/fake-resume-pdf':'/cv/Guillem-Arcos-CV.pdf',
 'https://gmail.com':'mailto:guillemarcos23@gmail.com',
 'https://instagram.com':'https://www.instagram.com/guillemarcos14/',
 'https://x.com/_nick404_':'https://www.linkedin.com/in/guillem-arcos-gonzalez-97092a178/',
 'https://x.com':'https://www.linkedin.com/in/guillem-arcos-gonzalez-97092a178/'
}
assetmap={k:'/'+v for k,v in manifest.items() if v.startswith('assets/')}
# A single substitution pass avoids replacements changing their own output.
copy_re=re.compile('|'.join(re.escape(k) for k in sorted(copy,key=len,reverse=True) if k != ':4'))
assets_re=re.compile('|'.join(re.escape(k) for k in sorted(assetmap,key=len,reverse=True)))

def personalize(t):
    t=copy_re.sub(lambda m:copy[m.group()],t)
    return t.replace('>:4<','>:2023<').replace('`:4`','`:2023`').replace('\":4\"','\":2023\"')

framework=('framer.','react.','motion.','rolldown-runtime.','Audio.')
for source in SRC.rglob('*'):
    if not source.is_file() or source.name.endswith('.original') or source.name in ['manifest.json','errors.json']:
        continue
    relative=source.relative_to(SRC)
    if relative.parts[0]=='pages':
        route=relative.relative_to('pages')
        target=OUT/('index.html' if str(route)=='index.html' else str(route.with_suffix(''))+'/index.html')
    else:
        target=OUT/relative
    target.parent.mkdir(parents=True,exist_ok=True)
    if source.suffix not in ['.html','.mjs','.js','.css','.json','.svg']:
        shutil.copyfile(source,target); continue
    t=source.read_text(encoding='utf-8')
    if source.suffix=='.html':
        try: t=t.encode('latin1').decode('utf-8')
        except (UnicodeEncodeError,UnicodeDecodeError): pass
    # Replace CMS dynamic URL expressions before resolving asset URLs.
    t=re.sub(r'new URL\(`\./(CzG64WRW1-[^`]+\.framercms)`,`https://framerusercontent.com/modules/[^`]+`\)\.href\.replace\(`/modules/`,`/cms/`\)',
             lambda m:'new URL('+json.dumps('/assets/framerusercontent.com/cms/3MBmbKEaiSmiSYcYfQIl/YlUOVsjiy7dfjn6iqDna/'+m[1])+',location.origin).href',t)
    t=assets_re.sub(lambda m:assetmap[m.group()],t)
    # Personalize Music tracks while retaining the original player controls.
    t=t.replace('/assets/framerusercontent.com/assets/ghvbW1JDsXyMgZZxspjtJZXa9k.mp3',
                '/music/soldadito-marinero.mp3')
    t=t.replace('/assets/framerusercontent.com/assets/SCandLABpxeNSduIIz9TkTVN2AY.mp3',
                '/music/no-puedo-vivir-sin-ti.mp3')
    t=t.replace('/assets/framerusercontent.com/assets/PfGEC4uLGY8UOZviWIHhlwV02c.mp3',
                '/music/mediterraneo.mp3')
    for original,replacement in image_map.items():
        for prefix in ['https://framerusercontent.com/images/', '/assets/framerusercontent.com/images/']:
            t=t.replace(prefix+original,replacement)
    # Also handle escaped JSON links embedded in handover data.
    for a,b in links.items(): t=t.replace(a,b)
    if not source.name.startswith(framework): t=personalize(t)
    if source.name.startswith('script_main.'):
        # Resolve the new local case study through the existing project shell.
        t=t.replace('decodeURIComponent(location.pathname)', '(location.pathname.replace(/\\/$/,"")==="/portfolio/anonymizer"?"/portfolio/papernote":decodeURIComponent(location.pathname))')
        # Register About as a real client route, sharing the original window module.
        portfolio_route=re.search(r'PPgENBHh8:(\{elements:\{\},page:C\(\(\)=>import\(`[^`]+`\)\),path:`/portfolio`\})',t)
        if not portfolio_route: raise RuntimeError('Portfolio route definition changed')
        t=t.replace(portfolio_route[0], portfolio_route[0]+',aboutLocal:'+portfolio_route[1].replace('path:`/portfolio`','path:`/about`'))
        # The captured handover belongs to the published Framer deployment.
        # Resolve the local route and mount the same React tree without trying
        # to hydrate a server snapshot from that different deployment.
        t=t.replace('U(!0,e)','U(!1,e)')
        # Do not mount the original third-party promotional badge.
        t=re.sub(r'\(function\(\)\{Y&&a\(\(\)=>\{_\(document\.getElementById\(`__framer-badge-container`\).*?\}\)\}\)\(\)', '', t)
    if source.name.startswith('yLYOAdtrlySPrpcyQuTlzjOqoolR37FJ1G7XMA5MwXk.'):
        # The startup melody is owned by startup-sound.js at the password screen.
        t=t.replace('playing:!0', 'playing:!1')
        # Continue from the password screen opens the bare desktop.
        t=t.replace('webPageId:`Mz0ckimwT`', 'webPageId:`dZWy28WKY`')
    if source.name.startswith('RgUDBr2x8g1BDc6rznCS1JCG7GU0PVWGVdFBlAZpOX4.'):
        # One alert per My PC visit, managed with the startup sound controller.
        t=t.replace('playing:!0', 'playing:!1')
    if source.name.startswith('CzG64WRW1.'):
        # Adapt decoded CMS values without changing serialized byte offsets.
        t='import {localizeCmsString} from "/cms-copy.mjs";\n'+t
        t=t.replace('return this.decoder.decode(t)', 'return localizeCmsString(this.decoder.decode(t))')
    # The original custom snippet is re-executed by Framer on navigation.
    t=t.replace('const clickDown', 'var clickDown').replace('const clickUp', 'var clickUp')
    t=t.replace("Retro '98 Portfolio", 'Guillem Arcos | Portfolio')
    t=t.replace('/assets/framerusercontent.com/images/97Zc0zw4nM87xhO3n8HHwelPAA.svg', '/icons/profile-pixel.svg')
    t=t.replace('/assets/framerusercontent.com/images/jnYlTGKIz34DPhCuFhTQgRsOio.png', '/icons/git-pixel.svg')
    t=t.replace('Travel back to the Windows 98 era with this portfolio template! Designed for developers, designers, and creatives, effortlessly showcase your work with a CMS-powered portfolio. Connect directly with clients through the classic desktop interface.',
                'Portfolio de Guillem Arcos González. Ingeniería Multimedia, desarrollo de productos con inteligencia artificial y trayectoria en baloncesto profesional.')
    if source.suffix=='.html':
        # Static hosts canonicalize directory routes with a trailing slash.
        # Normalize before the original router mounts, without a redirect loop.
        t=t.replace('<head>', '<head><script>if(location.pathname.length>1&&location.pathname.endsWith("/"))history.replaceState(history.state,"",location.pathname.replace(/\\/+$/,"")+location.search+location.hash);</script>', 1)
        t=t.replace('<html lang="en"','<html lang="es"')
        t=t.replace("<title>Retro '98 Portfolio</title>",'<title>Guillem Arcos | Portfolio</title>')
        t=re.sub(r'<script[^>]*src="https://events.framer.com/[^>]*></script>','',t)
        t=t.replace('</head>','<script defer src="/language.js"></script><script defer src="/personalize.js"></script><script defer src="/startup-sound.js"></script><script defer src="/anonymizer.js"></script><script defer src="/desktop-folder.js"></script><link rel="stylesheet" href="/desktop-additions.css"></head>')
        t=t.replace('</head>','<link rel="stylesheet" href="/branding.css"></head>')
        if home_refresh:
            t=t.replace('</head>','<link rel="stylesheet" href="/home-refresh.css"><script defer src="/home-refresh.js"></script></head>')
        soup=BeautifulSoup(t,'html.parser')
        for node in list(soup.select('a[href*="framer.link"],a[href*="framer.com"],a[href*="nick404.com/templates/"],#__framer-badge-container,meta[name="generator"]')):
            if node.parent is not None: node.decompose()
        t=str(soup)
        # Relative links on nested project routes must remain root-relative.
        t=re.sub(r'href="\./([^"#]*)',r'href="/\1',t)
    target.write_text(t,encoding='utf-8')

(OUT/'copy.json').write_text(json.dumps(copy,ensure_ascii=False),encoding='utf-8')
(OUT/'cms-copy.mjs').write_text('const copy='+json.dumps(copy,ensure_ascii=False)+';\nconst images='+json.dumps(image_map)+';\nexport function localizeCmsString(value){if(Object.hasOwn(copy,value))return copy[value];for(const [name,url] of Object.entries(images)){value=value.replaceAll("https://framerusercontent.com/images/"+name,url).replaceAll("/assets/framerusercontent.com/images/"+name,url);}return value.replaceAll("https://framerusercontent.com/images/", "/assets/framerusercontent.com/images/");}\n',encoding='utf-8')
(OUT/'cv').mkdir(exist_ok=True)
# Optional public CV files are supplied locally, never committed.
for name in ['Guillem-Arcos-CV.pdf', 'Guillem-Arcos-CV-EN.pdf']:
    source=ROOT/'local-media'/'cv'/name
    if source.is_file(): shutil.copyfile(source,OUT/'cv'/name)

shutil.copyfile(ROOT/'src'/'personalize.js',OUT/'personalize.js')
shutil.copyfile(ROOT/'src'/'branding.css',OUT/'branding.css')
for name in ['language.js', 'startup-sound.js', 'anonymizer.js', 'desktop-folder.js', 'desktop-additions.css']:
    shutil.copyfile(ROOT/'src'/name, OUT/name)
shutil.copyfile(ROOT/'content'/'translations.en.json', OUT/'translations.en.json')
shutil.copytree(ROOT/'assets'/'anonymizer',OUT/'anonymizer',dirs_exist_ok=True)
# Reuse the existing project window and router; the added page owns its content.
(OUT/'portfolio'/'anonymizer').mkdir(exist_ok=True)
shutil.copyfile(OUT/'portfolio'/'papernote'/'index.html',OUT/'portfolio'/'anonymizer'/'index.html')
(OUT/'icons').mkdir(exist_ok=True)
shutil.copyfile(ROOT/'src'/'git.svg',OUT/'icons'/'git.svg')
shutil.copyfile(ROOT/'src'/'linkedin.svg',OUT/'icons'/'linkedin.svg')
shutil.copyfile(ROOT/'src'/'basketball-computer.svg',OUT/'icons'/'basketball-computer.svg')
for icon in ['swift', 'javascript', 'postgresql']:
    shutil.copyfile(ROOT/'src'/(icon+'.svg'),OUT/'icons'/(icon+'.svg'))
for icon in ['swift', 'javascript', 'postgresql', 'git', 'cv']:
    shutil.copyfile(ROOT/'src'/(icon+'-pixel.svg'),OUT/'icons'/(icon+'-pixel.svg'))
shutil.copytree(ROOT/'assets'/'personal',OUT/'personal',dirs_exist_ok=True)
# Music and sports photos require a separately supplied local media kit.
for name in ['music', 'personal']:
    source=ROOT/'local-media'/name
    if source.is_dir(): shutil.copytree(source,OUT/name,dirs_exist_ok=True)
if home_refresh:
    for name in ['home-refresh.css','home-refresh.js']:
        shutil.copyfile(ROOT/'src'/name,OUT/name)
    source=ROOT/'local-media'/'home-refresh'
    if source.is_dir(): shutil.copytree(source,OUT/'home-refresh',dirs_exist_ok=True)
(ROOT/'reference'/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Built {sum(1 for p in OUT.rglob("*") if p.is_file())} files in {OUT}')

(OUT/'about').mkdir(exist_ok=True)
shutil.copyfile(OUT/'portfolio'/'index.html',OUT/'about'/'index.html')

shutil.copyfile(ROOT/'src'/'profile-pixel.svg',OUT/'icons'/'profile-pixel.svg')

with (OUT/'desktop-additions.css').open('a',encoding='utf-8') as css_out:
    css_out.write('\n'+(ROOT/'src'/'about-native-menu.css').read_text(encoding='utf-8'))
