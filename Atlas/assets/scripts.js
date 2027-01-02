'use strict';
// Letter inventories are standard Cyrillic alphabets. Street signs can be bilingual.
const alphabets=[
 ['Russian','Russia','АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ','Ё Ы Э','Ы and Э are useful together. Printed Ё is often replaced by Е. Check a second word.','СЫКТЫВКАР|Syktyvkar','ОРЁЛ|Oryol'],
 ['Ukrainian','Ukraine','АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ','Ґ Є І Ї','Look for the two dots of Ї or the curved Є. І alone also appears in Belarusian and Kazakh.','КИЇВ|Kyiv','ЄВПАТОРІЯ|Yevpatoriia'],
 ['Belarusian','Belarus','АБВГДЕЁЖЗІЙКЛМНОПРСТУЎФХЦЧШЫЬЭЮЯ','Ў І','Ў has a curved mark over У. Belarusian uses І where Russian uses И. Russian is also common in Belarus.','МАГІЛЁЎ|Mahilioŭ','БАРЫСАЎ|Barysaŭ'],
 ['Bulgarian','Bulgaria','АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯ','Ъ Щ','Ъ is a common vowel inside words. It is much rarer as a Russian hard sign. Щ usually reads sht.','ВЕЛИКО ТЪРНОВО|Veliko Tarnovo','КЪРДЖАЛИ|Kardzhali'],
 ['Serbian','Serbia and parts of the Balkans','АБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ','Ђ Ћ Ј Љ Њ Џ','Ђ and Ћ help separate Serbian from Macedonian. Ј, Љ, Њ and Џ are shared. Serbian also uses Latin letters.','ЋУПРИЈА|Ćuprija','АРАНЂЕЛОВАЦ|Aranđelovac'],
 ['Macedonian','North Macedonia','АБВГДЃЕЖЗЅИЈКЛЉМНЊОПРСТЌУФХЦЧЏШ','Ѓ Ќ Ѕ','Look for an accent on Г or К. The letter Ѕ looks like Latin S but reads dz.','ЃОРЧЕ ПЕТРОВ|Gjorče Petrov','КУЌА|House · kuḱa'],
 ['Kazakh','Kazakhstan','АӘБВГҒДЕЁЖЗИЙКҚЛМНҢОӨПРСТУҰҮФХҺЦЧШЩЪЫІЬЭЮЯ','Ә Ғ Қ Ң Ө Ұ Ү Һ І','Look for the tail on Қ or the stroke across Ұ. Russian often appears alongside Kazakh.','ҚАРАҒАНДЫ|Qaraghandy','АҚТӨБЕ|Aqtöbe'],
 ['Kyrgyz','Kyrgyzstan','АБВГДЕЁЖЗИЙКЛМНҢОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ','Ң Ө Ү','These three letters also appear in Kazakh. Look for Ысык-Көл or the word жаңы for “new”. A single letter rarely settles it.','ЫСЫК-КӨЛ|Ysyk-Köl','ЖАҢЫ ЖОЛ|Jañy Jol · new road'],
 ['Mongolian','Mongolia','АБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ','Ө Ү','Ө and Ү also appear in Central Asia. Doubled vowels such as АА and ҮҮ are a useful second check.','УЛААНБААТАР|Ulaanbaatar','СҮХБААТАР|Sükhbaatar']
];
let langIndex=0;
function scripts(){
 const d=alphabets[langIndex],marks=d[3].split(' ');
 app.innerHTML=titleRow('Scripts')+`<div class="eyebrow">Cyrillic · 9 languages</div>
 <p class="txt">Identify the language first. The same script crosses borders.</p>
 ${D.languageRun?.items[D.languageRun.i]?btn('Resume language quiz',"go('identifyQuiz')"):btn('Identify the language '+icon('arrow'),'languageRound()')}
 <div class="space"></div>
 <select aria-label="Cyrillic language" class="search" onchange="langIndex=+this.value;scripts()">
 ${alphabets.map((a,i)=>'<option value="'+i+'" '+(i===langIndex?'selected':'')+'>'+a[0]+'</option>').join('')}</select>
 <article class="language"><div class="between"><small>${d[1]}</small><small>${d[2].length} letters</small></div>
 <div class="glyphs">${d[3]}</div><p class="txt">${d[4]}</p><div class="example">${d[5].split('|').join(' · ')}</div>
 <details><summary>Full alphabet</summary><div class="allGlyphs">${[...d[2]].map(u=>'<span class="'+(marks.includes(u)?'green':'')+'">'+u+u.toLowerCase()+'</span>').join('')}</div></details></article>
 ${actionRow('Russian reading','Letters & places','startAcademy()')}`
}
function languageRound(ids){
 const all=alphabets.flatMap((d,i)=>[i*2,i*2+1]);
 const a=ids||shuffle(all).slice(0,D.count);
 D.languageRun={i:0,items:a.map(n=>{let id=Math.floor(n/2);return {id,n,choices:shuffle([id,...shuffle(alphabets.map((_,k)=>k).filter(k=>k!==id)).slice(0,3)])}})};
 save();go('identifyQuiz')
}
function identifyQuiz(){
 const r=D.languageRun,t=r.items[r.i],n=r.items.length;
 if(!t){
  const m=r.items.filter(x=>x.id!==x.pick);
  app.innerHTML=headerBar('Cyrillic')+'<h1>'+ (n-m.length)+' / '+n+' correct</h1>'+meter(n-m.length,n)+'<div class="space"></div>'+
  (m.length?btn('Retry misses','languageRound(D.languageRun.items.filter(x=>x.id!==x.pick).map(x=>x.n))'):btn('Practise again','languageRound()'))+btn('Back to scripts',"go('scripts')",'secondary');return
 }
 const [name,area,letters,tip,note]=alphabets[t.id], [word,answer]=alphabets[t.id][5+t.n%2].split('|'),done=t.pick!==undefined;
 app.innerHTML=headerBar('Cyrillic')+meter(r.i+Number(done),n)+`<div class="readsign"><small>Which language? · ${r.i+1} / ${n}</small><strong>${word}</strong></div>
 <div class="readchoices">${t.choices.map(k=>btn(alphabets[k][0],"pickLanguage("+k+")",'choice '+(done?(k===t.id?'selected':k===t.pick?'fail':''):''),done)).join('')}</div>
 ${done?'<h3>'+name+' · '+answer+'</h3><p class="txt">'+note+'</p>'+btn(r.i+1===n?'Results':'Next',"D.languageRun.i++;save();go('identifyQuiz')"):''}`
}
function pickLanguage(k){
 const t=D.languageRun.items[D.languageRun.i];
 if(t.pick!==undefined)return;
 t.pick=k;const mark=D.days[day()]??={n:0,correct:0};mark.n++;mark.correct+=Number(k===t.id);save();identifyQuiz()
}
