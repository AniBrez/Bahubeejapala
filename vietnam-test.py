"""Vietnam lookup, blind map practice, pole comparisons and narrow layouts."""
from ui import ui

with ui() as p:
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 ev=p.evaluate
 p.locator("button[onclick*=vnOpen]").first.tap()
 assert ev("""view==='vnGuide' && vnRows.length===34 && vnRows.flatMap(r=>r.names).length===63 &&
   new Set(vnRows.map(r=>r.id)).size===34 && vnCards.every(c=>c.r.every(k=>vnRegions[k])) &&
   vnTopics.map(t=>vnPool(t).length).join()==='14,12,8,6,12,7' &&
   vnCards.filter(c=>c.extra).length===250 && vnPool('plate').length===80 &&
   new Set(vnPool('plate').map(c=>c.art)).size===80 && vnPool('phone').length===63""")
 ev("vnTab('Index')")
 for q,area in [('Dak Nong','Lâm Đồng'),('Bình Thuận','Lâm Đồng'),('86','Lâm Đồng'),
                ('0252','Lâm Đồng'),('+84 252 3812345','Lâm Đồng'),('Ha Giang','Tuyên Quang'),
                ('Thua Thien Hue','Huế'),('Hoi An','Đà Nẵng')]:
  p.locator('#vnInput').fill(q)
  assert area in p.locator('#vnResults b').all_text_contents(),q
 p.locator('#vnResults button').first.tap()
 assert p.locator('#overlay canvas').is_visible()
 ev("goBack();vnTab('Drills');vnPair()")
 for i in range(10):
  ev("pickPair(poleRun.items[poleRun.i].side)")
  p.locator('button.primary').first.tap()
 assert '10 / 10' in p.locator('body').inner_text()
 ev("goBack()")
 assert ev("view==='vnGuide' && vnPage==='Drills'")
 print('Lookup, map preview and pole comparisons passed')
 for kind,n in [('now',34),('old',30)]:
  ev("vnSet('"+kind+"',true)")
  assert ev('new Set(session.ids).size')==n
  for i in range(n):
   assert ev('active().blind && options().length===0 && !session.pick')
   k,x,y=ev("""()=>{let {width:w,height:h,left:x,top:y}=$('canvas').getBoundingClientRect(),
    k=active().r[0],r=MAPS.VN.r[k],s=Math.min((w-58)/1000,(h-30)/MAPS.VN.h);
    return [k,x+w/2-17+(r.x-500)*s,y+h/2+(r.y-MAPS.VN.h/2)*s]}""")
   p.touchscreen.tap(x,y)
   assert ev('session.pick')==k,(i,k,ev('session.pick'))
   if i==3:
    p.reload()
    ev('resume()')
    assert ev('session.pick')==k
   ev("grade(false);advance(2)")
  assert ev("view==='finish' && session.results.every(r=>r.ok)")
  ev("vnOpen('Drills')")
  print(n,kind,'map taps passed')
 for w in [320,393,430]:
  p.set_viewport_size(dict(width=w,height=740))
  assert ev("""()=>{for(let t of ['Index','Guide','Drills']){
   vnTab(t);document.querySelectorAll('.vnNote').forEach(d=>d.open=true);
   if(document.documentElement.scrollWidth>innerWidth)return false}return true}"""),w
 ev("goBack()")
 assert ev("view==='home'")
 assert not errors,errors
 print('Narrow screen layout and back navigation passed')
