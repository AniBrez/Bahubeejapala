"""Package the portable web app. Preconfiguration is opt-in for a restricted public browser key."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import re, argparse,getpass,json
parser=argparse.ArgumentParser()
parser.add_argument('--browser-key',action='store_true',help='Prompt for a public browser key restricted to your HTTPS website and Street View Static API. The key will be visible to website visitors.')
args=parser.parse_args()
assets=Path('Atlas/assets')
version=re.search(r"VERSION='([0-9.]+)'",(assets/'field.js').read_text())[1]
credential=''
if args.browser_key:
 credential=getpass.getpass('Website-restricted browser key (visible to visitors): ').strip()
 if not re.fullmatch('[a-zA-Z0-9_-]{25,128}',credential):
  raise SystemExit('Invalid key format.')
suffix='-configured' if credential else ''
with ZipFile(f'Bahubeejapala-Web-{version}{suffix}.zip','w',compression=ZIP_DEFLATED) as out:
 for p in sorted(assets.iterdir()):
  if p.name=='web-street.js' and credential:
   js=p.read_text()
   assert js.count("const configured='';")==1
   out.writestr(p.name,js.replace("const configured='';","const configured="+json.dumps(credential)+";"))
  elif p.suffix in {'.js','.html','.css','.ttf','.txt','.webmanifest','.png'}:
   out.write(p,p.name)
 for f in ('CREDITS.md','STREET-VIEW.md'):
  out.write(f)
