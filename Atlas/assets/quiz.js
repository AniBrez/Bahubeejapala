'use strict';
function daily(){
 const seed=Number(day().replaceAll('-',''));
 const a=codes.map((cc,i)=>{let pool=deck(cc).filter(c=>c.common&&!c.specimen&&(c.pic||cc==='VN'&&c.art));return pool[(seed+7*i)%pool.length]});
 launch(a,'Daily challenge',true)
}
function startMix(){launch(CARDS.filter(c=>!c.extra),'Mixed practice')}
function startDue(){launch(CARDS.filter(c=>!c.extra&&due(c)),'Due for review')}
function startTopic(f){launch(topic(CARDS,f),f==='Photos'?'Photo clues':f==='Diagrams'?'Regional clues':'Local codes')}
function startCountry(){launch(topic(deck(country),filter),NAMES[country])}
function queueRank(d){return due(d)?0:!seen(d)?1:2}
function launch(items,title,isDaily=false,full=false){
 if(!items.length)return toast('No clues in this set.');
 if(D.session&&view!=='finish'){
  modal('Practice in progress',`<p>Resume your session or replace it with ${esc(title)}. Completed answers stay in your progress.</p>${btn('Resume','resume()')}<div class="space"></div><button class="secondary" id="replace">Start new session</button>`);
  $('#replace').onclick=()=>{D.session=null;closeSheet();launch(items,title,isDaily,full)};return
 }
 const pool=isDaily||full?items:shuffle(items).sort((a,b)=>queueRank(a)-queueRank(b)).slice(0,D.count);
 session={ids:pool.map(c=>c.id),i:0,title,day:isDaily?day():null,mode:D.mode,caption:D.caption,results:[],from:view==='finish'?'home':view};
 prepare()
}
function active(){return byID[session.ids[session.i]]}
function prepare(){
 const c=active();session.pick=null;session.graded=false;session.hinted=false;session.reveal=false;
 buildOptions();D.session=session;save();go('quiz')
}
function buildOptions(){
 const c=active();
 let candidates=shuffle(deck(c.c).filter(d=>d.r.length===1&&!c.r.includes(d.r[0])));
 candidates.sort((a,b)=>Number(b.cat===c.cat)-Number(a.cat===c.cat));
 let used=new Set(c.r),choices=[c.id];
 // Keep guided markers apart on the initial phone-sized map.
 const regions=MAPS[c.c].r;
 for(const gap of [115,65,0]){
  for(let d of candidates){
   const k=d.r[0],r=regions[k];
   if(choices.length>=4)break;
   if(used.has(k)||Array.from(used).some(t=>Math.hypot(regions[t].x-r.x,regions[t].y-r.y)<gap))continue;
   used.add(k);choices.push(d.id)
  }
 }
 session.shown=shuffle(c.r)[0];session.options=shuffle(choices)
}
function pause(){modal('Pause practice?',`<p>Your place and answers are saved on this device.</p>${btn('Keep going','closeSheet()')}<div class="space"></div>${btn('Save and exit',"go('home')",'secondary')}`)}
function resume(){session=D.session;if(!session.options){buildOptions();save()}go('quiz')}
function options(){if(active().blind)return [];return session.mode==='guided'||session.hinted?session.options.map(id=>{let d=byID[id];return d===active()&&session.shown?{...d,r:[session.shown]}:d}):[]}
function clueMedia(d){
 if(d.art)return `<div class="sign"><small>${d.cat.toUpperCase()}</small>${diagram(d)}<small>ILLUSTRATION</small></div>`;
 if(d.pic)return btn(img(d.pic,'scene')+'<span class="tag">'+(d.specimen?"Plant reference":d.cat)+'</span><span class="zoom">'+icon('expand')+'</span>',`magnify('${d.id}')`,'photo');
 return `<div class="sign"><small>${d.cat.toUpperCase()}</small><div class="plate ${d.c}">${d.sign}</div><small>ILLUSTRATION</small></div>`
}
function attribution(d){
 if(d.reading)return '<div class="attributes">Russian → Latin · Simplified letter-by-letter spelling. Map names may differ.</div>';
 if(d.art)return '<div class="attributes">Illustrative study diagram · '+d.cat+' · See About for sources.</div>';
 if(!d.pic)return '<div class="attributes">Illustrative example · '+d.cat+'<br>Numbers are for regional practice.</div>';
 let [t,a,l,u]=SOURCES[d.id],url=l.startsWith('CC BY')?'https://creativecommons.org/licenses/'+l.split(' ')[1].toLowerCase()+'/'+l.split(' ')[2]+'/':l.startsWith('CC0')?'https://creativecommons.org/publicdomain/zero/1.0/':u;
 return `<div class="attributes"><a href="${esc(u)}">${esc(t)} ↗</a><br>${esc(a)} · <a href="${url}">${l}</a> · Wikimedia Commons · WebP</div>`
}
function magnify(id){
 let c=byID[id];overlay.innerHTML=`<div class="full"><img onclick="this.parentNode.classList.toggle('zoomed')" src="photos/${c.pic}.webp" alt="Clue photo">${round('close','Close','closeSheet()')}${view==='quiz'&&!session.graded?'<div class="attributes">Tap photo to zoom · Credits after answering</div>':attribution(c)}</div>`;overlay.hidden=false;document.body.style.overflow='hidden'
}
function cardDetail(){
 app.classList.toggle('vnQuiz',detail.c==='VN');
 let c=detail;app.innerHTML=`<div class="top">${round('back','Back','goBack()')}<h3>${NAMES[c.c]}</h3><span class="bookmark">${markButton(c.id)}</span></div>${clueMedia(c)}<h3 class="clue">${esc(c.q)}</h3>${feedback(c)}${svRelated(c)}${mapMarkup(c.c)}${attribution(c)}${btn('Back to list','goBack()','secondary')}`;
 openMap(c.c,{targets:c.r})
}
function feedback(c){
 if(c.reading)return `<div class="answer"><h2>${esc(c.place)}</h2><p class="txt">${esc(c.why)}</p></div>`;
 let extra=MAPS[c.c].r[c.r[0]].ru;return `<div class="answer">${c.r.length>1?'<div class="eyebrow">Accepted areas</div><p class="areas">'+esc(place(c))+'</p>':'<h2>'+esc(place(c))+'</h2>'}<div class="muted">${[extra,c.place].filter(Boolean).join(' · ')}</div><p class="txt">${esc(c.why)}</p>${c.specimen?'<small>Plant reference only. The photograph may be from another country.</small>':''}</div>`}
function quiz(){
 const c=active(),a=options(),done=session.graded,last=session.results.at(-1);
 app.classList.toggle('vnQuiz',c.c==='VN');app.classList.toggle('vnBlind',!!c.blind&&!done);
 app.innerHTML=`<div class="top">${round('close','Pause','pause()')}<div class="row"><span class="flag">${flags[c.c]}</span><b>${NAMES[c.c]}</b></div><small>${session.i+1} / ${session.ids.length}</small><span class="bookmark">${markButton(c.id)}</span></div>
 ${meter(session.i+Number(done),session.ids.length)}${clueMedia(c)}<div class="clue strong">${!done&&c.pic&&session.caption==='hide'&&!session.reveal?btn('Reveal caption',"session.reveal=true;save();this.parentNode.textContent=active().q",'link'):esc(c.q)}</div>
 ${done?`<div class="between ${last.ok?'good':'bad'}"><b>${last.ok?'Correct':session.pick?'You chose '+regionName(c.c,session.pick):'Skipped'}</b><small>${last.ok?'+10 XP':'Review again'}</small></div>`:`<div class="between rubric"><b class="mini">${c.r.length>1?(a.length?'Choose a marked area':targetLabel(c)):"Choose a "+unit[c.c]}</b>${c.blind?'<small>Pinch to zoom</small>':btn(a.length?'Map help':'Show four choices',a.length?'guessHelp()':'hint()','link')}</div>`}
 ${mapMarkup(c.c)}
 <section id="response"></section>`;
 openMap(c.c,{blind:!!c.blind&&!done,opts:a.map(d=>d.r[0]),pick:session.pick,targets:done?c.r:[],choose:done?null:selectRegion});
 if(done){
  $('#response').innerHTML=feedback(c)+(last.ok?`<b class="mini">How well did you know it?</b><div class="ratings">${['Guessed','Hard','Good','Easy'].map((t,i)=>btn(t+'<small>'+period(interval(i))+'</small>',`advance(${i})`,'',session.hinted&&i>1)).join('')}</div>`+(session.hinted?'<small>Hint used · review sooner</small>':''):btn((session.i+1===session.ids.length?'See results':'Next clue')+icon('arrow'),'advance(0)'))+attribution(c)+svRelated(c)
 }else paintOptions();
}
function guessHelp(){modal('Choose a place','<p>Tap the map or a named choice, then confirm. Pinch or use + and − to zoom. The arrows expand the map.</p><p>Markers label areas. You score for the correct area, regardless of how close you are to the photo. A clue on a shared lake can accept either shore.</p>')}
function hint(){session.hinted=true;session.pick=null;save();go('quiz',true)}
function selectRegion(k){
 if(session.graded)return;
 if(options().length&&!options().some(x=>x.r[0]===k)){
  toast(regionName(active().c,k)+' · Select a marked area');return
 }
 session.pick=k;save();currentMap.select(k);paintOptions();
 if($('.map.big'))$('.expand').click();
}
function paintOptions(){
 let c=active(),k=session.pick,a=options();
 if(c.blind){
  $('#response').innerHTML=`<p class="phHint">${k?'Orange marks your pick. Tap to change it.':'Tap an outline to select it.'}</p><div class="foot">${btn('Show answer','grade(true)','secondary')}${btn('Confirm '+icon('arrow'),'grade(false)','primary',!k)}</div>`;return
 }
 $('#response').innerHTML=(a.length?`<div class="choices">${a.map((d,i)=>btn(`<span class="letter">${'ABCD'[i]}</span><span>${esc(regionName(c.c,d.r[0]))}<small>${c.reading||c.road||c.c==='VN'?'':candidateNames(d,d.r[0])}</small></span>`,`selectRegion('${d.r[0]}')`,'choice '+((k===d.r[0]||d.id===c.id&&c.r.includes(k))?'selected':''))).join('')}</div>`:`<div class="space"></div>${btn(icon('pin')+(k?regionName(c.c,k):'Select on map or search by name'),'placeList()','secondary')}<div class="space"></div>`)+`<div class="foot">${btn('Not sure','grade(true)','secondary')}${btn('Confirm guess '+icon('arrow'),'grade(false)','primary',!k)}</div>`
}
function grade(skip){
 if(session.graded||!session.pick&&!skip)return;
 if(skip)session.pick=null;
 let c=active(),ok=c.r.includes(session.pick);session.graded=true;
 let p=D.progress[c.id]??={n:0,correct:0,run:0,interval:0};
 p.n++;p.correct+=Number(ok);p.wrong=!ok;p.run=ok?p.run+1:0;p.due=Date.now()+600000;
 let today=D.days[day()]??={n:0,correct:0};today.n++;today.correct+=Number(ok);
 session.results.push({id:c.id,ok,chosen:session.pick});save();go('quiz')
}
function interval(i){
 const old=learn(active()).interval||0;
 return [10/1440,Math.max(1,Math.round(old*1.2)),Math.max(3,Math.round(old*2.4)),Math.max(7,Math.round(old*3.5))].map(x=>Math.min(180,x))[i]
}
function period(t){return t<1?'10 min':t+' d'}
function advance(i){
 if(!session.graded)return;
 const p=learn(active());p.interval=interval(i);p.due=Date.now()+p.interval*86400000;
 if(!i)p.run=0;
 session.i++;
 if(session.i<session.ids.length){prepare();return}
 if(session.day)D.daily[session.day]={total:session.ids.length,score:session.results.filter(r=>r.ok).length};
 D.session=null;save();go('finish')
}
function metric(a,b){return '<div><strong>'+a+'</strong><small>'+b+'</small></div>'}
function finish(){
 const r=session.results,wrong=r.filter(x=>!x.ok),n=r.length-wrong.length;
 app.innerHTML=`<div class="top">${logo}${round('close','Home',"go('home')")}</div>
 <section class="hero">${img('p2')}<div class="eyebrow">${esc(session.title)}</div><h1>${n} of ${r.length} correct</h1><p>${wrong.length?'Revisit the clues that caught you out.':'Every region located.'}</p></section>
 <div class="stats">${metric(pct(n,r.length)+'%','Accuracy')+metric('+'+n*10,'XP')+metric(streak(),'Day streak')}</div>
 ${wrong.length?btn('Retry '+wrong.length+' missed '+icon('redo'),'retry()'):btn('Mixed practice','startMix()')}
 <div class="space"></div>${btn('Back to Today',"go('home')",'secondary')}${session.ids.every(id=>byID[id].c==='VN')?bar('map','Vietnam field guide','Choose another drill',"vnOpen('Drills')"):session.from==='roads'?bar('layers','Roadside guide','Compare more examples',"go('roads')"):session.ids.every(id=>byID[id].reading)?bar('book','Read Cyrillic','Choose another exercise','startAcademy()'):''}${heading('Round recap')}
 ${r.map(x=>{let d=byID[x.id];return `<div class="listbtn"><span class="${x.ok?'green':'bad'}">${icon(x.ok?'check':'close')}</span><div><b>${d.reading?d.art+' → ':''}${d.place} · ${place(d)}</b><small>${x.ok?'Correct':x.chosen?'Your guess · '+regionName(d.c,x.chosen):'Skipped'}</small></div></div>`}).join('')}`
}
function retry(){launch(session.results.filter(r=>!r.ok).map(r=>byID[r.id]),'Missed clues')}
function stats(){
 let list=CARDS.filter(seen),attempts=Object.values(D.days).reduce((a,x)=>a+x.n,0),ok=Object.values(D.days).reduce((a,x)=>a+x.correct,0),days=Array.from({length:7},(_,i)=>D.days[day(i-6)]?.n||0);
 let rank=['Scout','Explorer','Navigator','Cartographer','Guide'][[10,30,60,100,999].findIndex(t=>list.length<t)];
 app.innerHTML=`<div class="top"><h1>Progress</h1>${round('gear','Settings','settings()')}</div>
 <div class="panel"><span class="eyebrow">${rank} · ${ok*10} XP</span><h2 style="margin:7px 0">${list.length} of ${CARDS.length} clues studied</h2>${meter(list.length,CARDS.length)}
 <div class="space"></div><div class="between muted mini"><span>${CARDS.filter(master).length} mastered</span><span>${CARDS.filter(due).length} due</span></div></div>
 <div class="stats">${metric(attempts,'Guesses')+metric(attempts?pct(ok,attempts)+'%':'—','Accuracy')+metric(streak(),'Day streak')}</div>
 ${heading('Last 7 days')}<div class="panel week">${days.map((n,i)=>{let d=new Date;d.setDate(d.getDate()+i-6);return `<div><small>${n}</small><i class="${n?'':'zero'}" style="height:${Math.max(4,48*n/Math.max(...days,1))}px"></i><small>${d.toLocaleDateString('en',{weekday:'short'})}</small></div>`}).join('')}</div>
 ${phEntry()}${heading('By country')}${codes.map(cc=>{let a=deck(cc),n=a.filter(seen).length;return bar('map',NAMES[cc],n+' / '+a.length+' studied · '+a.filter(master).length+' mastered',`countryOpen('${cc}')`)}).join('')}
 ${collections()}${bar('redo','App updates','Check GitHub · '+VERSION,'updates()')}${btn('Sources and credits','about()','secondary')}`
}
function about(){
 modal('About Bahubeejapala Maps',`<p>Version 1.6.0 · Personal study edition</p><p>Each correct guess earns 10 XP. Three consecutive correct answers master a clue. A miss or lucky guess schedules a review in ten minutes. Hard, Good and Easy increase intervals up to 180 days. This is a simple interval scheduler.</p><p>Map guesses are graded by area. Country boundaries are simplified for study. City names describe examples inside the highlighted area.</p>
 <details><summary>Vietnam</summary><p>Scoring uses the 34 areas following the 2025 reorganisation. Older landlines reflect signage and are not a current dialling directory. Registration prefixes describe issuing areas. The map omits remote islands.</p>
 <a href="https://github.com/lamngockhuong/vietnam-3d-map">Lam Ngoc Khuong · MIT map and merger data ↗</a><a href="https://vietnam.travel/things-to-do/vietnam%E2%80%99s-new-provincial-system-34-names-you-should-know/">Vietnam Tourism · provincial map ↗</a>
 <a href="https://www.plonkit.net/vietnam">Plonk It · Vietnam ↗</a><a href="https://metaguessr.io/en/country/VN">MetaGuessr · Vietnam ↗</a><a href="https://learnablemeta.com/maps/68b7ff05f53f81ad9c215845">Learnable Meta · trausi ↗</a>
 <a href="https://eno.vn/guides/vietnam-dialing-codes">Vietnam fixed lines ↗</a><a href="https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45356/57302-1-2025887-88851-2025-tt-bca.pdf">Registration groups · Circular 51/2025 ↗</a></details><details><summary>Reading and roadside guides</summary><p>Russian uses a simplified Latin reading key alongside common English names. Reading answers count toward your daily goal. Map reviews are scheduled separately.</p>
 <a href="https://www.russianlessons.net/lessons/lesson1_main.php">Russian alphabet ↗</a><a href="https://www.geonames.de/couru.html">Names and capitals ↗</a><a href="https://en.wikipedia.org/wiki/List_of_cities_and_towns_in_Russia_by_population">City names ↗</a>
 <p>Province outlines use PSGC 2026 Q3 data from James Faeldon. The 82 province targets exclude non-province units such as Metro Manila. Areas are simplified for practice. Hardware drawings are simplified. Plant references show a species and can come from other countries. Use several clues together. Shared targets represent useful regions to practise.</p>
 <a href="https://metaguessr.io/en/country/PH">MetaGuessr · Philippines ↗</a><a href="https://metaguessr.io/en/country/ID">MetaGuessr · Indonesia ↗</a><a href="https://geo.magnusmagi.com/en/guide/philippines">MagiGeo · Philippines ↗</a><a href="https://www.plonkit.net/philippines">Plonk It · Philippines ↗</a><a href="https://www.plonkit.net/indonesia">Plonk It · Indonesia ↗</a><a href="https://rmrg.me/sumatra/">RMRG · Sumatra ↗</a><a href="https://rmrg.me/sulawesi-maluku/">RMRG · Sulawesi & Maluku ↗</a><a href="https://rmrg.me/kalimantan/">RMRG · Kalimantan ↗</a><a href="https://learnablemeta.com/maps/678821e4ea6d67d630d365f8">Learnable Meta · Philippines ↗</a><a href="https://learnablemeta.com/maps/6730c7e71067595212e11a4d">Learnable Meta · Indonesia ↗</a></details>
 <details><summary>Photographs and guides</summary><p>Photographs are WebP reproductions from Wikimedia Commons. Open a clue for its creator and licence. Cover photos are cropped to fit. Text adapted from the Turkey study deck with guidance from <a href="https://www.plonkit.net/turkey">Plonk It</a> and <a href="https://rmrg.me/turkey/">RMRG</a>. Roadside exercises draw on the <a href="https://rmrg.me/philippines/">RMRG Philippines guide</a>. Teaching text shared under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. Media retain their individual licences. Public map references from <a href="https://learnablemeta.com/docs/api">Learnable Meta</a> are linked inside each deck.</p>
 ${Object.entries(SOURCES).map(([id,v])=>'<div class="attributes">'+id+attribution(byID[id])+'</div>').join('')}</details>
 <details><summary>Maps and code references</summary>${[['Turkish utilities','https://www.tbb.gov.tr/en/affiliated-administration'],['EGO transport','https://www.ego.gov.tr/'],['US route shapes','https://www.routemarkers.com/'],['Texas farm roads','https://www.txdot.gov/manuals/itd/glo/f.html'],['Republic names','https://en.wikipedia.org/wiki/List_of_Russian_federal_subject_name_etymologies'],['Turkish provinces · © OpenStreetMap contributors / ODbL','https://github.com/theaiagent/turkiye_iller_geojson'],['Open Database Licence','https://opendatacommons.org/licenses/odbl/1-0/'],['Philippines · James Faeldon','https://github.com/faeldon/philippines-json-maps'],['French regions · IGN / INSEE via Grégoire David','https://github.com/gregoiredavid/france-geojson'],['US states · PublicaMundi','https://github.com/PublicaMundi/MappingAPI'],['Russia · imsha, 2021','https://github.com/imsha/russia_geojson_regions_2021'],['Philippine landlines','https://en.wikipedia.org/wiki/Telephone_numbers_in_the_Philippines'],['US area codes','https://www.nanpa.com/'],['French postal codes','https://www.data.gouv.fr/fr/datasets/base-officielle-des-codes-postaux/']].map(([t,url])=>`<a href="${url}">${t} ↗</a>`).join('')}</details><details><summary>US and Indonesia field guides</summary><p>Common clues are a practical inspection order, without measured appearance rates. A multi-area exercise accepts the highlighted training regions. Natural features cross borders. The photo illustrates the clue and may come from just one of these areas.</p><a href="https://geo.magnusmagi.com/en/guide/united-states">MagiGeo · USA ↗</a><a href="https://geo.magnusmagi.com/en/guide/indonesia">MagiGeo · Indonesia ↗</a><a href="https://rmrg.me/indonesia/">RMRG · Indonesia ↗</a><a href="https://www.epa.gov/eco-research/ecoregions">EPA · Ecoregions ↗</a><p>Indonesian boundaries from denyherianto, projected and simplified into paths for this app.</p><a href="https://github.com/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces">Original dataset ↗</a><a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0 ↗</a></details><details><summary>Map and font licences</summary><p class="mini" style="white-space:pre-wrap">${esc(LEGAL)}</p></details>`)
}
migrate();
go('home');
