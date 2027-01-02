from ui import ui
import json
with ui() as p:
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 ev=p.evaluate
 p.add_init_script('window.Street={ready:()=>false}')
 p.reload()
 p.locator('[aria-label=Settings]').tap()
 p.get_by_text('App updates').first.tap()
 for code,desc in [(10,'up to date'),(11,'Download 2.1.1'),(0,'verify')]:
  p.route('https://raw.githubusercontent.com/**',lambda r:r.fulfill(status=200,json={'package':'app.atlas.provinces','versionCode':code,'versionName':'2.1.1' if code==11 else '2.1.0','sha256':'a'*64},headers={'Access-Control-Allow-Origin':'*'}))
  p.locator('.checkVersion').tap()
  p.locator(".checkVersion:enabled").wait_for()
  print(p.locator('#updateStatus').inner_text())
  assert desc in p.locator('#overlay').inner_text()
  p.unroute('https://raw.githubusercontent.com/**')
 ev("closeSheet();go('home')")
 assert not errors,errors
