from ui import ui
with ui() as p:
 for size in [(393,850),(345,690),(420,897)]:
  p.set_viewport_size(dict(width=size[0],height=size[1]))
  print(size,p.evaluate("""()=>{let a=[]; for(let cc of codes){atlasChange(cc);let m=MAPS[cc],cv=$('canvas'),b=cv.getBoundingClientRect(),w=b.width,h=b.height,s=Math.min((w-58)/1000,(h-30)/m.h);
 for(let k of new Set(deck(cc).flatMap(c=>c.r))){atlasSelect('');let r=m.r[k],x=Math.round(b.left+w/2-17+(r.x-500)*s),y=Math.round(b.top+h/2+(r.y-m.h/2)*s);let el=document.elementFromPoint(x,y);if(el!==cv){a.push([cc,r.n,el.tagName]); continue}cv.onpointerup({pointerId:1,clientX:x,clientY:y});if(atlasPick!==k)a.push([cc,r.n,atlasPick])}}return a}"""))
