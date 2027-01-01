"""Exercise the web layer with a fake native bridge. No Maps API key or requests."""
from ui import ui
import re
from pathlib import Path

with ui() as p:
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 ev=p.evaluate
 requests=[]
 image=Path('Atlas/assets/photos/p1.webp').read_bytes()
 status=200
 def fulfill(route):
  requests.append(route.request.url)
  route.fulfill(status=status,body=image if status==200 else b'',content_type='image/webp')
 p.route('https://poles.invalid/**',fulfill)
 p.add_init_script("""let connected=false;window.Street={
 ready:()=>connected,storeKey:k=>{connected=!!k;return true},status:()=>window.code||0}""")
 p.reload()
 def waitimg(n=1):
  p.wait_for_function("n=>[...document.querySelectorAll('.svBox img')].filter(i=>i.complete&&i.naturalWidth).length===n",arg=n)
 def shot(n):
  if __import__('os').getenv('SCREENSHOTS'):p.screenshot(path=n+'.png')
 assert ev("""sceneList.length===28 && streetPairs.length===12 &&
   new Set(sceneList.map(s=>s.pano)).size===sceneList.length &&
   sceneList.every(s=>(!s.card||byID[s.card])&&s.pano.length===22&&new Set([s.where,...s.others]).size===3) &&
   streetPairs.every(([a,b])=>streetScenes[a].cc===streetScenes[b].cc)"""),ev('sceneList.filter(s=>s.card&&!byID[s.card]||s.pano.length!==22)')
 p.locator('button[onclick*=svOpen]').first.tap()
 assert ev("view==='streetHub'")
 ev("svStart('study',['fork'])")
 assert not requests and ev("!!$('#svConnect') && !$('.map')")
 ev('goBack();settings()')
 p.locator('#overlay button[onclick="svSettings()"]').tap()
 p.locator('#svKey').fill('bad')
 ev("svStore(false)")
 assert ev("!streetReady()&&$('#svMessage').textContent.length>0")
 p.locator('#svKey').fill('fake_for_test_only_'+'x'*20)
 ev("svStore(false)")
 assert ev("streetReady() && !JSON.stringify(localStorage).includes('fake_for_test') && !$('#svKey').value")
 shot('keytest')
 p.locator('#svTest button').first.tap()
 waitimg()
 assert len(requests)==1 and ev('streetUsed()===1')
 ev('closeSheet()');shot('shub')
 ev("svFilter('PH');svStart('guess')")
 waitimg();shot('sguess')
 assert ev("D.svRun.items.length===8 && !$('.map') && !$('#svResponse').innerText.includes('Ladder above concrete')")
 ev('svAngle(false)');waitimg()
 ev('svAngle(false);svPick(D.svRun.items[0].choices.indexOf(D.svRun.items[0].answer))')
 assert len(requests)==3 and ev('D.svRun.items[0].ok')
 shot('sresult')
 ev('svNext()'); waitimg()
 ev('svPick(-1);svNext()');waitimg()
 ev('goBack()')
 p.reload()
 ev("Street.storeKey('test');svOpen()")
 p.locator("button[onclick*=svCountry]").first.tap()
 waitimg()
 assert ev("D.svRun.i===2 && svCountry==='PH'")
 ev("svStart('pair',null,false,true)");waitimg(2);shot('spair')
 count=len(requests)
 p.get_by_text('Enlarge photos',exact=True).tap()
 assert ev("!!$('.svStack')") and count==len(requests)
 p.get_by_text('Side by side',exact=True).tap()
 assert ev("!$('.svStack')") and count==len(requests)
 assert ev("D.svRun.items.length===3")
 for i in range(3):
  waitimg(2)
  ev('svPick('+('0' if i==0 else '-1')+')')
  ev('svNext()')
 assert ev("document.body.textContent.includes('Round complete')")
 ev('svAgain()');waitimg(2)
 assert ev("D.svRun.items.length>=2")
 ev("goBack();svStart('study',['mesh'])");waitimg()
 assert ev("view==='streetStudy'&&document.body.innerText.includes('Open lattice')")
 ev("goBack();goBack();openDetail('PH-road-mesh')")
 p.locator('button[onclick*=svOpen]').first.tap()
 waitimg();assert ev("view==='streetStudy' && !$('.map')")
 ev('goBack()')
 assert ev("view==='detail' && !!$('.map')")
 status=404
 ev("window.code=404;svOpen('ID','fork')")
 p.get_by_text('Panorama unavailable.',exact=False).wait_for()
 status=200
 p.locator('.svBox button').first.tap();waitimg()
 start=len(requests)
 ev("D.streetUsage={date:day(),n:250};go('streetStudy')")
 assert ev("$('.svBox').innerText.includes('Daily device limit')") and start==len(requests)
 ev("D.streetUsage={date:day(-1),n:250};go('streetStudy')")
 waitimg()
 assert ev("streetUsed()===1")
 for w in [320,393,430]:
  p.set_viewport_size(dict(width=w,height=740))
  for mode,n in [('pair',2),('guess',1)]:
   ev("svCountry='All';svStart('"+mode+"',null,false,true)")
   waitimg(n)
   assert ev('document.documentElement.scrollWidth<=innerWidth'),(w,mode)
   ev("svPick(0)")
   assert ev('document.documentElement.scrollWidth<=innerWidth'),(w,mode)
 ev("svSettings();svStore(true)")
 assert ev("!streetReady() && !$('.svBox img')")
 assert all(re.fullmatch(r'https://poles.invalid/[0-9-]+\?pano=[A-Za-z0-9_-]{22}&heading=[0-9.]{1,7}&pitch=-?[0-9.]{1,6}&fov=[0-9]{1,3}',u) for u in requests)
 assert not errors,errors
 print("28 distinct panorama IDs, 12 pairs, key handling, requests, angles, retries, skip, daily cap, resume, navigation and widths passed.")
