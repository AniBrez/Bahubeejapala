from ui import ui
with ui() as p:
 errors=[]
 p.on("pageerror",lambda e:errors.append(e))
 ev=p.evaluate
 assert ev("CARDS.every(c=>!c.pic&&c.r.every(k=>regionName(c.c,k)))")
 ev("mapRound('US',false)")
 p.locator('.bookmark button').first.tap()
 ev("pause();go('home')")
 p.reload()
 ev('resume()')
 assert ev('bm(active()) && active().blind')
 ev("grade(true);advance(0);go('stats')")
 assert ev("allClues().filter(miss).length===1")
 ev("D.session=null;go('home')")
 report=ev("""()=>{let issues=[]; D.mode='guided';D.count=999;launch(CARDS,'Test');while(view==='quiz'){let c=active();if(options().length!==(c.blind?0:4)||document.documentElement.scrollWidth>innerWidth)issues.push(c.id);selectRegion(session.shown||c.r[0]);grade(false);if(!session.results.at(-1).ok)issues.push(c.id);advance(2)}return [session.results.length,issues]}""")
 print(report);assert report==[816,[]]
 print(ev("""()=>{let cv=document.createElement('canvas').getContext('2d');return codes.map(cc=>[cc,Object.entries(MAPS[cc].r).filter(([id,r])=>!cv.isPointInPath(r.path,r.x,r.y,'evenodd')).map(([id,r])=>r.n)])}"""))
 assert not errors
 for cc in ev("codes"):
  n=ev("regionSets['"+cc+"'].length")
  assert ev("""cc=>{mapRound(cc,true);while(view==='quiz'){
   if(!active().blind||!active().sign||options().length)throw Error(active().id);
   selectRegion(active().r[0]);grade(false);advance(2)
  }return session.results.filter(r=>r.ok).length}""",cc)==n
  print(cc,n)
