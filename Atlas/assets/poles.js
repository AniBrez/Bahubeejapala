'use strict';
// Each question pairs a diagnostic detail with a visually similar alternative.
const polePairs={
 PH:[
 ['mesh','slot','Which shaft points to the Zamboanga Peninsula?','Look for sky through a steel lattice. In Zamboanga Sibugay, even light local poles can have this pattern. The concrete channel in the other example has a solid back.'],
 ['slot','mesh','Which pole fits northern Luzon or the Bacolod area?','A long recess casts a shadow inside the concrete. Check for sugarcane before choosing the Negros exception.'],
 ['mesh','hanging','Which lattice pole gives the stronger western Mindanao clue?','Prefer the small distribution pole. The large highway version with three hanging strings also occurs away from the peninsula.'],
 ['ladder','shortlinks','Which top is the better Manila clue?','Count the rungs. The local style has many fine links joining angle bars. Two links between square rods occur across the country.'],
 ['meter','blankmeter','Which detail would make you check Panay or Guimaras?','Check for a yellow backboard behind the dials. An ordinary grey meter or yellow paint elsewhere gives little help.'],
 ['sleeve','neck','Which fitting suggests Bohol?','Find the wide sleeve between the lowest ceramic piece and the arm. A long extension above three ribs suggests Leyte or Biliran.'],
 ['neck','rib','Which insulator favours Biliran or northwest Leyte?','Follow the wire down the long neck before counting the three ridges. A dense grey stack is a better Manila clue.'],
 ['cylinder','quad','Which four-ridge shape fits Ilocos Norte or southern Biliran?','Four shallow rings cling to a thick core. Broad plates separated by daylight belong to the Davao Occidental example.'],
 ['quad','double','Which stack suggests the Davao Occidental coast?','Count four broad plates on one pin. With just two, check the southern part of the Eastern Samar coast. Treat both as local clues.'],
 ['gamu','abra','Which box would send you to Isabela?','GMI and GMU are possible readings for Gamu. BGE can point to Bangued in Abra. The letters matter more than box colour.']
 ],
 ID:[
 ['even','offset','Which top makes North Sumatra a strong candidate?','Compare the bar ends before counting pins. Equal arms with a one–two split are the clue. Unequal arms with two braces cover a wider area.'],
 ['offset','centred','Which outline leans toward Sumatra or southern Sulawesi?','One arm is visibly longer and two braces are present. Confirm on a straight stretch since turns can change the hardware.'],
 ['frame','under','Which fitting is the better Bali lead?','Look for the open rectangle below the bar. A small close-fitting extra piece suggests northern or central Sulawesi instead.'],
 ['reverse','flush','Which side view supports Sulawesi?','The flat vertical face sits away from the shaft, with the channel opening towards it. A flat face against the pole is the more usual arrangement.'],
 ['paintcode','tape','Which mark should make you check Bali?','Look for short horizontal lines of painted text. Two coloured bands around a thin companion pole are a different clue.'],
 ['tape','paintcode','Which detail favours the eastern arm of Central Sulawesi?','Look beside the power pole. The bands belong near the top of a separate slim black post. They also occur in parts of Southeast Sulawesi.'],
 ['red','spikes','Which spike collar points towards Bintan?','The deep red finish is the clue. Plain downward guards are more useful in Central Sulawesi when paired with yellow, white and black markers.'],
 ['power','cabinet','Which electrical box favours Batam over Bintan?','Read BRIGHT on the utility label. A blue and white cabinet favours Bintan in this comparison.'],
 ['arms','centred','Which repeated layout suggests Langsa in Aceh?','Three or four complete bars stand out here. Check another ordinary pole along the same road to rule out a junction.'],
 ['greenlamp','blue','Which street detail favours Ampana over Tolitoli?','Long green lights fit Ampana. Blue poles repeated alongside blue gates and fences fit Tolitoli. Both towns are in Central Sulawesi.']
 ]
};
const poleCard=(cc,id)=>byID[cc+'-road-'+id];
let poleRun;
function poleMenu(){
 const ph=roadCC==='PH';
 return streetEntry(roadCC)+bar('focus','Spot the difference','10 visual pairs · '+NAMES[roadCC],"startPairs()")+
 `<details class="panel poleKey"><summary>How to read a pole</summary><p class="txt">${ph?'Start with the shaft. Look through it for open steel, then check for a solid recess. Move to the meter backing and any readable letters. Finally count the links or ceramic rings.':'Find a straight run of ordinary poles. Compare the arm lengths on either side of the shaft. Then count pins and inspect the shape directly below the arm.'}</p>
 <div class="polePair">${(ph?[['mesh','Open steel'],['slot','Solid groove'],['cylinder','Four ridges'],['quad','Four plates']]:[['centred','Equal arms'],['even','Equal · shifted pins'],['offset','Unequal · two braces'],['frame','Open frame']]).map(([a,t])=>'<div>'+infraGraphic({cat:'Poles',art:a})+'<small>'+t+'</small></div>').join('')}</div>
 <p class="txt">${ph?'An eight-sided metal shaft or single insulator on a side extension can help identify the Philippines. Both have little value for choosing a province.':'Round concrete or black steel shafts with red and white paint help identify Indonesia. Use the fittings and local signage to narrow the island.'}</p></details>`
}
function startPairs(items=polePairs[roadCC],cc=roadCC){
 poleRun={cc,items:shuffle(items).map(d=>({d,side:Math.random()<.5?0:1})),i:0};
 go('pairQuiz')
}
function pairQuiz(){
 const s=poleRun,n=s.items.length,entry=s.items[s.i],header=headerBar('Spot the difference');
 if(!entry){
  const wrong=s.items.filter(x=>x.pick!==x.side);
  app.innerHTML=header+`<div class="panel phPanel"><div class="eyebrow">${NAMES[s.cc]} · Poles</div><h1>${n-wrong.length} / ${n} correct</h1>${meter(n-wrong.length,n)}
   ${wrong.length?btn('Retry missed pairs','startPairs(poleRun.items.filter(x=>x.pick!==x.side).map(x=>x.d),poleRun.cc)'):btn('Practise again','startPairs(polePairs[poleRun.cc],poleRun.cc)')}${btn(s.cc==='VN'?'Vietnam guide':'Back to poles',"goBack()",'secondary')}</div>`;return
 }
 const {d,side,pick}=entry,[yes,no,q,explain]=d,done=pick!==undefined,card=poleCard(s.cc,yes);
 app.innerHTML=header+`<div class="between"><span class="eyebrow">${NAMES[s.cc]} · Poles</span><small>${s.i+1} / ${n}</small></div>${meter(s.i+Number(done),n)}<h2 class="pairQ">${q}</h2><div class="polePair">
 ${(side?[no,yes]:[yes,no]).map((a,i)=>btn((s.cc==='VN'?vnDraw({art:a,vnKind:'visual',cat:'Poles'}):infraGraphic({cat:'Poles',art:a}))+'<b>'+('AB'[i])+(done?(i===side?' ✓':pick===i?' ×':''):'')+'</b>','pickPair('+i+')',done?(i===side?'right':pick===i?'wrong':''):'',done)).join('')}</div>
 ${done?`<div class="phOutcome"><b class="${pick===side?'green':'bad'}">${pick===side?'Correct':'Answer · '+'AB'[side]} · ${card.place}</b><p class="phTip">${explain}</p></div>
 ${btn((s.i+1===n?'See results':'Next pair')+icon('arrow'),"poleRun.i++;go('pairQuiz')")}${svRelated(card)}${mapMarkup(s.cc)}`:'<p class="phHint">Tap the matching illustration.</p>'}`;
 if(done)openMap(s.cc,{targets:card.r})
}
function pickPair(i){
 const a=poleRun.items[poleRun.i];if(!a||a.pick!==undefined)return;
 a.pick=i;const today=D.days[day()]??={n:0,correct:0};today.n++;today.correct+=Number(i===a.side);save();go('pairQuiz')
}
