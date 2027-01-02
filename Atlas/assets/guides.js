'use strict';
const android=!!window.Street;
const modes={home:['Guides','layers'],atlas:['Map','map'],scripts:['Scripts','book'],stats:['Progress','stats']};
const namesOf={US:'states',ID:'provinces',TR:'provinces',PH:'regions',VN:'areas',RU:'federal subjects',FR:'regions'};
const areaKeys=cc=>Object.keys(MAPS[cc].r).filter(k=>cc!=='US'||k!=='11');
const byName=cc=>cc==='VN'?vnPool('now'):areaKeys(cc).map(k=>{
 const r=MAPS[cc].r[k];
 const hint=anchorNames[cc]?.[k];
 return {id:'loc-'+cc+'-'+k,c:cc,r:[k],blind:true,extra:true,cat:'Map names',sign:r.n,place:r.n,q:'Tap the matching outline.',why:(cc==='US'&&stateNotes[k])||r.ru||(hint?'Look for '+hint+' on signs.':'The highlighted outline shows its location.')}
});
const regionSets=Object.fromEntries(codes.map(cc=>[cc,byName(cc)]));
for(const a of Object.values(regionSets))for(const c of a)byID[c.id]=c;
// Keep the open guide categories and scroll position when returning from a lesson.
const openGroups=()=>[...document.querySelectorAll('.sceneGroups details')].map(d=>d.open);
function restoreGroups(groups,y){
 document.querySelectorAll('.sceneGroups details').forEach((d,i)=>d.open=!!groups[i]);
 window.scrollTo(0,y)
}
let detailGroups=[],studyGroups=[];
const allClues=()=>Object.values(byID);
const drillDeck=cc=>deck(cc);
const sortedCountries=['ID','PH','VN','TR','FR','RU','US'];
let subpage='Guide',referenceQuery='',libraryFrom='stats',atlasFrom='home';
function drawNav(){
 nav.hidden=['quiz','finish','detail','reading','readDone','locate','phDone','streetRound','streetStudy','identifyQuiz'].includes(view);
 const current=['scripts','academy'].includes(view)?'scripts':view==='atlas'?'atlas':view==='stats'||view==='library'?'stats':'home';
 nav.innerHTML=Object.entries(modes).map(([id,[label,ic]])=>btn(icon(ic)+label,"navTo('"+id+"')",id===current?'on':'')).join('')
}
function navTo(k){if(k==='atlas')atlasFrom='home';go(k)}
function go(k,keep=false){
 closeSheet();mapObserver?.disconnect();
 if(!keep)window.scrollTo(0,0);
 view=k;app.className=({country:'deckPage',stats:'statsPage'})[k]||k;drawNav();
 const render={home,atlas,country:countryPage,stats,detail:cardDetail,quiz,finish,library,academy,reading,readDone,provinces,phAtlas,locate,phDone,vnGuide,streetRound,streetStudy:streetRound,scripts,identifyQuiz}[k];
 render()
}
function goBack(){
 if(!overlay.hidden){if(overlay.querySelector('.map.big')){overlay.querySelector('.expand').click();return}closeSheet();return}
 if($('.map.big')){$('.expand').click();return}
 if(view==='streetRound'||view==='streetStudy'){svRoundExit();return}
 if(view==='provinces'){go(phFrom);return}
 if(['phAtlas','locate','phDone'].includes(view)){go('provinces');return}
 if(view==='quiz'){pause();return}
 if(view==='detail'){go(prior);restoreGroups(detailGroups,lastScroll);return}
 if(view==='academy'||view==='identifyQuiz'){go('scripts');return}
 if(view==='reading'||view==='readDone'){go('academy');return}
 if(view==='vnGuide'){go('country');return}
 if(view==='library'){go(libraryFrom);return}
 if(view==='country'){go(backView);return}
 if(view==='atlas'){go(atlasFrom);return}
 if(view==='home')return true;
 go('home')
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')goBack()});
const titleRow=t=>'<div class="top"><h1>'+t+'</h1>'+round('gear','Settings','settings()')+'</div>';
const actionRow=(t,x,a,ico='chev')=>btn('<span class="grow">'+t+'</span>'+(x?'<small>'+x+'</small>':'')+icon(ico),a,'guideRow');
const inProgress=()=>D.svRun&&D.svRun.i<D.svRun.items.length;
function home(){
 const r=inProgress()?D.svRun:null;
 const sub=r?streetCountries[r.cc]+' · '+(r.i+1)+' / '+r.items.length:'All seven countries';
 app.innerHTML=`<header class="top">${logo}${round('gear','Settings','settings()')}</header>
 <button class="launch" onclick="${r?'svResume()':"practiceScenes('All')"}"><span class="grow"><span class="eyebrow">Street View</span><strong>${r?'Resume practice':'Guess the region'}</strong><small>${sub}</small></span><span class="launchIcon">${icon('arrow')}</span></button>
 ${D.phRound?bar('pin','Resume provinces',(D.phRound.i+1)+' / '+D.phRound.keys.length,"phFrom='home';go('locate')"):''}
 ${D.session?bar('redo','Resume map quiz',esc(D.session.title),'resume()'):''}
 ${heading('Country guides')}
 <section class="listPanel">${sortedCountries.map(cc=>actionRow('<span class="flag">'+flags[cc]+'</span>'+NAMES[cc],'',"countryOpen('"+cc+"')")).join('')}</section>`
}
function svResume(){studyGroups=openGroups();svFrom=view;svReturn=scrollY;svCountry=D.svRun.cc;go('streetRound')}
function practiceScenes(cc,topic='',mode='guess'){
 svCountry=cc;studyGroups=openGroups();svFrom=view;svReturn=scrollY;svTopic=topic;
 svStart(mode)
}
function countryOpen(cc){
 backView=view==='stats'?'stats':'home';country=cc;subpage='Guide';referenceQuery='';go('country')
}
function guideTab(k){subpage=k;go('country')}
function countryPage(){
 const cc=country;
 app.innerHTML=headerBar(flags[cc]+' '+NAMES[cc])+tabs({Guide:'Guide',Practice:'Practice',Notes:'Reference'},subpage,'guideTab');
 if(subpage==='Notes'){countryNotes();return}
 if(subpage==='Practice'){countryPractice();return}
 const a=sceneList.filter(s=>s.cc===cc);
 app.insertAdjacentHTML('beforeend',`<div class="idStack">${identify[cc].map(([t,n])=>'<p><b>'+t+'</b> '+n+'</p>').join('')}</div>
 ${heading('Street View','<small>'+a.length+' scenes</small>')}
 ${btn('Guess the region '+icon('arrow'),"practiceScenes(country)")}
 <div class="sceneGroups">${svTopics.map(t=>{
  let g=a.filter(s=>s.topic===t);
  if(!g.length)return '';
  return '<details><summary>'+t+'<small>'+g.length+'</small></summary>'+g.map(s=>actionRow(s.name,'',"svOpen(country,'"+s.id+"')",'focus')).join('')+btn('Practise '+t.toLowerCase(),"practiceScenes(country,'"+t+"')",'link')+'</details>'
 }).join('')}</div>`)
}
function countryPractice(){
 let cc=country,a=deck(cc),nums=a.filter(d=>d.sign&&['Registration','Postal codes','Landlines','Area codes'].includes(d.cat)),words=a.filter(d=>d.sign&&!nums.includes(d)&&!d.reading);
 let g=regionSets[cc];
 app.insertAdjacentHTML('beforeend',heading('Street View')+'<section class="listPanel">'+
 actionRow('Guess the region','',"practiceScenes(country)")+
 actionRow('Climate & landscape','',"practiceScenes(country,'Climate')")+
 (streetPairs.some(([x])=>streetScenes[x].cc===cc)?actionRow('Compare poles','',"practiceScenes(country,'Poles','pair')"):'')+'</section>'+
 heading('Name to map')+'<section class="listPanel">'+
 (cc==='PH'?actionRow('Philippine provinces','82','phOpen()'):'')+
 actionRow('All '+namesOf[cc],String(g.length),'mapRound(country,true)')+
 actionRow('Quick round',String(Math.min(D.count,g.length)),'mapRound(country,false)')+
 (cc==='VN'?actionRow('Former names','30',"mapCards('old')"):'')+
 actionRow('Explore the map','','atlasFrom=view;openAtlas()')+'</section>'+
 heading('Signs & clues')+'<section class="listPanel">'+
 (cc==='VN'?['town','phone','plate'].map(t=>actionRow(vnLabels[t],vnPool(t).length,"mapCards('"+t+"')")).join(''):
 (nums.length?actionRow('Local codes',nums.length,"mapCards('codes')"):'')+
 (words.length?actionRow('Local names',words.length,"mapCards('words')"):''))+
 actionRow('Regional clues','Text quiz',"mapCards('notes')")+'</section>')
}
function mapRound(cc,full){
 const a=regionSets[cc];launch(full?shuffle(a):a,NAMES[cc]+' · '+namesOf[cc],false,full)
}
function mapCards(k){
 const cc=country;
 const a=deck(cc).filter(c=>{
  const num=['Registration','Postal codes','Landlines','Area codes'].includes(c.cat);
  if(k==='codes')return num;
  if(k==='words')return c.sign&&!num&&!c.reading;
  if(k==='notes')return cc==='VN'?c.vnKind==='visual':!c.sign&&!c.reading;
  return c.vnKind===k
 });
 launch(a,NAMES[cc]+' · '+(vnLabels[k]||({codes:'Local codes',words:'Local names',notes:'Regional clues'})[k]),false,k==='old')
}
function countryNotes(){
 const cc=country;
 app.insertAdjacentHTML('beforeend',(cc==='VN'?actionRow('Lookup','Old names & codes',"go('vnGuide')"):'')+
 '<input class="search" id="notesQuery" placeholder="Search names, codes and clues" oninput="referenceQuery=this.value;noteRows()">'+
 '<div id="notesList"></div>');
 $('#notesQuery').value=referenceQuery;noteRows()
}
function searchable(c){return fold([c.place,c.why,c.q,c.cat,c.sign,place(c),c.art,NAMES[c.c]].join(' '))}
function noteRows(){
 const a=deck(country).filter(d=>!d.reading&&searchable(d).includes(fold(referenceQuery)));
 let groups=[...new Set(a.map(c=>c.cat))].sort();
 $('#notesList').innerHTML=!a.length?'<p>No matches.</p>':referenceQuery?cardRows(a):'<div class="sceneGroups">'+groups.map(cat=>{
 const group=a.filter(d=>d.cat===cat);
 return '<details><summary>'+cat+'<small>'+group.length+'</small></summary>'+cardRows(group)+'</details>'
 }).join('')+'</div>'
}
function cardRows(a){return a.map(c=>btn('<span class="grow"><b>'+esc(c.sign||c.art||c.place)+'</b><small>'+esc(c.reading?c.place:place(c))+'</small></span>'+icon('chev'),"openDetail('"+c.id+"')",'listbtn')).join('')}
function atlas(){
 let cc=atlasCountry;
 app.innerHTML=(atlasFrom==='country'?headerBar('Study map'):titleRow('Study map'))+
 '<select class="search" aria-label="Country" onchange="atlasChange(this.value)">'+codes.map(c=>'<option '+(cc===c?'selected':'')+' value="'+c+'">'+NAMES[c]+'</option>').join('')+'</select><div class="space"></div>'+mapMarkup(cc)+
 '<div class="duo mapActions">'+btn('Find a place','placeList()','secondary')+btn('Name quiz',cc==='PH'?'phOpen()':'mapRound(atlasCountry,false)')+'</div><div id="local"></div>';
 openMap(cc,{atlas:true,pick:atlasPick,choose:atlasSelect});atlasSelect(atlasPick)
}
function atlasSelect(k){
 atlasPick=k;currentMap.select(k);const cc=atlasCountry;
 const a=deck(cc).filter(d=>d.r.includes(k)).sort((x,y)=>x.r.length-y.r.length);
 $('#local').innerHTML=k?heading(regionName(cc,k),btn('Clear',"atlasSelect('')",'link'))+
 (cc==='US'&&stateNotes[k]?'<p class="txt">'+esc(stateNotes[k])+'</p>':'')+
 (MAPS[cc].r[k].ru?'<p>'+MAPS[cc].r[k].ru+'</p>':'')+cardRows(a):'<p class="muted">Tap a region to see its clues.</p>'
}
function settings(){
 modal('Settings',`${android?bar('focus','Street View',streetReady()?'Manage key':'Connect your key','svSettings()')+bar('redo','App updates','Version '+VERSION,'updates()'):'<p>Use Explore to open Street View in Google Maps.</p>'}
 <h3>Round length</h3>${tabs({5:'5',10:'10',20:'20',999:'All'},D.count,'setCount')}
 <h3>Map clues</h3>${tabs({guided:'Four choices',open:'Open map'},D.mode,'modeChange')}
 ${actionRow('About & sources',VERSION,'about()')}${streetLinks}`)
}
function modeChange(k){D.mode=k;save();settings()}
function option(k,v){D[k]=+v;save();settings()}
function about(){
 modal('About',`<p>Bahubeejapala Maps ${VERSION}</p><p>Street View uses live imagery. Conditions vary with season and capture date. Regional clues can overlap.</p>
 <a href="${REPO}/blob/maps/CREDITS.md">Map data & study sources ↗</a>
 <a href="https://www.unicode.org/cldr/charts/40/by_type/core_data.alphabetic_information.main.html">Unicode language charts ↗</a>${streetLinks}`)
}
function stats(){
 const a=Object.values(D.days),n=a.reduce((x,d)=>x+d.n,0),r=a.reduce((x,d)=>x+d.correct,0);
 const mistakes=allClues().filter(miss).length,svMiss=sceneList.filter(s=>svProgress()[s.id]?.wrong).length;
 app.innerHTML=titleRow('Progress')+'<div class="stats">'+metric(n,'Answers')+metric((n?pct(r,n):0)+'%','Correct')+metric(streak(),'Day streak')+'</div>'+
 heading('Review')+'<section class="listPanel">'+actionRow('Saved clues',D.saved.length,"openLibrary('Saved')")+
 actionRow('Street View misses',svMiss,svMiss?"practiceScenes('All','','miss')":"toast('No missed scenes')")+
 actionRow('Map misses',mistakes,"openLibrary('Mistakes')")+actionRow('Due for review',allClues().filter(due).length,"openLibrary('Due')")+'</section>'+
 heading('Street View')+sortedCountries.map(cc=>{
 let g=sceneList.filter(s=>s.cc===cc);return actionRow(flags[cc]+' '+NAMES[cc],g.filter(s=>svProgress()[s.id]?.n).length+' / '+g.length,"countryOpen('"+cc+"')")
 }).join('')
}
function openLibrary(f){libraryFrom=view;filter=f;go('library')}
function library(){
 const a=filter==='Saved'?D.saved.map(k=>byID[k]).filter(Boolean):allClues().filter(filter==='Due'?due:miss);
 app.innerHTML=headerBar(filter)+(a.length?btn('Practise '+a.length,"launch(reviewPool(),filter)")+cardRows(a):'<p class="muted">No clues here yet.</p>')
}
function reviewPool(){return filter==='Saved'?D.saved.map(k=>byID[k]).filter(Boolean):allClues().filter(filter==='Due'?due:miss)}
