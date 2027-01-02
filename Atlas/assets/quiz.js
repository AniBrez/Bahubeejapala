'use strict';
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
 // Retain the session fields used by earlier versions without displaying choices.
 session.shown=active().r[0];session.options=[]
}
function pause(){modal('Pause practice?',`<p>Your place and answers are saved on this device.</p>${btn('Keep going','closeSheet()')}<div class="space"></div>${btn('Save and exit',"go('home')",'secondary')}`)}
function resume(){session=D.session;if(!session.options){buildOptions();save()}go('quiz')}
function cardDetail(){
 app.classList.toggle('vnQuiz',detail.c==='VN');
 let c=detail;app.innerHTML=`<div class="top">${round('back','Back','goBack()')}<h3>${NAMES[c.c]}</h3><span class="bookmark">${markButton(c.id)}</span></div>${clueMedia(c)}<h3 class="clue">${esc(c.q)}</h3>${feedback(c)}${svRelated(c)}${mapMarkup(c.c)}${attribution(c)}${btn('Back to list','goBack()','secondary')}`;
 openMap(c.c,{targets:c.r})
}
function feedback(c){
 if(c.reading)return `<div class="answer"><h2>${esc(c.place)}</h2><p class="txt">${esc(c.why)}</p></div>`;
 let extra=MAPS[c.c].r[c.r[0]].ru;return `<div class="answer">${c.r.length>1?'<div class="eyebrow">Accepted areas</div><p class="areas">'+esc(place(c))+'</p>':'<h2>'+esc(place(c))+'</h2>'}<div class="muted">${[extra,c.place].filter(Boolean).join(' · ')}</div><p class="txt">${esc(c.why)}</p></div>`}
function quiz(){
 const c=active(),done=session.graded,last=session.results.at(-1);
 app.classList.toggle('vnQuiz',c.c==='VN');app.classList.toggle('vnBlind',!done);
 app.innerHTML=`<div class="top">${round('close','Pause','pause()')}<div class="row"><span class="flag">${flags[c.c]}</span><b>${NAMES[c.c]}</b></div><small>${session.i+1} / ${session.ids.length}</small><span class="bookmark">${markButton(c.id)}</span></div>
 ${meter(session.i+Number(done),session.ids.length)}${clueMedia(c)}<div class="clue strong">${esc(c.q)}</div>
 ${done?`<div class="between ${last.ok?'good':'bad'}"><b>${last.ok?'Correct':session.pick?'You chose '+regionName(c.c,session.pick):'Skipped'}</b><small>${last.ok?'+10 XP':'Review again'}</small></div>`:''}
 ${mapMarkup(c.c)}
 <section id="response"></section>`;
 openMap(c.c,{blind:!done,pick:session.pick,targets:done?c.r:[],choose:done?null:selectRegion});
 if(done){
  $('#response').innerHTML=feedback(c)+(last.ok?`<b class="mini">How well did you know it?</b><div class="ratings">${['Guessed','Hard','Good','Easy'].map((t,i)=>btn(t+'<small>'+period(interval(i))+'</small>',`advance(${i})`,'',session.hinted&&i>1)).join('')}</div>`+(session.hinted?'<small>Hint used · review sooner</small>':''):btn((session.i+1===session.ids.length?'See results':'Next clue')+icon('arrow'),'advance(0)'))+attribution(c)+svRelated(c)
 }else paintOptions();
}
function selectRegion(k){
 if(session.graded)return;
 session.pick=k;save();currentMap.select(k);paintOptions();
 if($('.map.big'))$('.expand').click();
}
function mapActions(selected,action,prompt='Tap an outline'){
 return `<div class="pinHint" role="status">${selected?'Selected · Tap again to move':prompt+' · Pinch to zoom'}</div>
 <div class="foot">${btn('Show answer',action+'(true)','secondary')}${btn('Confirm',action+'(false)','primary',!selected)}</div>`
}
function paintOptions(){
 $('#response').innerHTML=mapActions(session.pick,'grade',active().r.length>1?'Tap any matching area':'Tap an outline')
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
function retry(){launch(session.results.filter(r=>!r.ok).map(r=>byID[r.id]),'Missed clues')}
function clueMedia(c){
 const s=c.sign||(c.reading?c.art:'');
 return s?'<div class="sign"><b class="textSign">'+esc(s)+'</b></div>':''
}
function attribution(){return ''}
function finish(){
 const n=session.ids.length,missed=session.results.filter(t=>!t.ok).length;
 app.innerHTML=headerBar('Round complete',"go('home')")+'<div class="panel"><h1>'+(n-missed)+' / '+n+'</h1>'+meter(n-missed,n)+'</div><div class="space"></div>'+
 (missed?btn('Retry misses','retry()'):'')+btn('Guides',"go('home')",'secondary')+
 session.results.map(t=>{const c=byID[t.id];return '<div class="listbtn"><span class="'+(t.ok?'green':'bad')+'">'+icon(t.ok?'check':'close')+'</span><span>'+esc(c.sign||c.art||c.place)+'<small>'+esc(place(c))+'</small></span></div>'}).join('')
}
migrate();
go('home');
