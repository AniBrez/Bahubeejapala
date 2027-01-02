"""Test the actual request shapes against the native allowlist without spending quota."""
from ui import ui
from pathlib import Path
from urllib.parse import urlsplit
import re
allowed=re.search(r'const-string v1, "(\(\?:pano=.*)"',Path('Atlas/smali/app/atlas/provinces/StreetClient.smali').read_text())[1]
with ui() as p:
 errors=[];calls=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def fulfill(route):
  calls.append(urlsplit(route.request.url).query)
  route.fulfill(path='Atlas/assets/icon.png',content_type='image/png')
 p.route('https://poles.invalid/**',fulfill)
 p.add_init_script('window.Street={ready:()=>true, status:()=>404}')
 p.reload()
 ev=p.evaluate
 ids=ev('sceneList.map(x=>x.id)')
 assert len(set(ids))==84
 assert ev("sceneList.every(s=>s.areas?.length&&s.areas.every(k=>regionName(s.cc,k)))")
 assert ev("new Set(Object.values(vietnamZones).join(' ').split(' ')).size===34")
 assert ev("codes.every(c=>sceneList.filter(s=>s.cc===c&&s.location).length===8)")
 ev("countryOpen('PH');$('.sceneGroups details').open=true")
 def load(cmd,n=1):
  ev(cmd)
  p.locator('.svBox img').nth(n-1).wait_for(state='attached')
 for i in ids:
  load("svOpen(streetScenes['"+i+"'].cc,'"+i+"')")
  assert p.locator('#svResponse canvas').is_visible()
  ev("goBack()")
 assert ev("$('.sceneGroups details').open")
 assert len(calls)==84 and ev("streetUsed()") == 84
 load("svOpen('US','US-moab')")
 load('svTurn(90)')
 assert 'heading=125&' in calls[-1]
 load('svAngle(false)')
 assert 'fov=45' in calls[-1]
 load("goBack();D.count=999;practiceScenes('All')")
 assert ev('D.svRun.items.length===84 && !!$("#svResponse canvas")')
 ev("svCheck(true);goBack()")
 p.reload()
 load("svResume()")
 assert ev("D.svRun.items[0].skip && !!$('.svNote')")
 load("goBack();D.svRun=null;practiceScenes('All','Poles','pair')",2)
 assert ev("D.svRun.items.length===12")
 for i in range(12):
  ev("()=>{const t=D.svRun.items[D.svRun.i];svChoosePhoto(t.ids.indexOf(t.answer));t.mapPick=streetScenes[t.answer].areas[0];svCheck(false)}")
  if i<11:load('svNext()',2)
  else:ev('svNext()')
 assert ev('D.svRun.items.every(x=>x.ok)')
 assert ev('streetUsed()')==len(calls)
 assert all(re.fullmatch(allowed,x) for x in calls),[x for x in calls if not re.fullmatch(allowed,x)]
 ev("D.streetUsage.n=250;svOpen('ID','trap')")
 assert 'Daily device limit' in p.locator('body').inner_text()
 assert not errors,errors
 print('84 views, angles, reload, 12 pairs, native request format and cap passed')
