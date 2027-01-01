from playwright.sync_api import sync_playwright
from pathlib import Path
import os
from contextlib import contextmanager
@contextmanager
def ui():
 with sync_playwright() as pw:
  exe=os.environ.get('TEST_CHROMIUM')
  b=pw.chromium.launch(executable_path=exe,args=['--disable-gpu','--disable-accelerated-2d-canvas'] if exe else [])
  p=b.new_page(viewport={'width':393,'height':850},is_mobile=True,has_touch=True,device_scale_factor=1)
  p.set_default_timeout(10000)
  p.on('pageerror',lambda e: print("ERR",e))
  p.goto((Path.cwd()/'Atlas/assets/index.html').as_uri());p.wait_for_timeout(200)
  yield p
  b.close()
