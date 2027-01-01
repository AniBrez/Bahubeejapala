from ui import ui
import json
with ui() as p:
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 ev=p.evaluate
 p.screenshot(path='home.png')
 print(ev('codes.map(c=>[c,deck(c).length,areas(c).length,deck(c).filter(x=>x.pic).length])'))
 assert ev("CARDS.length===507 && new Set(CARDS.map(c=>c.id)).size===507 && areas('US').length===50 && areas('ID').length===38")
 assert ev("areas('US').every(k=>stateNotes[k] && deck('US').some(c=>!c.extra&&c.r.length===1&&c.r.includes(k)))")
 for cc,n in [('ID',38),('US',50)]:
  ev("countryOpen('"+cc+"')")
  p.screenshot(path=cc+'page.png')
  p.get_by_text('Browse '+('states' if n==50 else 'provinces'),exact=True).tap()
  p.locator('#overlay input').fill('Memphis' if n==50 else 'Bali')
  p.locator('#areaList button').first.tap()
  p.screenshot(path=cc+'guide.png')
  assert ev('view==="guide"')
  ev("goBack()")
  p.locator('.duo .primary').tap()
  print(ev('[session.title,session.ids.length,new Set(session.ids.map(id=>byID[id].r[0])).size]'))
  assert ev('session.ids.length===new Set(session.ids.map(id=>byID[id].r[0])).size && session.ids.length==='+str(n))
  ev('while(view==="quiz"){selectRegion(active().r[0]);grade(false);advance(2)}')
  assert ev('session.results.every(r=>r.ok)')
  ev("go('home')")
 p.locator('[aria-label=Settings]').tap()
 p.get_by_text('App updates').first.tap()
 for code,desc in [(6,'up to date'),(7,'Download 1.5.0'),(0,'verify')]:
  p.route('https://raw.githubusercontent.com/**',lambda r:r.fulfill(status=200,json={'package':'app.atlas.provinces','versionCode':code,'versionName':'1.5.0' if code==7 else '1.4.1','sha256':'a'*64},headers={'Access-Control-Allow-Origin':'*'}))
  p.locator('.checkVersion').tap()
  p.locator(".checkVersion:enabled").wait_for()
  print(p.locator('#updateStatus').inner_text())
  assert desc in p.locator('#overlay').inner_text()
  if code==7:p.screenshot(path='update.png')
  p.unroute('https://raw.githubusercontent.com/**')
 ev("closeSheet();go('home')")
 for i,id in enumerate(['US-cue-pole','ID-cue-trident','ID-cue-palm','US-R02','ID-R73']):
  ev('D.session=null;launch([byID["'+id+'"]],"Test")');p.screenshot(path='card'+str(i)+'.png')
 print(errors);assert not errors
