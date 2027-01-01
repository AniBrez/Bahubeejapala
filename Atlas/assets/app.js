'use strict';
const $=s=>document.querySelector(s),app=$('#app'),nav=$('nav'),overlay=$('#overlay');
const icons={
home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
layers:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
map:'M2 5L8 2L16 5L22 2V19L16 22L8 19L2 22ZM8 2V19M16 5V22',
stats:'M4 20V12M10 20V4M16 20V9M22 20V14',
fire:'M12 2C12 7 5 9 5 14A7 7 0 0020 14C20 10 17 7 16 6L15 11Q15 5 12 2ZM12 21Q7 17 12 13Q17 17 12 21',
arrow:'M4 12H20M13 5L20 12L13 19',chev:'M9 5L16 12L9 19',back:'M20 12H4M11 5L4 12L11 19',
save:'M5 3H19V21L12 16L5 21Z',close:'M5 5L19 19M19 5L5 19',expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
gear:'M4 6H9M14 6H21M4 18H13M18 18H21M11.5 3.5A2.5 2.5 0 1011.5 8.5A2.5 2.5 0 1011.5 3.5M15.5 15.5A2.5 2.5 0 1015.5 20.5A2.5 2.5 0 1015.5 15.5',
focus:'M12 2V5M12 19V22M2 12H5M19 12H22M20 12A8 8 0 114 12A8 8 0 1120 12M14 12A2 2 0 1110 12A2 2 0 1114 12',
redo:'M4 10A8 8 0 112 15M3 4V10H9M12 8V13L15 15',
shuffle:'M3 5H6Q9 5 12 12T18 19H21M18 16L21 19L18 22M3 19H6Q8 19 10 16M14 8Q16 5 18 5H21M18 2L21 5L18 8',
check:'M4 13L9 18L20 6',pin:'M12 22Q4 14 4 9A8 8 0 0120 9Q20 14 12 22M15 9A3 3 0 119 9A3 3 0 1115 9',
book:'M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 22Q8 19 3 20ZM12 6V22',
info:'M22 12A10 10 0 112 12A10 10 0 1122 12M12 11V17M12 7V7.4'};
function icon(k,fill=false){return `<svg class="icon" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
const logo='<div class="brand"><svg viewBox="25 25 58 63"><path fill="#72deed" d="M26 68L47 29H59L39 68ZM45 68L65 29L82 68H69L64 55L57 68Z"/><path fill="#ffad65" d="M46 75H58L52 85Z"/></svg>Bahubeejapala Maps</div>';
const codes=['US','ID','TR','PH','RU','FR','VN'],covers={VN:'VN-cover',TR:'TR-016',PH:'p0',RU:'p14',FR:'p25',US:'p43',ID:'ID-R13'},flags={VN:'🇻🇳',TR:'🇹🇷',PH:'🇵🇭',FR:'🇫🇷',RU:'🇷🇺',US:'🇺🇸',ID:'🇮🇩'},unit={VN:'province or city',TR:'province',PH:'region',FR:'region',RU:'federal subject',US:'state',ID:'province'};
const key='bahubeejapala-maps1',byID=Object.fromEntries(CARDS.map(c=>[c.id,c]));
let D={progress:{},days:{},saved:[],goal:10,mode:'guided',caption:'show',count:10,daily:{}},persist=true;
try{Object.assign(D,JSON.parse(localStorage.getItem(key))||{})}catch(e){persist=false}
function save(){try{localStorage.setItem(key,JSON.stringify(D))}catch(e){persist=false;toast('Progress could not be saved on this device.')}}
const day=(offset=0)=>{let d=new Date;d.setDate(d.getDate()+offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const learn=c=>D.progress[c.id],seen=c=>!!learn(c),due=c=>learn(c)?.due<=Date.now(),miss=c=>learn(c)?.wrong,master=c=>learn(c)?.run>=3,bm=c=>D.saved.includes(c.id);
const deck=cc=>CARDS.filter(d=>d.c===cc),regionName=(cc,k)=>MAPS[cc].r[k]?.n||'',place=d=>d.r.map(k=>regionName(d.c,k)).join(' / '),pct=(a,b)=>b?Math.round(a/b*100):0;
const img=(id,cls='bg')=>`<img class="${cls}" src="photos/${id}.${id==='VN-cover'?'svg':'webp'}" alt="">`;
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').toLowerCase();
function shuffle(list){let a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
function streak(){let n=0,i=D.days[day()]?0:-1;while(D.days[day(i--)]?.n)n++;return n}
let view='home',country='TR',atlasCountry='TR',atlasPick='',filter='All',timer,session=null,detail=null,backView='home',prior='',query='',lastScroll=0;
function toast(t){let el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2000)}
function closeSheet(){overlay.style.background='';overlay.hidden=true;overlay.innerHTML='';document.body.style.overflow=''}
function modal(title,body){overlay.innerHTML=`<section class="sheet"><div class="top"><h2>${title}</h2>${round('close','Close','closeSheet()')}</div>${body}</section>`;overlay.hidden=false;document.body.style.overflow='hidden'}
overlay.onclick=e=>{if(e.target===overlay)closeSheet()};
function round(ic,aria,action,on=false){return `<button class="round ${on?'green':''}" aria-label="${aria}" onclick="${action}">${icon(ic,on)}</button>`}
function btn(t,act,cls='primary',disabled=false){return `<button class="${cls}" onclick="${act}" ${disabled?'disabled':''}>${t}</button>`}
function meter(n,m){return `<div class="meter"><span style="width:${Math.min(100,pct(n,m))}%"></span></div>`}
function headerBar(t,act='goBack()'){return `<div class="top">${round('back','Back',act)}<h2 class="grow">${t}</h2>${round('gear','Settings','settings()')}</div>`}
function heading(t,more=''){return `<div class="section"><h2>${t}</h2>${more}</div>`}
function bar(ic,t,sub,action,disabled=false){return btn(`<span class="sym">${icon(ic)}</span><span class="grow">${t}<small>${sub}</small></span>${icon('chev')}`,action,'barrow',disabled)}
function tabs(labels,active,func){return `<div class="tabs">${Object.entries(labels).map(([k,t])=>btn(t,func+"('"+k+"')",active==k?'active':'')).join('')}</div>`}
function drawNav(){
 nav.hidden=['quiz','finish','detail','reading','readDone','locate','phDone','streetRound','streetStudy'].includes(view);
 nav.innerHTML=[['home','Today','home'],['decks','Decks','layers'],['atlas','Map','map'],['stats','Progress','stats']].map(([k,t,ic])=>btn(icon(ic)+t,"go('"+k+"')",view===k||k==='decks'&&view==='country'?'on':'')).join('')
}
function go(k,keep=false){
 closeSheet();mapObserver?.disconnect();view=k;app.className=k==='country'?'deckPage':k==='stats'?'statsPage':k==='guide'?'guidePage':k;drawNav();
 if(!keep)window.scrollTo(0,0);
 ({home,decks,country:countryPage,quiz,finish,stats,atlas,detail:cardDetail,library,guide,common,roads,academy,reading,readDone,provinces,phAtlas,locate,phDone,pairQuiz,vnGuide,streetHub,streetRound,streetStudy:streetRound})[k]();
}
function goBack(){
 if(!overlay.hidden){if(overlay.querySelector('.map.big')){overlay.querySelector('.expand').click();return}closeSheet();return}
 if($('.map.big')){$('.expand').click();return}
 if(view==='streetRound'||view==='streetStudy'){svRoundExit();return}
 if(view==='streetHub'){svExit();return}
 if(view==='provinces'){go(phFrom);return}
 if(['phAtlas','locate','phDone'].includes(view)){go('provinces');return}
 if(view==='quiz'){pause();return}
 if(view==='detail'){go(prior);if(prior==='vnGuide')document.querySelectorAll('.vnNote').forEach((d,i)=>d.open=!!vnExpanded[i]);if(prior==='academy'&&$('.academy input')){$('.academy input').value=ruQuery;ruFind(ruQuery)}window.scrollTo(0,lastScroll);return}
 if(view==='academy'){go(academyFrom);return}
 if(view==='reading'||view==='readDone'){go('academy');return}
 if(view==='vnGuide'){go(vnFrom);return}
 if(view==='pairQuiz'){go(poleRun.cc==='VN'?'vnGuide':'roads');return}
 if(view==='roads'){go(roadFrom);return}
 if(view==='common'){go(focusFrom);return}
 if(view==='guide'){go('country');return}
 if(view==='country'){go(backView);return}
 if(view==='home')return true;
 go('home')
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')goBack()})
function countryCard(cc){
 let a=deck(cc),n=a.filter(seen).length;
 return btn(`${img(covers[cc])}<span class="tag"><span class="flag">${flags[cc]}</span> ${cc}</span><b>${NAMES[cc]}</b><small>${n} / ${a.length} studied</small>${meter(n,a.length)}`,`countryOpen('${cc}')`,'country')
}
function countryOpen(cc){country=cc;filter='Visual';backView=view==='decks'?'decks':'home';go('country')}
function home(){
 const n=D.days[day()]?.n||0,dueN=CARDS.filter(c=>!c.extra&&due(c)).length,done=D.daily[day()],paused=D.session;
 app.innerHTML=`<header class="top">${logo}<div class="row"><button class="badge orange" onclick="go('stats')">${icon('fire')} ${streak()}</button>${round('gear','Settings','settings()')}</div></header>
 <section class="hero">${img('p1')}<div class="eyebrow">${paused?'Resume session':done?'Free practice':'Daily challenge'}</div><h1>${paused?esc(paused.title):done?'Mixed practice':'Seven countries'}</h1><p>${paused?('Round '+(paused.i+1)+' of '+paused.ids.length):done?'Daily score '+done.score+' / '+(done.total||5)+'  ·  Keep exploring':'Seven clues. One map guess per country.'}</p>
 ${btn((paused?'Continue':done?'Practice now':'Start challenge')+icon('arrow'),paused?'resume()':done?"startMix()":"daily()")}</section>
 <div class="goal"><div class="between"><b>Daily goal</b><small>${n} / ${D.goal} guesses</small></div>${meter(n,D.goal)}</div>
 ${streetEntry()}
 ${bar('focus','Common clues','What to look for first in each country',"showCommon('US')")}
 ${bar('redo',dueN?'Review '+dueN+' due':'Quick practice',dueN?'Refresh clues before they fade':'Visual practice across all seven decks',dueN?'startDue()':'startMix()')}
 ${vnEntry()}${phEntry()}${lessonEntry('RU')}${bar('layers','Roadside guide','Philippines & Indonesia · Poles, rails and crops',"openRoads('PH')")}
 ${heading('Country decks',btn('View all '+icon('chev'),"go('decks')",'link'))}
 <div class="grid">${codes.map(countryCard).join('')}</div>
 ${heading('Your collection')}${collections()}${!persist?'<p>Storage unavailable. Progress is temporary.</p>':''}`
}
function collections(){return bar('save','Saved clues',D.saved.length+' bookmarked',"openLibrary('Saved')")+bar('redo','Mistakes',CARDS.filter(miss).length+' to revisit',"openLibrary('Mistakes')")}
function decks(){app.innerHTML=`<div class="top"><h1>Decks</h1>${round('gear','Settings','settings()')}</div><div class="muted">${CARDS.length} clues · 7 countries · Offline</div><div class="space"></div><div class="grid">${codes.map(countryCard).join('')}</div>${heading('Practice by topic')}${vnEntry()}${phEntry()}${lessonEntry('RU')}${bar('layers','Roadside guide','Philippines & Indonesia',"openRoads('PH')")}${bar('shuffle','Mixed practice','All seven countries','startMix()')}${bar('pin','Photo clues','Landscapes, streets and more',"startTopic('Photos')")}${bar('focus','Local codes','Optional area and postal codes',"startTopic('Codes')")}${bar('layers','Regional clues','Signs, road markings and local names',"startTopic('Diagrams')")}${collections()}${bar('book','All clues','Browse and search your collection',"openLibrary('All')")}`}
function topic(a,f){return a.filter(d=>f==='All'||(f==='Visual'?!d.extra:f==='Common'?d.common:f==='Photos'?d.pic:f==='Codes'?d.sign:f==='Diagrams'?d.art:f==='Saved'?bm(d):f==='Mistakes'?miss(d):f==='Due'?due(d):f===d.cat))}
function cardRows(list){return list.map(c=>btn(`${c.pic?img(c.pic,'thumb'):'<span class="sym">'+icon('focus')+'</span>'}<span class="grow"><b>${esc(c.q)}</b><small>${c.vnKind&&c.vnKind!=='visual'?esc(c.art)+' · ':c.sign?c.sign+' · ':c.reading||c.cat==='Province names'?c.art+' · ':''}${esc(c.place)} · ${esc(place(c))}</small></span>${icon(bm(c)?'save':'chev',bm(c))}`,`openDetail('${c.id}')`,'listbtn')).join('')||'<div class="blank">'+icon('book')+'No matching clues yet.</div>'}
function chooseFilter(f){filter=f;go(view,true);const el=$('.pills .active');if(el)el.parentElement.scrollLeft=Math.max(0,el.offsetLeft-70)}
function pills(a){return '<div class="pills">'+a.map(t=>btn(t,`chooseFilter('${t}')`,'pill '+(filter===t?'active':''))).join('')+'</div>'}
function countryPage(){
 let a=deck(country),n=a.filter(seen).length,pool=topic(a,filter);
 app.innerHTML=`${headerBar(NAMES[country])}<div class="hero">${img(covers[country])}<span class="eyebrow">${flags[country]}  ${a.length} clues</span><h1>${NAMES[country]}</h1><p>${n} studied · ${a.filter(due).length} due · ${a.filter(master).length} mastered</p>
 ${btn('Start practice '+icon('arrow'),'startCountry()', 'primary',!pool.length)}</div>
 ${['PH','ID','VN'].includes(country)?streetEntry(country):''}${country==='VN'?vnEntry():''}${modeTabs()}${lessonEntry(country)}${bar('focus','Common clues','First checks and '+commonCards(country).length+' examples','showCommon(country)')}${guideEntry(country)}${bar('map','Explore the map',Object.keys(MAPS[country].r).length+' mapped areas','openAtlas()')}
 <details class="panel"><summary>Learnable Meta practice maps</summary><p class="txt">Community maps open in your browser.</p>${LINKS[country].map(([id,t])=>`<p><a href="https://learnablemeta.com/maps/${id}">${t} ↗</a></p>`).join('')}</details>
 <p class="mini muted">Visual practice skips number drills and district memorization. Select a topic below to study it separately.</p>${heading('Clue library','<small>'+pool.length+' clues</small>')}${pills(['Visual','Common','Photos',...(a.some(c=>c.sign)?['Codes']:[]),'All','Due',...new Set(a.map(d=>d.cat))])}${pool.length?btn('Practice '+filter.toLowerCase(),'startCountry()','secondary'):''}${cardRows(pool)}`
}
function openLibrary(f){filter=f;query='';go('library')}
function searchList(){return topic(CARDS,filter).filter(c=>fold([c.q,c.cat,c.place,place(c),c.why,c.sign,c.art,...c.r.map(k=>anchorNames[c.c]?.[k]),NAMES[c.c]].join(' ')).includes(fold(query)))}
function library(){app.innerHTML=headerBar('Clue library')+`<input class="search" placeholder="Search clues, places or codes" value="${esc(query)}" oninput="query=this.value;showList()">`+pills(['All','Saved','Mistakes','Due','Photos','Codes','Diagrams'])+'<div id="list"></div>';showList()}
function showList(){const a=searchList();$('#list').innerHTML=(a.length?btn('Practice selection · '+a.length,"launch(searchList(),'My selection')"):'')+cardRows(a)}
function openDetail(id){prior=view;lastScroll=scrollY;detail=byID[id];go('detail')}
function bookmark(id){D.saved=D.saved.includes(id)?D.saved.filter(x=>x!==id):[...D.saved,id];save();$('.bookmark').innerHTML=markButton(id);toast(D.saved.includes(id)?'Saved to your collection':'Bookmark removed')}
function markButton(id){return round('save','Bookmark',`bookmark('${id}')`,D.saved.includes(id))}
function modeTabs(){return tabs({guided:'Four choices',open:'Open map'},D.mode,'modeChange')}
function modeChange(k){D.mode=k;save();if(!overlay.hidden)settings();else go(view,true)}
function option(k,v){D[k]=+v;save();settings()}
function settings(){modal('Practice settings',`${bar('redo','App updates','Bahubeejapala Maps '+VERSION+' · GitHub','updates()')}${bar('focus','Street View',streetReady()?'Manage key and test connection':'Set up your API key','svSettings()')}${streetLinks}<h3>Map mode</h3>${modeTabs()}<p class="txt">${D.mode==='guided'?'Tap a marked area or choose one of four place names.':'Choose any area on the country map. Search by name for small regions.'} Changes apply to the next session.</p><div class="line"></div><h3>Photo captions</h3>${tabs({show:'Show caption',hide:'Photo first'},D.caption,'setCaption')}<h3>Session size</h3>${tabs({5:'5',10:'10',20:'20',999:'All'},D.count,'setCount')}<h3>Daily goal</h3>${tabs({5:'5',10:'10',15:'15',25:'25'},D.goal,'setGoal')}<p class="txt">This device keeps your progress offline. Removing the app clears your data.</p>${bar('info','About & credits','Sources and review schedule','about()')}${btn('Done','closeSheet();go(view,true)')}`)}
function setCaption(v){D.caption=v;save();settings()}
function setCount(v){option('count',v)}function setGoal(v){option('goal',v)}
function regionColor(cc,k){
 let a=deck(cc).filter(d=>d.r.length===1&&d.r.includes(k));
 return !a.length?'#30444e':a.every(master)?'#b7f775':a.some(due)?'#e69960':a.some(seen)?'#448f81':'#577080'
}
function openAtlas(){atlasCountry=country;atlasPick='';go('atlas')}
function atlasChange(k){atlasCountry=k;atlasPick='';go('atlas')}
function atlas(){
 let cc=atlasCountry;app.innerHTML=`<div class="top"><h1>Study map</h1>${round('info','Map help','mapHelp()')}</div><div class="pills">${codes.map(k=>btn(flags[k]+' '+k,`atlasChange('${k}')`,'pill '+(k===cc?'active':''))).join('')}</div><div class="space"></div>${mapMarkup(cc)}
 <div class="between mini muted" style="margin:11px 0"><span>● Unseen</span><span style="color:#5bc3a7">● Studied</span><span class="orange">● Due</span><span class="green">● Mastered</span></div>
 ${btn(icon('pin')+' Find a place','placeList()','secondary')}${cc==='PH'?phEntry():''}<div id="local"></div>`;
 openMap(cc,{atlas:true,pick:atlasPick,choose:atlasSelect});atlasSelect(atlasPick)
}
function atlasSelect(k){atlasPick=k;currentMap.select(k);const cc=atlasCountry,a=deck(cc).filter(d=>!k||d.r.includes(k));$('#local').innerHTML=heading(k?regionName(cc,k):NAMES[cc],k?btn('Show all',"atlasSelect('')",'link'):'')+(k&&MAPS[cc].r[k].ru?'<p class="muted">'+MAPS[cc].r[k].ru+'</p>':'')+(a.length?cardRows(a):'<p class="muted">No clues in this area yet.</p>')}
function mapHelp(){modal('Study map','<p>Pinch to zoom and drag to pan. Tap a region to see its clues. The darkest areas have no cards yet. Markers identify regions, not exact camera positions.</p><p>Alaska and Hawaii are shown as insets. France covers metropolitan regions, including Corsica.</p>')}
function placeList(){
 let cc=view==='atlas'?atlasCountry:active().c;
 modal('Find a '+unit[cc],'<input class="search" placeholder="Search by name" oninput="regionList(this.value)"><div id="results"></div>');regionList('')
}
function regionList(q){
 let cc=view==='atlas'?atlasCountry:active().c,rs=MAPS[cc].r;
 $('#results').innerHTML=Object.keys(rs).sort((a,b)=>rs[a].n.localeCompare(rs[b].n)).map(k=>{let r=rs[k],blind=view==='quiz'&&active().reading,pts=blind?'':anchorNames[cc]?.[k]||[...new Set(deck(cc).filter(d=>d.r.includes(k)).map(d=>d.place))].join(' · ');if(!fold([r.n,blind?'':r.ru,pts].join(' ')).includes(fold(q)))return '';return btn('<div>'+r.n+'<small>'+[blind?'':r.ru,pts].filter(Boolean).join(' · ')+'</small></div>',`closeSheet();${view==='atlas'?'atlasSelect':'selectRegion'}('${k}')`,'listbtn')}).join('')||'No results.'
}
