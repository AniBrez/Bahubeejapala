function migrate(){
 if(D.release===3)return;
 D.saved=D.saved.filter(id=>byID[id]);
 const s=D.session;
 if(s){
  const done=s.results.filter(x=>byID[x.id]),pending=s.ids.slice(s.i+Number(!!s.graded)).filter(id=>byID[id]);
  const retain=!!byID[s.ids[s.i]];
  if(!retain&&!pending.length)D.session=null;
  else{
   if(s.ids.length!==done.length+pending.length)s.day=null;
   s.ids=done.map(x=>x.id).concat(pending);s.results=done;
   s.graded=retain&&s.graded;s.i=done.length-Number(s.graded);
   if(!retain){s.pick=null;s.hinted=false;s.reveal=false}
   if(!retain||s.options?.some(id=>!byID[id]))s.options=null;
  }
 }
 D.release=3;save()
}
function candidateNames(c,k){
 const city=anchorNames[c.c]?.[k];
 return esc(city||c.place)
}
function targetLabel(c){
 if(c.r.length===1)return '';
 return `<small class="range">${c.r.length} accepted areas · pick one</small>`
}
