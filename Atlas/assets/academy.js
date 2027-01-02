'use strict';
const lessons={abc:'Alphabet',rep:'Republics',city:'Cities'},levels={big:'16 largest',cap:'21 capitals',all:'All 100'};
const lessonData={abc:alphabet,rep:republics,city:cities},lookupRu=Object.fromEntries(Object.values(lessonData).flat().map(x=>[x.id,x]));
const ruTracked=D.reading??={};
let ruQuery='',lesson='abc',level='big',academyFrom='country',lastRound;
function startAcademy(){
 ruQuery='';academyFrom=view==='finish'?'home':view;lesson=D.drill?.lesson||'abc';level=D.drill?.level||'big';go('academy')
}
function setLesson(k){lesson=k;ruQuery='';go('academy')}
function setLevel(k){level=k;ruQuery='';go('academy')}
function studySet(){
 return lessonData[lesson].filter(d=>lesson!=='city'||level==='all'||(level==='big'?d.major:d.capital))
}
function drillLabel(kind,l=lesson){
 return l==='abc'?(kind==='back'?'Latin → Cyrillic':'Cyrillic → Latin'):kind==='pair'?'Locate the capital':kind==='back'?'Locate Latin names':'Locate Cyrillic names'
}
function academy(){
 const a=studySet(),s=D.drill,letters=lesson==='abc',n=a.filter(d=>ruTracked[d.id]?.correct).length;
 app.innerHTML=headerBar('Russian')+tabs(lessons,lesson,'setLesson')+(lesson==='city'?tabs(levels,level,'setLevel'):'')+
 (s?bar('redo','Resume '+lessons[s.lesson].toLowerCase(),drillLabel(s.kind,s.lesson)+' · '+(s.i+1)+' / '+s.ids.length,"go('reading')"):'')+
 `<section class="panel"><div class="between"><b>${letters?'Russian alphabet':lesson==='rep'?'Republics of Russia':levels[level]}</b><small>${n} / ${a.length} correct</small></div>
 <div class="space"></div>${meter(n,a.length)}
 <p class="txt">${letters?'Approximate Latin readings for signs.':''+(lesson==='rep'?'Find each republic from its name or capital.':'City map questions score the surrounding federal subject.')}</p>
 ${btn(drillLabel('read')+icon('arrow'),"beginDrill('read')")}
 <div class="space"></div>${btn(drillLabel('back'),"beginDrill('back')",'secondary')}
 ${lesson==='rep'?'<div class="space"></div>'+btn('Locate the capital',"beginDrill('pair')",'secondary'):''}
 <p class="muted mini">${Math.min(D.count,a.length)} per round</p></section>`+
 heading('Reference','<small>'+a.length+' entries</small>')+
 (letters?'<p class="txt">Tap a letter for a memory tip. Look closely at В, Н, Р, С, У and Х. Their Latin lookalikes can be misleading.</p><div class="letters">'+a.map(d=>btn('<strong>'+bothCases(d)+'</strong><small>'+d.latin+'</small>',"letterTip('"+d.id+"')",ruTracked[d.id]?.correct?'learned':'')).join('')+'</div>':
 '<input class="search" placeholder="Search Russian or Latin" oninput="ruFind(this.value)"><div id="ruList"></div>');
 if(!letters){$('.academy input').value=ruQuery;ruFind(ruQuery)}
}
function bothCases(d){return d.ru+' '+d.ru.toLowerCase()}
function letterTip(id){
 const d=lookupRu[id];modal(bothCases(d)+' · '+d.latin,'<p class="txt">'+d.note+'</p><h3>'+d.example+' → '+romanize(d.example)+'</h3>')
}
function ruFind(q){
 ruQuery=q;
 $('#ruList').innerHTML=studySet().filter(d=>fold([d.ru,d.latin,d.name,ruSolution(d)].join(' ')).includes(fold(q))).map(d=>
 btn(`<span class="grow"><b lang="ru">${d.ru}</b><small class="green">${d.latin}${d.latin===d.name?'':' · '+d.name}</small><small>${d.cap?d.cap.ru+' → '+d.cap.latin:regionName('RU',d.k)}</small></span>${icon('map')}`,`openDetail('${d.id}')`,'listbtn')).join('')||'<p>No matches</p>'
}
function beginDrill(kind,replace=false,ids=null){
 if(D.drill&&!replace)return modal('Reading in progress',bar('redo','Resume reading','Continue the saved quiz',"go('reading')")+btn('Start new round',"beginDrill('"+kind+"',true)"));
 const rank=d=>ruTracked[d.id]?.[kind]??0;
 const a=studySet(),pool=ids||shuffle(a).sort((a,b)=>rank(a)-rank(b)).slice(0,D.count).map(d=>d.id);
 D.drill={lesson,kind,level,source:a.map(d=>d.id),ids:pool,i:0,results:[]};newQuestion()
}
function newQuestion(){
 let s=D.drill,id=s.ids[s.i],d=lookupRu[id],others=shuffle(s.source.filter(k=>k!==id));
 // Prefer plausible confusions, retaining variety over repeated rounds.
 if(s.kind!=='pair'){
  const groups=['БВРП','ИНЙЫ','ЕЁЭ','ШЩЧЦ','ЗЭВ','ЛПД','ЪЬЫ','ХКГ','ЮЯУ','ЖШЩ'];
  const near=x=>s.lesson==='abc'?groups.some(g=>g.includes(d.ru)&&g.includes(x.ru)):x.ru.split(' ').filter(w=>w!=='Республика').some(w=>d.ru.split(' ').some(z=>w[0]===z[0]&&z!=='Республика'));
  others.sort((a,b)=>Number(near(lookupRu[b]))-Number(near(lookupRu[a])))
 }
 s.options=shuffle([id,...others.slice(0,3)]);s.picked=null;s.mapPick=null;save();go('reading')
}
function reading(){
 lesson=D.drill.lesson;level=D.drill.level;
 const s=D.drill,d=lookupRu[s.ids[s.i]],done=s.picked!==null,letters=s.lesson==='abc',back=s.kind==='back',pair=s.kind==='pair';
 const show=x=>letters?bothCases(x):x.ru,answer=x=>pair?x.cap.ru:back?show(x):x.latin;
 if(!letters)return readPlace(s,d,done);
 const ok=s.picked===d.id;
 app.innerHTML=`<div class="top">${round('back','Save and return',"go('academy')")}<b>${lessons[s.lesson]}</b><small>${s.i+1} / ${s.ids.length}</small></div>
 ${meter(s.i+Number(done),s.ids.length)}
 <div class="readsign ${letters?'bigtype':''}"><small>${drillLabel(s.kind,s.lesson)}</small><strong lang="${back?'en':'ru'}">${back?d.latin:show(d)}</strong></div>
 <div class="readchoices ${letters?'compact':''}">${s.options.map((k,i)=>btn('<span class="letter">'+('ABCD'[i])+'</span><span>'+answer(lookupRu[k])+'</span>',"markReading('"+k+"')",'choice '+(done?(k===d.id?'selected':k===s.picked?'fail':''):' '),done)).join('')}</div>
 ${done?`<div class="answer"><b class="${ok?'good':'bad'}">${ok?'Correct · +10 XP':s.picked==='skip'?'Skipped':'Review this one'}</b><h3>${show(d)} → ${d.latin}</h3><p class="txt">${ruSolution(d)}</p></div>${btn((s.i+1===s.ids.length?'See results':'Next')+icon('arrow'),'nextReading()')}`:btn('Not sure',"markReading('skip')",'secondary')}`
}
function readPlace(s,d,done){
 const prompt=s.kind==='pair'?d.cap.ru:s.kind==='back'?d.latin:d.ru;
 const task=s.kind==='pair'?'Locate the republic of this capital':s.lesson==='city'?'Locate the city’s region':'Locate the republic';
 app.innerHTML=`<div class="top">${round('back','Save and return',"go('academy')")}<b>Russia</b><small>${s.i+1} / ${s.ids.length}</small></div>
 ${meter(s.i+Number(done),s.ids.length)}
 <div class="readsign"><small>${task}</small><strong>${prompt}</strong></div>
 ${mapMarkup('RU')}<section id="readAnswer"></section>`;
 const out=$('#readAnswer');
 if(!done)out.innerHTML=mapActions(s.mapPick,'markPlace');
 else out.innerHTML=`<div class="answer"><b class="${s.picked===d.id?'good':'bad'}">${s.picked===d.id?'Correct':s.picked==='skip'?'Skipped':'Look again'} · ${regionName('RU',d.k)}</b><h3>${d.ru} · ${d.latin}</h3><p class="txt">${ruSolution(d)}</p></div>${btn(s.i+1===s.ids.length?'See results':'Next','nextReading()')}`;
 openMap('RU',{blind:!done,targets:done?[d.k]:[],pick:s.mapPick,choose:done?null:k=>{
  s.mapPick=k;save();currentMap.select(k);out.innerHTML=mapActions(k,'markPlace');
  if($('.map.big'))$('.expand').click()
 }})
}
function markPlace(skip){
 const s=D.drill,d=lookupRu[s.ids[s.i]];
 if(!skip&&!s.mapPick)return;
 if(skip)s.mapPick=null;
 markReading(skip?'skip':s.mapPick===d.k?d.id:'miss')
}
function markReading(k){
 const s=D.drill;if(!s||s.picked!==null)return;
 const id=s.ids[s.i],ok=id===k;s.picked=k;s.results.push({id,ok});
 const record=ruTracked[id]??={};record[s.kind]=ok?(record[s.kind]||0)+1:-1;
 if(ok)record.correct=true;
 const t=D.days[day()]??={n:0,correct:0};t.n++;t.correct+=Number(ok);save();go('reading')
}
function nextReading(){
 const s=D.drill;if(!s||s.picked===null)return;
 if(++s.i<s.ids.length)return newQuestion();
 lastRound=s;D.drill=null;save();go('readDone')
}
function readDone(){
 const s=lastRound,wrong=s.results.filter(x=>!x.ok),n=s.results.length-wrong.length;
 app.innerHTML=headerBar('Results',"go('academy')")+
 `<div class="focusbox"><div class="eyebrow">${drillLabel(s.kind,s.lesson)}</div><h1>${n} of ${s.ids.length} correct</h1>${meter(n,s.ids.length)}</div>`+
 (wrong.length?btn('Retry '+wrong.length+' missed',"beginDrill(lastRound.kind,true,lastRound.results.filter(x=>!x.ok).map(x=>x.id))"):btn('New round',"beginDrill(lastRound.kind)"))+
 '<div class="space"></div>'+btn('Back to Russian',"go('academy')",'secondary')+heading('Solutions')+
 s.results.map(({id,ok})=>{let d=lookupRu[id];return `<div class="listbtn"><span class="${ok?'green':'bad'}">${icon(ok?'check':'close')}</span><span class="grow"><b>${d.ru} → ${d.latin}</b><small>${ruSolution(d)}</small></span></div>`}).join('')
}
