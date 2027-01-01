from ui import ui
with ui() as p:
 p.evaluate("D.mode='open'; D.count=999;launch([CARDS[0],...['PH','RU','US','FR','ID','VN'].map(cc=>deck(cc)[0])],'Test')")
 for j in range(7):
  # Test raw taps on unmarked region polygons without using a choice button.
  pos=p.evaluate("""()=>{let c=active(),m=MAPS[c.c],r=m.r[c.r[0]],b=$('canvas').getBoundingClientRect(),w=b.width,h=b.height,s=Math.min((w-58)/1000,(h-30)/m.h);return [b.left+w/2-17+(r.x-500)*s,b.top+h/2+(r.y-m.h/2)*s]}""")
  p.touchscreen.tap(*pos)
  print(p.evaluate('[active().place,session.pick,active().r[0]]'))
  assert p.evaluate("session.pick===active().r[0]")
  p.evaluate("grade(false);advance(3)")
 assert p.evaluate("view==='finish'")
