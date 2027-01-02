"""Package only the portable client for a static web host."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import re
assets=Path('Atlas/assets')
version=re.search(r"VERSION='([0-9.]+)'",(assets/'field.js').read_text())[1]
with ZipFile(f'Bahubeejapala-Web-{version}.zip','w',compression=ZIP_DEFLATED) as out:
 for p in sorted(assets.iterdir()):
  if p.suffix in {'.js','.html','.css','.ttf','.txt','.webmanifest','.png'}:
   out.write(p,p.name)
 for f in ('CREDITS.md','STREET-VIEW.md'):
  out.write(f)
