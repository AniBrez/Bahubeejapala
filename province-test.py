"""Test the old storage format, independent progress and province boundaries."""
from ui import ui
with ui() as p:
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 ev=p.evaluate
 ev("""localStorage.setItem('bahubeejapala-maps1',JSON.stringify({
   release:3,progress:{'PH-road-mesh':{n:5,run:2,correct:4}},saved:['PH-road-mesh'],
   mode:'open',count:10,goal:15,days:{'2026-12-31':{n:5,correct:4}},
   session:{ids:['PH-road-mesh'],options:['PH-road-mesh','PH-road-meter','PH-road-double','PH-road-sleeve'],
   i:0,title:'Previous session',mode:'open',results:[],graded:false,pick:'09'}
 }))""")
 p.reload()
 assert ev("""key==='bahubeejapala-maps1' && D.goal===15 && D.mode==='open' && D.saved[0]==='PH-road-mesh' &&
   D.progress['PH-road-mesh'].n===5 && D.days['2026-12-31'].correct===4 && D.session.pick==='09'""")
 ev("phOpen();phStart('full')")
 assert ev("""phIds.length===82 && new Set(D.phRound.keys).size===82 &&
 phIds.every(k=>anchorsPH[k]&&MAPS.PH.r[phMap[k].reg])""")
 for i in range(82):
  k,x,y=ev("""()=>{let {width:w,height:h,left:x,top:y}=$('canvas').getBoundingClientRect(),
   k=D.phRound.keys[D.phRound.i],r=phMap[k],s=Math.min((w-58)/1000,(h-30)/MAPS.PHP.h);
   return [k,x+w/2-17+(r.x-500)*s,y+h/2+(r.y-MAPS.PHP.h/2)*s]}""")
  p.touchscreen.tap(x,y)
  assert ev('D.phRound.pick')==k,k
  if i==3:
   p.reload()
   ev('phOpen();go("locate")')
   assert ev('D.phRound.pick')==k
  ev("phGrade("+('true' if i==7 else 'false')+");phNext()")
 assert ev("view==='phDone'&&phSummary.results.filter(x=>!x.ok).length===1")
 ev("phStart('retry')")
 assert ev("D.phRound.keys.length===1 && D.session.pick==='09'")
 ev('resume()')
 assert ev("view==='quiz' && active().id==='PH-road-mesh' && session.pick==='09'")
 for cc in ['PH','ID']:
  ev("go('home');openRoads('"+cc+"');startPairs()")
  for i in range(10):
   ev("pickPair(poleRun.items[poleRun.i].side)")
   p.locator('button.primary').first.click()
  assert ev("document.body.innerText.includes('10 / 10')")
 assert not errors,errors
 print('Old data, 82 province taps, pause and retry, both pole sets passed.')
