'use strict';
// Images live only in the active screen. StreetClient adds the encrypted credential
// on the native worker thread. The WebView only receives the image stream.
const sceneList=Object.values(streetScenes),streetCountries={All:'All',ID:'Indonesia',PH:'Philippines',VN:'Vietnam'};
const streetReady=()=>!!window.Street?.ready();
const streetTerms=REPO+'/blob/maps/STREET-VIEW.md';
const streetLinks='<div class="svLegal"><a href="'+streetTerms+'#terms-of-use">Terms of use ↗</a> · <a href="'+streetTerms+'#privacy">Privacy ↗</a></div>';
const streetUsed=()=>D.streetUsage?.date===day()?D.streetUsage.n:0;
const streetEntry=(cc='All')=>bar('focus','Street View poles',cc==='All'?'Real scenes · Close-ups · Comparisons':sceneList.filter(s=>s.cc===cc).length+' real views · Compare poles',"svOpen('"+cc+"')");
let svFrom='home',svCountry='All',svSeq=0,svReturn=0;
const svProgress=()=>D.svProgress??={};
function svUpdateUsage(){
 document.querySelectorAll('.svUsage').forEach(el=>el.textContent=streetUsed()+' / 250 image requests today')
}
function svSettings(){
 overlay.style.background='';
 const ok=streetReady();
 modal('Street View',`<div class="panel"><b class="${ok?'green':''}">${ok?'Key saved on this device':'Connect your Google API key'}</b>
 <p class="txt">Use a key restricted to Street View Static API. The app encrypts it on this phone and sends it only to Google when you request an image.</p>
 <label class="mini" for="svKey">${ok?'Replace key':'API key'}</label>
 <input id="svKey" type="password" class="search" autocomplete="off" spellcheck="false" autocapitalize="none" maxlength="140" placeholder="Paste your key here">
 <p id="svMessage" role="status" class="bad mini"></p>
 ${btn(ok?'Replace key':'Save key','svStore(false)')}
 ${ok?btn('Remove key','svStore(true)','link'):''}</div>
 ${ok?'<div id="svTest">'+btn('Test with one image','svTest()','secondary')+'</div>':''}
 <h3 class="svUsage"></h3>
 <p class="txt">Each angle requests a new image. A comparison requests two. The counter includes attempts and resets at local midnight. Set a quota in Google Cloud to control actual billing.</p>
 <details><summary>API restrictions and troubleshooting</summary><p>Enable Street View Static API and billing on the same Google Cloud project. Check the daily quota and any limits on unsigned requests. A browser referrer restriction will not work here.</p>
 <p>For Android restrictions, use the Maps release identity below.</p>
 <p class="svCode">app.atlas.provinces<br>29:30:87:35:4B:28:C1:9A:C4:4D:5B:A4:32:6F:BF:3B:3A:4F:3E:93</p>
 <a href="https://console.cloud.google.com/apis/credentials">Google Cloud credentials ↗</a></details>
 ${streetLinks}${btn('Done','closeSheet()','secondary')}`);
 svUpdateUsage();
}
function svStore(remove){
 const field=$('#svKey'),value=remove?'':field.value.trim(),msg=$('#svMessage');
 if(!remove&&!/^[a-zA-Z0-9_-]{25,128}$/.test(value)){msg.textContent='Paste the complete key from Google Cloud.';return}
 if(!window.Street){msg.textContent='Key storage requires the Android app.';return}
 if(!Street.storeKey(value)){msg.textContent='Unable to update encrypted storage. Unlock your device and try again.';return}
 field.value='';svSettings();
 if(view==='streetHub')streetHub();
 if(view==='streetRound'||view==='streetStudy'){
  if(remove){closeSheet();go(view);svSettings()}
  else if($('#svConnect'))$('#svConnect').outerHTML=btn('Load this view',"go(view)",'secondary');
 }
 toast(remove?'Key removed':'Key saved on this device')
}
function svTest(){
 overlay.style.background='#10171b';
 const t=$('#svTest');t.innerHTML=svFrame('trap',false)+'<p class="mini" role="status"></p>';
 t.scrollIntoView({block:'nearest'});
 svLoad(t.querySelector('figure'),false,()=>{t.querySelector('p').textContent='Connected. Look for the short flat link below the arm.'})
}
function svOpen(cc='All',one=''){
 svFrom=view;svReturn=window.scrollY;svCountry=cc;
 if(one)svStart('study',[one],true);
 else go('streetHub')
}
function svExit(){
 const t=svFrom;go(t);window.scrollTo(0,svReturn)
}
function svRoundExit(){
 if(view==='streetStudy'&&svPreview.single){svExit()}
 else go('streetHub')
}
function svFilter(cc){svCountry=cc;go('streetHub',true)}
function svCards(){return sceneList.filter(s=>svCountry==='All'||s.cc===svCountry)}
function svRelated(c){
 const a=sceneList.filter(s=>s.card===c.id);
 if(!a.length)return '';
 return a.map(s=>bar('focus','Street View · '+s.name,s.where,"svOpen('"+s.cc+"','"+s.id+"')")).join('')
}
function streetHub(){
 const a=svCards(),pairs=streetPairs.filter(([id])=>a.includes(streetScenes[id])),r=D.svRun;
 const saved=r&&!r.single&&r.i<r.items.length;
 const wrong=a.filter(s=>svProgress()[s.id]?.wrong);
 app.innerHTML=headerBar('Street View poles')+
 `<div class="svLead"><span class="eyebrow">Field practice</span><h1>Read the pole</h1><p>Start with the road. Zoom in to inspect the braces, pins and markings.</p>
 ${streetReady()?'<small class="svUsage"></small>':btn('Connect Street View','svSettings()')}</div>
 ${saved?bar('redo','Resume '+(r.mode==='pair'?'comparison':'practice'),(r.i+1)+' of '+r.items.length+' · '+streetCountries[r.cc],"svCountry=D.svRun.cc;go('streetRound')"):''}
 ${tabs(streetCountries,svCountry,'svFilter')}
 <div class="between"><span class="eyebrow">${a.length} viewpoints</span><small>${a.filter(s=>svProgress()[s.id]?.n).length} practised</small></div>
 ${bar('pin','Guess the region','Wide view first · '+Math.min(a.length,D.count)+' questions',"svStart('guess')")}
 ${bar('layers','Compare photos',pairs.length+' pairs · Two images per question',"svStart('pair')")}
 ${wrong.length?bar('redo','Retry misses',wrong.length+' scenes',"svStart('miss')"):''}
 ${heading('Study a pole',btn('Key settings','svSettings()','link'))}
 <p class="txt">Choose a scene for a close-up. Region questions ask where the example was photographed. Similar equipment can occur elsewhere.</p>
 ${a.map(s=>btn('<span class="flag">'+flags[s.cc]+'</span><span class="grow"><b>'+s.name+'</b><small>'+s.where+'</small></span>'+icon('chev'),"svStart('study',['"+s.id+"'])",'listbtn')).join('')}
 <p class="txt">Locations from Plonk It. Camera angles were adjusted for this trainer. Imagery can change over time.</p>
 <div class="svLegal">${['Indonesia','Philippines','Vietnam'].map(n=>'<a href="https://www.plonkit.net/'+n.toLowerCase()+'">'+n+' ↗</a>').join(' · ')}</div>${streetLinks}`;
 svUpdateUsage()
}
function svStart(mode,ids,single=false,replace=false){
 let old=D.svRun;
 if(!replace&&mode!=='study'&&old&&old.i<old.items.length&&!old.single&&old.mode!=='study'){
  modal('Practice in progress',`<p>Keep your current round or start a new one. Completed answers stay in your progress.</p>${btn('Resume',"svCountry=D.svRun.cc;go('streetRound')")}${btn('Start new round',"svStart('"+mode+"',null,false,true)",'secondary')}`);return
 }
 let a=svCards(),items;
 if(mode==='study'){
  svPreview={mode,cc:svCountry,single,i:0,items:[{ids}]};go('streetStudy');return
 }
 if(mode==='pair'){
  let pairs=streetPairs.filter(([id])=>a.includes(streetScenes[id])&&(!ids||ids.includes(id)));
  items=shuffle(pairs).map(([x,y,q])=>({ids:shuffle([x,y]),q,answer:x}))
 }else{
  if(mode==='miss')a=a.filter(s=>svProgress()[s.id]?.wrong);
  if(ids)a=a.filter(s=>ids.includes(s.id));
  a=shuffle(a).sort((x,y)=>(svProgress()[x.id]?.n||0)-(svProgress()[y.id]?.n||0));
  if(!ids&&mode!=='miss')a=a.slice(0,D.count);
  items=a.map(s=>({ids:[s.id],choices:shuffle([s.where,...s.others]),answer:s.where}))
 }
 D.svRun={mode,cc:svCountry,i:0,items};save();go('streetRound')
}
let svPreview;
function svLayout(button){
 const stacked=$('.svPair').classList.toggle('svStack');
 button.textContent=stacked?'Side by side':'Enlarge photos';
 button.setAttribute('aria-pressed',String(stacked))
}
const svActive=()=>view==='streetStudy'?svPreview:D.svRun;
const svUrl=(s,wide)=>'https://www.google.com/maps/@?api=1&map_action=pano&pano='+encodeURIComponent(s.pano)+'&heading='+s.h+'&pitch='+s.p+'&fov='+(wide?Math.max(70,s.f+22):s.f);
function svFrame(id,wide,label=''){
 const s=streetScenes[id];
 return `<figure class="svFrame" data-scene="${id}">
 <div class="svBox" aria-live="polite"><span>Loading view…</span></div>
 <figcaption><span class="svBrand">Google Maps</span><span>${label}</span><a href="${svUrl(s,wide)}">Explore ↗</a></figcaption></figure>`
}
function svLoad(fig,wide,complete){
 const s=streetScenes[fig.dataset.scene],box=fig.querySelector('.svBox');
 if(!fig.isConnected||fig.dataset.busy)return;
 fig.dataset.angle=wide?'wide':'close';
 const fail=msg=>{
  if(!box.isConnected)return;
  delete fig.dataset.busy;
  box.innerHTML='<div><p>'+msg+'</p>'+btn('Retry','svRetry(this)','link')+' &nbsp; '+btn('Key settings','svSettings()','link')+'</div>'
 };
 if(!streetReady())return fail('Connect your key to load photos.');
 if(streetUsed()>=250)return fail('Daily device limit reached. Use Explore or offline practice.');
 if(!navigator.onLine)return fail('You appear to be offline. Try again when connected.');
 D.streetUsage={date:day(),n:streetUsed()+1};save();svUpdateUsage();
 const im=new Image();im.alt='Pole photograph';im.referrerPolicy='no-referrer';
 fig.dataset.busy='1';
 fig.querySelector('a').href=svUrl(s,wide);
 box.innerHTML='<span>Loading view…</span>';
 im.onload=()=>{
  if(!box.isConnected)return;
  delete fig.dataset.busy;box.replaceChildren(im);
  if(complete)complete();
 };
 im.onerror=()=>{
  const code=window.Street?.status();
  fail(({400:'Google rejected this view. Check the key or try another scene.',401:'Check your key.',403:'Access denied. Check API restrictions, billing and quota.',404:'Panorama unavailable. Skip this scene or try Explore.',429:'Quota reached. Try again later.'})[code]||'Image unavailable. Check your connection and saved key.')
 };
 const f=wide?Math.max(70,s.f+22):s.f;
 im.src='https://poles.invalid/'+Date.now()+'-'+(++svSeq)+'?pano='+s.pano+'&heading='+s.h+'&pitch='+s.p+'&fov='+f
}
function svRetry(el){
 const fig=el.closest('figure');
 svLoad(fig,fig.dataset.angle==='wide',()=>{if(fig.closest('#svTest'))$('#svTest > p').textContent='Connected.'})
}
function svAngle(wide){
 const figs=[...app.querySelectorAll('.svFrame')];
 if(figs.some(f=>f.dataset.busy))return toast('Wait for the image to load.');
 if(figs.every(f=>f.dataset.angle===(wide?'wide':'close')))return;
 if(streetUsed()+figs.length>250)return toast('Daily device limit reached.');
 for(const f of figs)svLoad(f,wide);
 app.querySelectorAll('.svAngle button').forEach((b,i)=>b.classList.toggle('active',i===Number(!wide)));
}
function svNote(s){
 const c=byID[s.card];
 return `<article class="svNote"><div class="eyebrow">${NAMES[s.cc]} · ${s.where}</div><h3>${s.name}</h3><p class="txt">${s.note}</p>
 ${c?'<details><summary>Compare with diagram</summary>'+clueMedia(c)+'</details>':''}</article>`
}
function streetRound(){
 const r=svActive(),item=r.items[r.i],n=r.items.length,pair=r.mode==='pair',study=r.mode==='study';
 let header=headerBar(study?'Study a pole':pair?'Compare photos':'Guess the region');
 if(!item){
  let missed=r.items.filter(t=>!t.ok).map(t=>pair?t.answer:t.ids[0]),skipped=r.items.filter(t=>t.skip).length;
  app.innerHTML=header+`<section class="svLead"><span class="eyebrow">Round complete</span><h1>${n-missed.length} / ${n} correct</h1>${meter(n-missed.length,n)}<p>${skipped} skipped · ${missed.length-skipped} incorrect</p>
  ${missed.length?btn('Retry missed and skipped',"svAgain()"):''}${btn('Back to practice',"go('streetHub')",'secondary')}</section>`;return
 }
 const group=item.ids.map(id=>streetScenes[id]),s=group[0],wide=!study&&!pair;
 app.innerHTML=header+`<div class="between"><span class="eyebrow">${flags[s.cc]} ${NAMES[s.cc]}</span><small>${study?'Field guide':(r.i+1)+' / '+n}</small></div>
 ${study?'':meter(r.i+Number(item.ok!==undefined),n)}
 ${pair?'<h3 class="pairQ">'+item.q+'</h3>':''}
 ${streetReady()?`<div class="svAngle tabs">${btn('Road view','svAngle(true)',wide?'active':'')}${btn('Close-up','svAngle(false)',wide?'':'active')}</div>
 <div class="svGroup ${pair?'svPair':''}">${group.map((a,i)=>svFrame(a.id,wide,pair?'Photo '+'AB'[i]:'')).join('')}</div>${pair?btn('Enlarge photos','svLayout(this)','link'):''}`:
 `<div id="svConnect" class="panel"><p class="txt">Connect your key for in-app photos, or open the panorama in Google Maps.</p>${btn('Connect Street View','svSettings()')}${group.map((a,i)=>'<a class="svExternal" href="'+svUrl(a,wide)+'">Explore '+(pair?'AB'[i]:'in Google Maps')+' ↗</a>').join('')}</div>`}
 <div id="svResponse"></div><small class="svUsage"></small>`;
 svUpdateUsage();
 if(streetReady()&&streetUsed()+group.length<=250)app.querySelectorAll('.svFrame').forEach(f=>svLoad(f,wide));
 else app.querySelectorAll('.svBox').forEach(b=>b.textContent='Daily device limit reached. Use Explore or the diagram.');
 svAnswers()
}
function svAnswers(){
 const r=svActive(),item=r.items[r.i],pair=r.mode==='pair',study=r.mode==='study',group=item.ids.map(id=>streetScenes[id]),s=group[0],out=$('#svResponse');
 if(study){
  out.innerHTML=svNote(s)+btn('Back', 'goBack()', 'secondary');return
 }
 const done=item.ok!==undefined;
 const choices=pair?item.ids:item.choices;
 out.innerHTML=`${pair?'':'<h3>Where was this photographed?</h3>'}
 <div class="${pair?'duo':'svChoices'}">${choices.map((a,i)=>btn((pair?'Photo '+'AB'[i]:a)+(done?(a===item.answer?' ✓':a===item.pick?' ×':''):''),'svPick('+i+')','secondary'+(done?(a===item.answer?' svRight':a===item.pick?' svWrong':''):''),done)).join('')}</div>
 ${done?`<h3 class="${item.ok?'green':'bad'}">${item.skip?'Skipped':item.ok?'Correct':'Look again'}</h3>
 ${btn(r.i+1===r.items.length?'See results':'Next '+icon('arrow'),'svNext()')}${group.map((d,i)=>(pair?'<h3>Photo '+'AB'[i]+'</h3>':'')+svNote(d)).join('')}`:
 btn('Skip and explain','svPick(-1)','link')}`
}
function svPick(i){
 const r=svActive(),t=r.items[r.i],pair=r.mode==='pair';
 if(!t||t.ok!==undefined)return;
 t.skip=i<0;t.pick=t.skip?'':(pair?t.ids:t.choices)[i];t.ok=t.answer===t.pick;
 if(!pair){
  const a=svProgress()[t.ids[0]]??={n:0,correct:0};a.n++;a.correct+=Number(t.ok);a.wrong=!t.ok
 }
 if(!t.skip){const today=D.days[day()]??={n:0,correct:0};today.n++;today.correct+=Number(t.ok)}
 save();svAnswers();$('#svResponse').scrollIntoView({block:'nearest'})
}
function svNext(){const r=D.svRun;if(!r.items[r.i]||r.items[r.i].ok===undefined)return;r.i++;save();go('streetRound')}
function svAgain(){
 const r=D.svRun,pair=r.mode==='pair';
 svStart(pair?'pair':'guess',r.items.filter(t=>!t.ok).map(t=>pair?t.answer:t.ids[0]),false,true)
}
