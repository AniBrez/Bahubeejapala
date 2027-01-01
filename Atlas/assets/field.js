'use strict';
const REPO='https://github.com/AniBrez/Bahubeejapala';
const FILES='https://raw.githubusercontent.com/AniBrez/Bahubeejapala/maps/';
const VERSION='1.4.1', BUILD=6;
let checkSerial=0;
function updates(){
 const link=`<a class="barrow" href="${REPO}/tree/maps">${icon('book')}<span>GitHub repository<small>AniBrez/Bahubeejapala Maps ↗</small></span></a>`;
 modal('App updates',`<div class="panel"><small>Installed on this device</small><h2>Bahubeejapala Maps ${VERSION}</h2><p id="updateStatus" aria-live="polite">Check GitHub for a newer signed Android package. Your study history stays on this device.</p><div id="updateAction"></div>${btn('Check for updates','checkVersion()','primary checkVersion')}</div>${link}<p class="muted">Android asks you to confirm installation. Choose Update to keep your study history. If Android rejects the signature, keep your current installation.</p>`)
}
async function checkVersion(){
 const ticket=++checkSerial,status=$('#updateStatus'),button=$('.checkVersion'),action=$('#updateAction');
 if(!status||button.disabled)return;
 button.disabled=true;status.textContent='Checking GitHub…';action.innerHTML='';
 const cancel=new AbortController(), timer=setTimeout(()=>cancel.abort(),11000);
 try{
  const result=await fetch(FILES+'version.json?t='+Date.now(),{cache:'no-store',credentials:'omit',signal:cancel.signal,referrerPolicy:'no-referrer'});
  if(!result.ok)throw Error('unavailable');
  const v=await result.json();
  if(ticket!==checkSerial||!status.isConnected)return;
  if(v.package!=='app.atlas.provinces'||!Number.isSafeInteger(v.versionCode)||v.versionCode<1||!/^\d+\.\d+\.\d+$/.test(v.versionName)||!/^[0-9a-f]{64}$/.test(v.sha256))throw Error('format');
  if(v.versionCode<=BUILD){status.textContent='You’re up to date. Installed version '+VERSION+'.';return}
  status.textContent='Version '+v.versionName+' is available. '+String(v.notes||'').slice(0,300);
  action.innerHTML=`<a class="primary" href="${REPO}/raw/refs/heads/maps/Bahubeejapala.apk">Download ${v.versionName} ↗</a><details><summary>SHA-256</summary><small class="digest">${v.sha256}</small></details>`;
 }catch(e){
  status.textContent='Couldn’t verify the latest version. Check your connection or open the repository to compare versions.';
  action.innerHTML=`<a href="${REPO}/blob/maps/version.json">View version on GitHub ↗</a>`
 }finally{clearTimeout(timer);button.disabled=false}
}
const areas=cc=>[...new Set(deck(cc).flatMap(c=>c.r))].sort((a,b)=>regionName(cc,a).localeCompare(regionName(cc,b)));
function guideEntry(cc){
 if(!['US','ID'].includes(cc))return '';
 const ids=areas(cc),visited=ids.filter(k=>deck(cc).some(d=>d.r.length===1&&d.r.includes(k)&&seen(d))).length,unit=cc==='US'?'states':'provinces';
 return `<section class="guide"><div class="between"><span class="eyebrow">Field guide</span><span class="green mini">${visited} / ${ids.length} visited</span></div><h2>${cc==='US'?'All 50 states':'All 38 provinces'}</h2>${meter(visited,ids.length)}<div class="duo">${btn('Browse '+unit,'browseAreas()','secondary')}${btn('One per '+(cc==='US'?'state':'province'),'tour()','primary')}</div><small>${cc==='ID'?'Includes local district signs to cover every province.':'One clue per state. Pause and resume anytime.'}</small></section>`
}
function tour(){
 let pool=areas(country).map(k=>shuffle(deck(country).filter(d=>d.r.length===1&&d.r.includes(k))).sort((a,b)=>Number(!!a.extra)-Number(!!b.extra)||queueRank(a)-queueRank(b)||Number(!!b.pattern)-Number(!!a.pattern))[0]);
 launch(shuffle(pool),country==='US'?'50-state challenge':'38-province challenge',false,true)
}
function browseAreas(){
 modal(country==='US'?'United States':'Indonesia','<input class="search" placeholder="Search regions, places or codes" oninput="filterAreas(this.value)"><div id="areaList"></div>');
 filterAreas('')
}
function filterAreas(q){
 $('#areaList').innerHTML=areas(country).map(k=>{
  const a=deck(country).filter(d=>d.r.includes(k)),p=a.find(c=>c.pic&&c.r.length===1)||a.find(c=>c.pic),tags=[...new Set(a.map(d=>d.place))].slice(0,3).join(' · ');
  const signals=a.flatMap(d=>[d.art,d.sign,d.q,d.place,d.why]).join(' ');
  if(!fold(regionName(country,k)+' '+tags+' '+signals).includes(fold(q)))return '';
  return btn(`${p?img(p.pic,'thumb'):icon('pin')}<span class="grow"><b>${esc(regionName(country,k))}</b><small>${esc(tags)}</small></span><small>${a.filter(seen).length}/${a.length}</small>${icon('chev')}`,`areaGuide('${k}')`,'listbtn')
 }).join('')||'<p>No matches</p>'
}
let guideKey='';
function areaGuide(k){guideKey=k;go('guide')}
function guide(){
 const a=deck(country).filter(d=>d.r.includes(guideKey)),title=regionName(country,guideKey);
 app.innerHTML=headerBar(title)+mapMarkup(country)+(country==='US'?'<section class="focusbox"><span class="eyebrow">First checks</span><p>'+esc(stateNotes[guideKey])+'</p></section>':'')+heading('What to look for',btn('Browse all','browseAreas()','link'))+a.slice().sort((a,b)=>Number(!!a.extra)-Number(!!b.extra)||Number(!!b.common)-Number(!!a.common)||Number(!!b.pic)-Number(!!a.pic)).map(d=>`<article class="panel fieldcard"><div class="eyebrow">${esc(d.cat)}</div>${clueMedia(d)}<h3>${esc(d.place)}</h3>${d.r.length>1?'<small>Shared across multiple areas</small>':''}<p class="txt">${esc(d.why)}</p>${btn((bm(d)?'Saved':'Save clue')+' '+icon('save',bm(d)),`guideSave('${d.id}',this)`,'link')}${attribution(d)}</article>`).join('');
 openMap(country,{targets:[guideKey]})
}
function guideSave(id,b){
 D.saved=D.saved.includes(id)?D.saved.filter(k=>k!==id):[...D.saved,id];save();
 b.innerHTML=(D.saved.includes(id)?'Saved':'Save clue')+' '+icon('save',D.saved.includes(id))
}
