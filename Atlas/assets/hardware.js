'use strict';
// Vector details are recognition sketches. The labels explain which parts to compare.
function infraGraphic(d){
 const k=d.art, ink='#243540',metal='#566875',light='#e7ebed',red='#d44338',gold='#ffce23',blue='#1478c1';
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const path=(points,c=ink,w=2,fill='none')=>`<path d="${points}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 let p=rect(0,0,240,130,'#bcdeea',7)+path('M0 97L35 76L53 81L100 60L140 77L180 70L240 100V130H0Z','none',0,'#8fad9b')+path('M0 108L60 90L104 94L178 86L240 99V130H0Z','none',0,'#5f876e');
 if(d.cat==='Poles'){
  const post=(x,y,w=14,c=metal)=>rect(x-w/2,y,w,130-y,c)+rect(x-w/2,y,3,130-y,'#ffffff44');
  const pin=(x,y)=>path(`M${x} ${y}v-18`,metal,3)+rect(x-5,y-18,10,10,ink,2)+rect(x-7,y-15,14,2,'#78848a');
  const arm=(y,xs=[51,111,189])=>rect(40,y,160,6,metal)+xs.map(x=>pin(x,y)).join('');
  if(['rib','neck','cylinder'].includes(k)){
   const n=k==='rib'?10:k==='neck'?3:4,top=k==='neck'?55:22;
   p+=post(120,96,18)+rect(35,94,170,10,metal)+rect(116,14,8,80,ink)+rect(105,6,30,12,metal,4)+path('M0 12Q60 17 120 12T240 12',ink,2)
   +rect(96,top,48,88-top,'#828f94',7)+repeat(n,i=>rect(90,top+i*(88-top)/n,60,k==='rib'?4:8,ink,4)+rect(93,top+i*(88-top)/n,54,2,'#566572',1))
  }
  if(['gamu','abra','cabinet','power','paintcode'].includes(k)){
   p+=post(120,0,49,'#798580')+rect(92,27,56,5,ink)+rect(92,92,56,5,ink);
   const text=(x,y,s,size,col)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="bold" font-family="monospace" font-size="${size}" fill="${col}">${s}</text>`;
   if(k==='paintcode')p+=rect(96,29,48,67,'#18518a')+text(120,57,'A 12',16,light)+text(120,79,'057',17,light);
   else if(k==='cabinet')p+=rect(62,12,108,102,blue,6)+rect(71,21,87,85,'#f0f1e6',3)+rect(140,57,6,19,ink)+repeat(4,i=>rect(82,29+i*6,42,3,metal));
   else if(k==='power')p+=rect(51,19,138,87,'#e3e7e7',6)+rect(63,34,114,36,'#dd6014',5)+text(120,57,'BRIGHT PLN',16,'white')+rect(89,78,62,13,metal,2);
   else{let bg=k==='gamu'?ink:light,fg=k==='gamu'?light:ink;p+=rect(61,18,118,90,bg,6)+text(120,67,k==='gamu'?'GMI':'BGE',36,fg)+text(120,90,'01  087',14,fg)}
  }
  if(k==='offset')p+=post(87,15)+arm(28,[50,130,189])+path('M49 33L87 76L189 33',ink,4);
  if(k==='centred')p+=post(120,15)+arm(28);
  if(k==='aframe')p+=path('M75 133L120 22L165 133M99 76H141',metal,9)+arm(24);
  if(k==='reverse'||k==='flush'){
   p+=rect(94,0,45,130,'#778385')+rect(97,0,5,130,'#b3bab4');
   p+=path(k==='reverse'?'M139 32H184V86H139':'M184 32H139V86H184',ink,8)+path('M61 59H194',metal,4)+rect(184,52,7,14,ink);
   p+=path('M206 35H230M206 35L215 28M206 35L215 42','#a74026',3);
  }
  if(k==='greenlamp')p+=post(61,0,17)+path('M61 67L122 29H206M61 85L139 29','#007345',6)+rect(169,24,53,14,'#0a5c43',7)+rect(175,36,40,4,light);
  if(k==='blue')p+=post(60,0,23,blue)+repeat(7,i=>rect(91+22*i,70,13,60,i%2?blue:light,3))+rect(87,80,151,7,blue)+rect(87,111,151,7,blue);
  if(k==='shortlinks')p+=post(120,67,21)+rect(98,10,8,67,ink)+rect(137,10,8,67,ink)+path('M102 20H141M102 57H141',ink,2);
  if(k==='hanging')p+=rect(108,22,24,108,metal)+repeat(5,i=>path(`M109 ${25+21*i}l22 21m0 -21l-22 21`,ink,3))+rect(15,17,210,6,metal)+[28,62,205].map(x=>path(`M${x} 21v58`,ink,3)+repeat(5,i=>rect(x-11,28+i*8,22,5,ink,2))).join('');
  if(k==='blankmeter')p+=post(120,0,19)+rect(67,20,106,89,metal,5)+dot(120,61,32,light)+rect(97,49,46,16,ink)+dot(120,78,4,red);
  if(k==='mesh')p+=arm(24)+rect(106,24,5,106,metal)+rect(129,24,5,106,metal)+repeat(5,i=>path(`M110 ${30+i*21}l20 21m0 -21l-20 21`,metal,3));
  if(k==='slot')p+=arm(25)+rect(104,20,32,110,'#888f8d')+rect(107,29,16,101,'#586464',3)+rect(127,20,9,110,'#b7bdb5')+rect(108,32,3,97,'#444c50');
  if(k==='ladder')p+=post(120,67,21)+rect(97,11,6,72,ink)+rect(137,11,6,72,ink)+rect(103,11,3,68,metal)+rect(143,11,3,68,metal)+repeat(6,i=>path(`M100 ${17+i*10}h40`,ink,1.6))+rect(97,74,47,6,metal);
  if(k==='meter')p+=post(120,0,21)+rect(59,33,122,69,gold,3)+repeat(3,i=>path(`M${81+i*39} 10v105`,ink,2)+rect(66+i*39,44,30,45,metal,3)+dot(81+i*39,62,13,light)+rect(72+i*39,57,18,7,ink)+dot(81+i*39,72,2,red));
  if(['sleeve','double','quad'].includes(k)){
   const n=k==='quad'?4:k==='double'?2:1;
   p+=post(120,100,19)+rect(37,95,166,11,metal)+rect(k==='sleeve'?109:117,16,k==='sleeve'?22:6,80,ink,2)+path('M0 16Q80 24 120 14Q200 23 240 16',ink,2)+rect(103,8,34,15,metal,5)+repeat(n,i=>rect(85,24+15*i,70,k==='sleeve'?15:8,ink,5)+rect(89,25+15*i,61,3,metal,2))
  }
  if(k==='paint')p+=[blue,'#e05793','#e87532'].map((c,i)=>post(52+i*68,0,21,'#818781')+post(52+i*68,52,21,c)).join('');
  if(k==='lamp')p+=repeat(3,i=>path(`M${45+i*70} 130V44q0 -25 29 -25`,gold,7)+rect(67+i*70,16,20,8,ink,4)+rect(41+i*70,95,8,7,ink)+rect(41+i*70,110,8,7,ink));
  if(['even','under','frame','tape','arms'].includes(k)){
   p+=post(120,17)+arm(25,k==='even'?[51,153,189]:[51,120,189]);
   if(k==='under')p+=rect(93,35,54,5,ink)+rect(99,40,42,5,metal);
   if(k==='frame')p+=path('M82 31V63H158V31',ink,5);
   if(k==='arms')p+=arm(59)+arm(93);
   if(k==='tape')p+=post(212,49,7,ink)+rect(208,54,8,6,'#44baff')+rect(208,65,8,6,'#40cf8c')
  }
  if(k==='flap')p+=post(120,0,24)+path('M120 25L166 37V99L120 87Z','#88999c',1,'white')+rect(104,33,26,5,ink)+rect(104,74,26,5,ink);
  if(k==='spikes'||k==='red')p+=post(120,0,23)+repeat(13,i=>path(`M${107+i*2.1} 47L${55+i*10.8} 84`,k==='red'?'#912026':ink,3))+rect(104,42,32,9,k==='red'?'#912026':ink);
  if(k==='ads')p+=post(120,0,23)+['SEDOT WC','MAMPET','SEDOT WC'].map((s,i)=>rect(60,7+i*39,120,34,i===1?gold:light,2)+`<text x="120" y="${29+i*39}" font-size="16" font-family="sans-serif" font-weight="bold" fill="${ink}" text-anchor="middle">${s}</text>`).join('')
 }else{
  p+=rect(0,108,240,22,'#7a8083')+rect(0,103,240,6,'#b4bab8');
  if(k==='aggregate')p+=repeat(3,i=>`<g transform="translate(${4+79*i} 0)">`+path('M0 103L9 51H62L71 103Z',metal,2,'#cac6b8')+repeat(28,j=>dot(12+j*19%48,57+j*13%42,2+j%3,['#747a77','#9e9385','#e0d9cb'][j%3]))+'</g>');
  else if(k==='sticks')p+=repeat(5,i=>rect(16+49*i,32,7,72,light)+rect(16+49*i,32,7,23,red));
  else if(['yellow','triple','bands'].includes(k)){
   p+=repeat(4,i=>rect(20+64*i,40,11,64,k==='yellow'?gold:light))+rect(0,37,240,35,k==='yellow'?'#bec6cc':k==='bands'?gold:'white')+rect(0,65,240,5,'#0002');
   if(k==='triple')p+=repeat(3,i=>repeat(3,j=>path(`M${12+i*82+j*14} 72l17 -35`,ink,7)));
   if(k==='bands')p+=repeat(8,i=>path(`M${1+i*31} 72l17 -35`,ink,13))
  }else{
   const rail=k==='redrail'?red:k==='diagonal'?blue:k==='scroll'?ink:gold;
   p+=repeat(3,i=>rect(97+61*i,43,14,61,light)+(k==='hex'?rect(97+61*i,78,14,25,ink):''))+rect(80,42,160,9,rail)+rect(80,68,160,8,rail);
   p+=rect(10,17,79,87,k==='redrail'?light:k==='hex'||k==='scroll'?ink:k==='diagonal'||k==='sumba'?gold:red,3);
   if(k==='siger')p+=rect(10,75,79,29,ink)+path('M16 41L26 50L26 34L38 45L38 32L45 42L50 24L55 42L62 32L62 45L74 34L74 50L83 41L73 68H26Z',ink,1,gold);
   if(k==='hex')p+=repeat(5,j=>repeat(j%2?3:4,i=>`<g transform="translate(${23+(j%2)*9+18*i} ${30+15*j})">`+path('M0 -10L9 -5V5L0 10L-9 5V-5Z',light,2)+'</g>'));
   if(k==='redrail')p+=rect(10,34,79,12,red)+rect(10,74,79,12,red);
   if(k==='flower')p+=repeat(8,i=>`<ellipse cx="50" cy="41" rx="7" ry="14" fill="${gold}" transform="rotate(${i*45} 50 59)"/>`)+dot(50,59,7,ink);
   if(k==='scroll')p+=repeat(2,i=>`<g transform="rotate(${i*180} 50 61)">`+path('M23 92C22 75 77 55 74 38C70 17 42 31 55 43L63 38M23 78Q16 32 39 29',gold,4)+'</g>');
   if(k==='diagonal')p+=path('M10 36L29 17H48L10 55ZM10 75L68 17H87L10 94ZM20 104L89 35V54L39 104ZM58 104L89 73V92L77 104Z','none',0,blue);
   if(k==='sumba')p+=rect(10,36,79,51,ink)+rect(93,45,147,44,'#962e29')+repeat(4,i=>path(`M${94+i*37} 67l18 -16l18 16l-18 16Z`,light,3))
  }
 }
 return `<svg class="symbol" viewBox="0 0 240 130" aria-hidden="true">${p}</svg>`
}
const roadTopics={Poles:'Poles',Guardrails:'Rails',Crops:'Crops',Terrain:'Terrain'};
let roadTopic='Poles',roadCC='PH',roadFrom='country';
function openRoads(cc){roadFrom=view;roadCC=cc;roadTopic='Poles';go('roads')}
function roadSet(){return deck(roadCC).filter(d=>d.road===roadTopic).sort((a,b)=>Number(!!b.common)-Number(!!a.common))}
function roadChange(k){roadTopic=k;go('roads')}
function roadSwitch(cc){roadCC=cc;go('roads')}
function roads(){
 const a=roadSet(),ph=roadCC==='PH';
 const tip={
 Poles:ph?'Start at the shaft. Check solid concrete versus open steel, then the meter panel. Count ceramic layers only if the view is sharp.':'Compare the two sides of the arm, then count pins. Inspect the fittings below the bar. Skip transformer poles and junctions.',
 Guardrails:ph?'Compare the rail, its supports and the blocks separately. Count the repeated stripes between gaps.':'Plain steel rails are weak clues. At a bridge compare the end block, rail colour, support posts and roadside markers as a set.',
 Crops:'Look at planting density and height before leaf shape. Plant photos illustrate species and may come from outside the training area.',
 Terrain:ph?'Check slope, canopy and rock together. A whole stand of trees or shrubs carries more weight than one specimen.':'Compare closed forest, dry grassland and irrigated valleys. Rainy-season growth can disguise a dry climate.'
 }[roadTopic];
 app.innerHTML=headerBar('Roadside guide')+tabs({PH:'Philippines',ID:'Indonesia'},roadCC,'roadSwitch')+tabs(roadTopics,roadTopic,'roadChange')+
 `<div class="focusbox"><span class="eyebrow">${roadTopic==='Guardrails'?'Rails & road edges':roadTopic} · ${a.length} clues</span><p>${tip}</p><small>Common clues come first. Highlighted areas are practice examples. Similar scenes can occur elsewhere.</small></div>${roadTopic==='Poles'?poleMenu():''}${modeTabs()}${btn('Practice this topic '+icon('arrow'),"launch(roadSet(),NAMES[roadCC]+' · '+roadTopic)")}${heading('Compare examples')}
 ${a.map(d=>btn(`<span class="tile">${d.pic?img(d.pic,'thumb'):diagram(d)}</span><span class="grow"><b>${esc(d.pattern?d.place:d.q)}</b><small>${d.common?'★  ':''}${esc(place(d))}</small></span>${icon('chev')}`,`openDetail('${d.id}')`,'listbtn signalrow')).join('')}`
}
