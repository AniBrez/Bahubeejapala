'use strict';
const anchorsPH={
'001':'Inland from Ilocos Sur, in the northwestern mountains of Luzon.',
'002':'Wrap around Butuan Bay, just south of Surigao del Norte.',
'003':'Follow the Agusan valley inland, west of Surigao del Sur.',
'004':'The northwest of Panay, facing Boracay across a short channel.',
'005':'Find Mayon and Legazpi on the Bicol peninsula, just above Sorsogon.',
'006':'The narrow western coast of Panay, running down from Aklan.',
'007':'The first big island directly south of Zamboanga City.',
'008':'The peninsula forming the western side of Manila Bay.',
'009':'The northernmost island group, beyond the Babuyan Islands.',
'010':'Look south of Cavite, across the water from Mindoro.',
'011':'The highlands around Baguio, immediately inland from La Union.',
'012':'The rounded island between Cebu and Leyte, north of Camiguin.',
'013':'The large inland plateau south of Cagayan de Oro.',
'014':'Find the north edge of Metro Manila, east of Pampanga.',
'015':'The northeastern end of Luzon and the Babuyan Islands offshore.',
'016':'The north-facing bulge of Bicol, immediately east of Quezon.',
'017':'The broad middle of Bicol around Naga, northwest of Albay.',
'018':'A small volcanic island just off the north coast of Mindanao, below Bohol.',
'019':'Find Roxas City on the northeast coast of Panay, east of Aklan.',
'020':'The island off the Pacific side of the Bicol peninsula.',
'021':'The southeast shore of Manila Bay, immediately south of the capital.',
'022':'The long, thin island sandwiched between Negros and Bohol.',
'023':'At the head of Davao Gulf, north of Davao City. Samal Island belongs here too.',
'024':'The west side of Davao Gulf, immediately above Davao Occidental.',
'025':'The Pacific coast of southeast Mindanao, extending down to Cape San Agustin.',
'026':'The long Pacific side of Samar Island, down to Guiuan.',
'027':'Find Banaue in the mountains west of Isabela, south of Mountain Province.',
'028':'The northwest corner of Luzon around Laoag.',
'029':'The long west coast around Vigan, between Ilocos Norte and La Union.',
'030':'The southern part of Panay, facing Guimaras and Negros.',
'031':'The broad east side of Luzon between Cagayan and Aurora.',
'032':'Between Apayao and Mountain Province, west of the Cagayan valley.',
'033':'The short strip of coast west of Baguio, above Lingayen Gulf.',
'034':'Trace the southern and eastern shores of Laguna de Bay.',
'035':'The northern Lanao coast facing Iligan Bay, west of Iligan.',
'036':'Find Lake Lanao in the highlands south of Iligan.',
'037':'Most of Leyte Island, from Tacloban down the west coast to Baybay.',
'040':'The compact island east of Mindoro and just south of Quezon.',
'041':'The three main islands between Bicol and northern Panay, west of Samar.',
'042':'The east side of the Zamboanga peninsula, across Panguil Bay from Lanao del Norte.',
'043':'The northern coast around Cagayan de Oro, facing Camiguin.',
'044':'Central Cordillera, immediately north of Ifugao and south of Kalinga.',
'045':'The Bacolod side of Negros, facing Panay across the strait.',
'046':'The Dumaguete side of Negros, facing Cebu and Siquijor.',
'047':'Also called North Cotabato. Find the inland area west of Mount Apo.',
'048':'The north coast of Samar Island, across the strait from Sorsogon.',
'049':'The large central plain east of Tarlac, inland from Aurora.',
'050':'The southern end of the Cagayan valley, west of Quirino.',
'051':'The western half of Mindoro, facing Palawan. Look for the coast around San Jose.',
'052':'The eastern half of Mindoro, facing Marinduque and Romblon.',
'053':'The long diagonal island pointing southwest towards Borneo.',
'054':'The plain at the north end of Manila Bay, between Bataan and Bulacan.',
'055':'The broad arc around Lingayen Gulf at the top of the central plains.',
'056':'The narrow link between the Manila area and Bicol, including the long Bondoc peninsula.',
'057':'The small inland wedge below Isabela and east of Nueva Vizcaya.',
'058':'The hills east of Metro Manila, above Laguna de Bay.',
'059':'The islands between Mindoro and Masbate, directly north of Panay.',
'060':'Also called Western Samar. Pick the west side of Samar Island opposite Leyte.',
'061':'The small island southeast of Negros, below the southern tip of Cebu.',
'062':'The end of the Bicol peninsula, facing Northern Samar.',
'063':'Inland around Koronadal, north of Sarangani Bay.',
'064':'The southeastern end of Leyte Island, including both sides of Sogod Bay.',
'065':'Find the strip stretching inland from the west coast above South Cotabato.',
'066':'The middle of the island chain between Basilan and Tawi-Tawi, around Jolo.',
'067':'The northeast tip of Mindanao plus Siargao, just south of Dinagat.',
'068':'The long Pacific strip immediately south of Surigao del Norte.',
'069':'The plains between Zambales and Nueva Ecija, north of Pampanga.',
'070':'The far southwest end of the Sulu island chain, closest to Sabah.',
'071':'The west coast of central Luzon, above Bataan and west of Tarlac.',
'072':'The long northwestern coast of the Zamboanga peninsula, around Dipolog.',
'073':'Look around Pagadian on the southeastern side of the Zamboanga peninsula.',
'077':'The long Pacific strip east of Nueva Ecija and below Isabela.',
'078':'The little island just off the northwest corner of Leyte.',
'079':'The small island between Iloilo and the west coast of Negros.',
'080':'Two coastal wings around General Santos and Sarangani Bay.',
'081':'The northernmost Cordillera province, just east of Ilocos Norte.',
'082':'Formerly Compostela Valley. Pick the strip between Davao del Norte and Davao Oriental.',
'083':'The south-facing bay in the middle of the Zamboanga peninsula, west of Pagadian.',
'085':'The long island immediately north of Surigao City, below Leyte.',
'086':'The coastal tail below Davao del Sur, down to the southern tip of Mindanao.',
'087':'The northern half of the former Maguindanao, around Cotabato City and the coast.',
'088':'The inland half of the former Maguindanao, above Sultan Kudarat province.'
};
const phMap=MAPS.PHP.r,phIds=Object.keys(phMap).sort((a,b)=>phMap[a].n.localeCompare(phMap[b].n));
const phList={All:'All',Luzon:'Luzon',Visayas:'Visayas',Mindanao:'Mindanao'};
let phFrom='home',phGroup='All',phBrowse=null,phSummary=null;
const phTrack=D.phTrack??={};
const phRight=k=>!!phTrack[k]?.correct,phWrong=k=>!!phTrack[k]?.miss;
const phArea=k=>phMap[k].g+' · '+regionName('PH',phMap[k].reg);
const phPool=()=>phIds.filter(k=>phGroup==='All'||phMap[k].g===phGroup);
function phEntry(){
 return bar('pin','Philippine provinces',D.phRound?'Resume · '+(D.phRound.i+1)+' / '+D.phRound.keys.length:'Name → map · '+phIds.filter(phRight).length+' / 82 located','phOpen()')
}
function phOpen(){phFrom=view;phGroup='All';go('provinces')}
function phFilter(g){phGroup=g;go('provinces')}
function provinces(){
 const pool=phPool(),n=pool.filter(phRight).length,misses=pool.filter(phWrong),s=D.phRound,count=Math.min(pool.length,D.count);
 app.innerHTML=headerBar('Philippine provinces')+
 (s?bar('redo','Resume '+s.title,phMap[s.keys[s.i]].n+' · '+(s.i+1)+' / '+s.keys.length,"go('locate')"):'')+
 tabs(phList,phGroup,'phFilter')+
 `<section class="panel phPanel"><div class="between"><b>Find the province</b><small>${n} / ${pool.length} located</small></div>
 ${meter(n,pool.length)}<p>Read a name and tap its outline. You can move your pick before you confirm.</p>
 ${btn((phGroup==='All'?'All 82 provinces':phGroup+' · '+pool.length)+icon('arrow'),"phStart('full')")}
 <div class="duo">${btn('Quick round · '+count,"phStart('quick')",'secondary')}${btn('Retry misses · '+misses.length,"phStart('miss')",'secondary',!misses.length)}</div>
 <small>Full rounds cover each province once. Quick rounds prioritise misses and new names.</small></section>`+
 bar('map','Study the map','Tap a province or search for its name','phStudy()')+
 heading('Province index','<small>'+pool.length+' names</small>')+
 '<input class="search" placeholder="Search provinces or regions" oninput="phIndex(this.value)"><div id="phIndex"></div>';
 phIndex('')
}
function phIndex(q){
 $('#phIndex').innerHTML=phPool().filter(k=>fold(phMap[k].n+' '+phArea(k)+' '+anchorsPH[k]).includes(fold(q))).map(k=>btn(
 `<span class="${phWrong(k)?'bad':phRight(k)?'green':'muted'}">${icon(phWrong(k)?'redo':phRight(k)?'check':'pin')}</span><span class="grow">${phMap[k].n}<small>${phArea(k)}</small></span>${icon('chev')}`,"phStudy('"+k+"')",'listbtn')).join('')||'<p>No matches</p>'
}
function phStudy(k=phPool()[0]){phBrowse=k;go('phAtlas')}
function phAtlas(){
 const k=phBrowse;
 app.innerHTML=headerBar('Study map')+`<div class="between phTitle">${round('back','Previous province','phStep(-1)')}<div><h2>${phMap[k].n}</h2><small>${phArea(k)}</small></div>${round('chev','Next province','phStep(1)')}</div>`+
 mapMarkup('PHP')+'<p class="phTip">'+anchorsPH[k]+'</p><div class="duo">'+btn('Zoom to area',"currentMap.focus('"+k+"')",'secondary')+btn('Find a name',"go('provinces');$('.provinces input').focus()",'secondary')+'</div><p class="muted mini">Tap any province to explore. Arrows follow your list. Grey areas such as Metro Manila are outside the quiz.</p>';
 openMap('PHP',{targets:[k],choose:id=>{if(!phPool().includes(id))phGroup='All';phStudy(id)}})
}
function phStep(i){let p=phPool();phStudy(p[(p.indexOf(phBrowse)+i+p.length)%p.length])}
function phStart(mode,replace=false){
 if(D.phRound&&!replace)return modal('Start another round?',`<p>This replaces the paused province round. Your scores and missed names stay saved.</p>${btn('Resume round',"go('locate')")}<div class="space"></div>${btn('Start new round',"phStart('"+mode+"',true)",'secondary')}`);
 let keys=shuffle(phPool()),title=phGroup==='All'?'Philippines':phGroup;
 if(mode==='quick'){let rank=k=>phWrong(k)?0:phRight(k)?2:1;keys.sort((a,b)=>rank(a)-rank(b));keys=keys.slice(0,D.count);title='Quick round'}
 if(mode==='miss'||mode==='retry'){keys=mode==='retry'?shuffle(phSummary.results.filter(x=>!x.ok).map(x=>x.k)):keys.filter(phWrong);title='Missed provinces'}
 if(!keys.length)return;
 D.phRound={keys,title,group:phGroup,i:0,pick:null,results:[]};save();go('locate')
}
function locate(){
 let s=D.phRound,k=s.keys[s.i],result=s.results[s.i],r=phMap[k];phGroup=s.group;
 app.innerHTML=`<div class="top">${round('close','Save and exit',"go('provinces')")}<b>${s.title}</b><small>${s.i+1} / ${s.keys.length}</small></div>${meter(s.results.length,s.keys.length)}
 <div class="phPrompt"><div class="eyebrow">${result?phArea(k):'Tap the province'}</div><h1>${r.n}</h1></div>${mapMarkup('PHP')}<section id="phFeedback" aria-live="polite"></section>`;
 const response=$('#phFeedback');
 function controls(){
 response.innerHTML=`<div class="phHint">${s.pick?'Orange marks your pick. Tap again to change it.':'Pinch to zoom · Drag to pan · Tap to select'}</div><div class="foot">${btn('Show answer','phGrade(true)','secondary')}${btn('Confirm '+icon('arrow'),'phGrade(false)','primary',!s.pick)}</div>`
 }
 openMap('PHP',{blind:!result,targets:result?[k]:[],pick:s.pick,choose:result?null:id=>{
  if(s.results[s.i])return;
  s.pick=id;save();currentMap.select(id);controls();
  if($('.map.big'))$('.expand').click()
 }});
 if(!result)return controls();
 response.innerHTML=`<div class="between phOutcome"><b class="${result.ok?'green':'bad'}">${result.ok?'Correct':s.pick?'You chose '+phMap[s.pick].n:'Answer shown'}</b>${btn('Zoom to answer',"currentMap.focus('"+k+"')",'link')}</div>
 <p class="phTip">${anchorsPH[k]}</p>${btn((s.i+1<s.keys.length?'Next province':'See results')+icon('arrow'),'phNext()')}`;
}
function phGrade(skip){
 let s=D.phRound;if(!s||s.results[s.i]||!skip&&!s.pick)return;
 if(skip)s.pick=null;
 const k=s.keys[s.i],ok=s.pick===k,t=phTrack[k]??={correct:0,n:0},today=D.days[day()]??={n:0,correct:0};
 t.n++;t.correct+=Number(ok);t.miss=!ok;today.n++;today.correct+=Number(ok);
 s.results.push({k,ok,pick:s.pick});save();go('locate')
}
function phNext(){
 const s=D.phRound;if(!s?.results[s.i])return;
 if(s.i+1<s.keys.length){s.i++;s.pick=null;save();go('locate');return}
 phSummary=s;D.phRound=null;save();go('phDone')
}
function phDone(){
 let a=phSummary.results,m=a.filter(x=>!x.ok).length;
 app.innerHTML=headerBar('Round recap')+`<section class="panel phPanel"><div class="eyebrow">Philippine provinces</div><h1>${a.length-m} / ${a.length} correct</h1>${meter(a.length-m,a.length)}
 ${m?btn('Retry '+m+' missed '+icon('redo'),"phStart('retry')"):''}
 ${btn('Choose a round',"go('provinces')",'secondary')}</section>`+heading('Your answers')+a.map(x=>btn(`<span class="${x.ok?'green':'bad'}">${icon(x.ok?'check':'close')}</span><span class="grow">${phMap[x.k].n}<small>${x.ok?phArea(x.k):x.pick?'You chose '+phMap[x.pick].n:'Answer shown'}</small></span>${icon('map')}`,"phStudy('"+x.k+"')",'listbtn')).join('')
}
