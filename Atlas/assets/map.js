'use strict';
let mapObserver, currentMap;
function mapMarkup(cc){
 return '<section class="map"><canvas aria-label="Interactive region map"></canvas><div class="tools"><button aria-label="Zoom in" data-zoom="1.6">+</button><button aria-label="Zoom out" data-zoom=".625">−</button><button aria-label="Reset view" data-zoom="0">'+icon('focus')+'</button></div><button class="expand" aria-label="Toggle fullscreen map">'+icon('expand')+'</button>'+(cc==='TR'?'<span class="mapnote">© OpenStreetMap</span>':'')+'</section>';
}
function openMap(cc,{opts=[],targets=[],pick=null,choose=null,atlas=false,blind=false}={}){
 const box=document.querySelector('.map'),cv=box.querySelector('canvas'),ctx=cv.getContext('2d'),m=MAPS[cc],rs=m.r;
 const provinces=cc==='PHP';
 if(provinces){cv.setAttribute('aria-label','Philippine province map');m.shade??=new Path2D(m.context)}
 const ids=Object.keys(rs).sort((a,b)=>rs[b].a-rs[a].a);
 ids.forEach(k=>rs[k].path??=new Path2D(rs[k].d));
 let w,h,x,y,s,z=1,dx=0,dy=0,labels=[],touches=new Map(),drag=false,down;
 const xy=k=>[x+s*rs[k].x,y+s*rs[k].y];
 function draw(){
  const dpi=Math.min(window.devicePixelRatio||1,2.5);
  w=cv.clientWidth;h=cv.clientHeight;
  if(!w||!h)return;
  if(cv.width!==Math.round(w*dpi)||cv.height!==Math.round(h*dpi)){cv.width=Math.round(w*dpi);cv.height=Math.round(h*dpi)}
  ctx.setTransform(dpi,0,0,dpi,0,0);ctx.clearRect(0,0,w,h);
  s=z*Math.min((w-58)/1000,(h-30)/m.h);
  dx=Math.min(s*500+w*.32,Math.max(-s*500-w*.32,dx));
  dy=Math.min(s*m.h*.5+h*.32,Math.max(-s*m.h*.5-h*.32,dy));
  x=w/2-500*s+dx-17;y=h/2-m.h*s/2+dy;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineWidth=.72/s;
  if(provinces){ctx.fillStyle='#49545a';ctx.fill(m.shade,'evenodd')}
  for(const k of ids){
   let fill=atlas?regionColor(cc,k):'#385361';
   if(provinces||blind)fill='#70a8b8';
   if(opts.includes(k)&&!targets.length)fill='#578799';
   if(k===pick)fill=targets.length?'#da765d':'#efac62';
   if(targets.includes(k))fill='#94d765';
   ctx.fillStyle=fill;ctx.strokeStyle=provinces?'#10252e':'#13252d';ctx.fill(rs[k].path,'evenodd');ctx.stroke(rs[k].path)
  }ctx.restore();
  labels=[];
  if(provinces||blind){
   // Preserve a visible tap target on tiny islands at country scale.
   for(let id of ids)if(rs[id].a*s*s<40){
    let [u,v]=xy(id);ctx.beginPath();ctx.arc(u,v,2.35,0,Math.PI*2);
    ctx.fillStyle=targets.includes(id)?'#b7f775':pick===id?'#ffad65':'#70a8b8';ctx.fill()
   }
   if(blind){
    if(pick){let [u,v]=xy(pick);ctx.beginPath();ctx.arc(u,v,10,0,Math.PI*2);ctx.strokeStyle='#ffbd72';ctx.lineWidth=2;ctx.stroke()}
    return
   }
  }
  let priority=[...new Set([...(targets.length>3?[]:targets),pick,...(targets.length?[]:opts)].filter(k=>rs[k]))];
  const marks=priority.map(k=>xy(k)),reserve=marks.map(([a,b])=>[a-10,b-10,a+10,b+10]);
  reserve.push([w-42,0,w,119],[0,h-42,42,h]);
  function label(k,strong){
    const [a,b]=xy(k);
    if(a<0||b<0||a>w||b>h)return;
    let t=rs[k].n;
    if(!strong&&provinces&&z<2.1)return;
    if(!strong&&opts.length&&z<1.6)return;
    const size=strong?11:10;
    ctx.font=(strong?'700 ':'')+size+'px DM,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const half=ctx.measureText(t).width/2+4;
    if(!strong&&rs[k].a*s*s<350)return;
    let tx=Math.min(w-half-2,Math.max(half+2,a));
    let pos=strong?[[tx,b-21],[tx,b+21],[a+half+13,b],[a-half-13,b],[tx,b-36],[tx,b+36]]:[[tx,b]];
    for(let [u,v] of pos){
      let rect=[u-half,v-8,u+half,v+8];
      if(!strong&&ids.some(other=>{
        if(other===k||rs[other].a*s*s<170)return false;
        const [cx,cy]=xy(other);
        return Math.abs(cx-u)<half+3&&Math.abs(cy-v)<10
      }))continue;
      if(u-half<1||u+half>w-1||v<9||v>h-9||reserve.some(([l,t,r,b])=>rect[0]<r&&rect[1]<b&&rect[2]>l&&rect[3]>t))continue;
      reserve.push(rect);labels.push([...rect,k]);ctx.fillStyle='#102029d9';ctx.fillRect(u-half,v-8,2*half,16);
      ctx.fillStyle=strong?'#fff':'#d6e2e5';ctx.fillText(t,u,v+.3);break
    }
  }
  priority.forEach(k=>label(k,true));ids.filter(k=>!priority.includes(k)).forEach(k=>label(k,false));
  for(let k of priority.reverse()){
   let [a,b]=xy(k);ctx.beginPath();ctx.arc(a,b,10,0,2*Math.PI);
   ctx.fillStyle=targets.includes(k)?'#b7f775':k===pick?(targets.length?'#ff9c85':'#ffbd72'):'#edf7f9';ctx.fill();
   ctx.strokeStyle='#10252f';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#0f2129';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(targets.includes(k)?'✓':targets.length?'×':opts.includes(k)?'ABCD'[opts.indexOf(k)]:'•',a,b+.5)
  }
 }
 function zoom(f,a=w/2,b=h/2){
  if(!f){z=1;dx=dy=0;draw();return}
  let nz=Math.min(18,Math.max(1,z*f));dx=(dx+w/2-17-a)*nz/z+a-w/2+17;dy=(dy+h/2-b)*nz/z+b-h/2;z=nz;if(z===1)dx=dy=0;draw();
 }
 function hit(a,b){
  if(!choose)return;
  const near=[...new Set([...opts,pick].filter(k=>rs[k]))].map(k=>{const [u,v]=xy(k);return [Math.hypot(a-u,b-v),k]}).sort((p,q)=>p[0]-q[0])[0];
  let label=labels.find(([l,t,r,h])=>a>=l&&a<=r&&b>=t&&b<=h)?.[4];
  let k=!blind&&!provinces&&near&&near[0]< (opts.length?15:10)?near[1]:opts.includes(label)?label:null;
  if(!blind&&!provinces&&!k&&!opts.length){
   // A very small region can occupy less than one CSS pixel at the initial scale.
   k=ids.filter(id=>rs[id].a*s*s<42).map(id=>{
     const [cx,cy]=xy(id);return [Math.hypot(cx-a,cy-b),id]
   }).sort((p,q)=>p[0]-q[0]).find(e=>e[0]<(rs[e[1]].a*s*s<20?1.2:.8))?.[1]
  }
  if(!k){ctx.save();ctx.resetTransform();k=ids.slice().reverse().find(k=>ctx.isPointInPath(rs[k].path,(a-x)/s,(b-y)/s,'evenodd'));ctx.restore()}
  if(!k)k=label;
  if(!k&&provinces){
   ctx.save();ctx.resetTransform();
   const neutral=ctx.isPointInPath(m.shade,(a-x)/s,(b-y)/s,'evenodd');ctx.restore();
   if(neutral)return toast('This area is outside the 82 provinces.');
   k=ids.map(id=>{const [u,v]=xy(id);return [Math.hypot(u-a,v-b),id]}).sort((a,b)=>a[0]-b[0]).find(([d,id])=>rs[id].a*s*s<200&&d<9)?.[1];
   if(!k)return toast('Tap land or zoom in for smaller islands.')
  }
  if(k)choose(k);else toast('Tap a region or zoom in for more detail.')
 }
 const local=e=>{let r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 const distance=()=>{let [a,b]=touches.values();return Math.hypot(a[0]-b[0],a[1]-b[1])};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);down=local(e);touches.set(e.pointerId,down);drag=touches.size>1};
 cv.onpointermove=e=>{
  let old=touches.get(e.pointerId);if(!old)return;
  const p=local(e);if(touches.size===2){let d=distance();touches.set(e.pointerId,p);let [a,b]=touches.values();if(d>0)zoom(distance()/d,(a[0]+b[0])/2,(a[1]+b[1])/2);return}
  touches.set(e.pointerId,p);
  if(Math.hypot(p[0]-down[0],p[1]-down[1])>5)drag=true;
  if(drag&&z>1){dx+=p[0]-old[0];dy+=p[1]-old[1];draw()}
 };
 cv.onpointerup=e=>{touches.delete(e.pointerId);if(!drag&&!touches.size)hit(...local(e))};
 cv.onpointercancel=e=>{touches.delete(e.pointerId);drag=true};
 cv.onwheel=e=>{if(e.ctrlKey||box.classList.contains('big')){e.preventDefault();zoom(e.deltaY>0?.85:1.18,...local(e))}};
 box.querySelectorAll('[data-zoom]').forEach(btn=>btn.onclick=()=>zoom(+btn.dataset.zoom));
 box.querySelector('.expand').onclick=()=>{box.classList.toggle('big');zoom(0)};
 currentMap={focus(k){zoom(0);let f=4.5;dx=(500-rs[k].x)*s*f+17;dy=(m.h/2-rs[k].y)*s*f;z=f;draw()},select(k){pick=k;draw()},draw};
 mapObserver?.disconnect();mapObserver=new ResizeObserver(draw);mapObserver.observe(cv);draw();
}
