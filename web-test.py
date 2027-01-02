"""Exercise the web request path with local fixtures and actual polygon taps."""
from ui import ui
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
with ui() as p:
 errors=[];calls=[];root=Path('Atlas/assets')
 p.on('pageerror',lambda e:errors.append(str(e)))
 def asset(route):
  f=urlsplit(route.request.url).path.split('/')[-1] or 'index.html'
  route.fulfill(path=root/f) if (root/f).is_file() else route.abort()
 def image(route):
  calls.append((parse_qs(urlsplit(route.request.url).query),route.request.headers.get('referer')))
  route.fulfill(path=root/'icon.png',content_type='image/png',headers={'Cache-Control':'no-store'})
 p.route('https://trainer.test/**',asset)
 p.route('https://maps.googleapis.com/**',image)
 p.goto('https://trainer.test/')
 ev=p.evaluate
 assert not calls
 ev('settings();svSettings()')
 assert 'https://trainer.test/*' in p.locator('#overlay').inner_text()
 p.locator('#svKey').fill('browser-fixture-'+'x'*25)
 ev('svStore(false);svTest()')
 p.locator('#svTest img').wait_for()
 ev('closeSheet();D.count=999;practiceScenes("All")')
 assert ev('D.svRun.items.length===84')
 for j in range(84):
  p.locator('.svBox img').wait_for(state='attached')
  assert ev("!$('.svChoices')&&!$('.svNote')&&!!$('#svResponse canvas')")
  p.locator('canvas').scroll_into_view_if_needed()
  k,x,y=ev("""()=>{let {width:w,height:h,left:x,top:y}=$('canvas').getBoundingClientRect(),
    t=D.svRun.items[D.svRun.i],s=streetScenes[t.ids[0]],m=MAPS[s.cc],k=s.areas[0],r=m.r[k],z=Math.min((w-58)/1000,(h-30)/m.h);
    return [k,x+w/2-17+(r.x-500)*z,y+h/2+(r.y-m.h/2)*z]}""")
  p.touchscreen.tap(x,y)
  assert ev("D.svRun.items[D.svRun.i].mapPick")==k,(j,k,ev('D.svRun.items[D.svRun.i]'))
  if j==1:
   p.reload();ev('svResume()')
   p.locator('.svBox img').wait_for(state='attached')
   assert ev("D.svRun.items[1].mapPick")==k
  ev("svCheck(false)")
  assert ev("D.svRun.items[D.svRun.i].ok&&!!$('.svNote')&&!!$('canvas')")
  ev('svNext()')
 assert len(calls)==86,len(calls)
 assert all(v['key'][0].startswith('browser-fixture') and h=='https://trainer.test/' and v['size']==['640x480'] for v,h in calls)
 assert ev("!localStorage.getItem(key).includes('browser-fixture')")
 ev('svExit();svSettings();svStore(true)')
 assert not ev('streetReady()')
 assert not errors,errors
 print('Web browser credentials, request headers and 84 direct map taps passed')
