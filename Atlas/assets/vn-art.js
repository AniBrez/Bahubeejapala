'use strict';
// Original schematic drawings of the parts being compared.
function vnDraw(c){
 const k=c.art,ink='#243643',cement='#87969a',snow='#edf2e3',green='#2d7350',tile='#b75833';
 if(c.vnKind!=='visual')return '<div class="vns '+c.vnKind+'">'+esc(c.art)+'</div>';
 if(vnSigns[k])return '<div class="vns '+(c.cat==='Highways'?'ql':'')+'">'+vnSigns[k][0]+'<span>'+vnSigns[k][1]+'</span></div>';
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,f='none',s='none',w=1)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const line=(d,col=ink,w=3)=>path(d,'none',col,w);
 const box=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const oval=(x,y,w,h,f)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}"/>`;
 const at=(x,y,z,p)=>`<g transform="translate(${x} ${y}) scale(${z})">${p}</g>`;
 const svg=p=>'<svg class="symbol" viewBox="0 0 240 130" aria-hidden="true">'+p+'</svg>';
 const hill=path('M0 87L18 63 37 70 69 43 100 61 146 39 171 57 198 45 240 72V130H0Z','#82a695')+path('M0 74Q52 89 78 71T162 76T240 68V130H0Z','#4b8467');
 const sky=box(0,0,240,130,'#bbdfeb',6)+oval(185,21,15,15,'#ffedb3')+oval(51,22,34,4,'#ffffffaa');
 if(c.cat==='Poles'){
  let p=box(0,0,240,130,'#bedfec',6)+hill;
  const shaft=(x,h=0)=>box(x-9,5,18,125,cement)+box(x+5,5,4,125,'#687a82')+rep(h,i=>box(x-5,120-i*12,8,8,ink,1));
  const pin=(x,y)=>line(`M${x} ${y}v-12`)+box(x-4,y-13,8,7,ink,2)+box(x-6,y-9,12,2,'#476378');
  const bar=(y,a=43,b=197)=>box(a,y,b-a,5,ink)+[a+8,120,b-8].map(x=>pin(x,y)).join('');
  if(k==='bamboo')return svg(p+line('M121 130L114 11','#96692f',9)+rep(7,i=>line(`M${109+i} ${16+i*17}h11`,'#655025',3))+line('M0 13Q54 26 114 17T240 24',ink,2));
  if(k==='twins')p+=shaft(108,9)+shaft(132,9);else p+=shaft(120,k==='tall'?9:k==='half'?5:0);
  if(['tall','twins','half','smooth','black','silver','holes'].includes(k))p+=bar(17);
  if(k==='holes')p+=rep(6,i=>oval(118,27+i*8,1.8,1.8,ink));
  if(k==='smooth'||k==='black')p+=box(110,80,18,21,'#172128')+rep(3,i=>box(113,84+i*5,11,1,snow));
  if(k==='silver')p+=box(105,49,30,37,'#63707c')+box(107,50,24,35,'#ccd5db')+box(112,50,6,35,'white');
  if(k==='trap'||k==='triangle')p+=bar(23)+line(k==='trap'?'M53 28L92 66H148L187 28':'M53 28L120 66L187 28',ink,4);
  if(k==='above')p+=bar(71)+line('M70 71L120 17L170 71',ink,5)+pin(120,17);
  if(k==='one'||k==='elbow')p+=bar(26,107,223)+line(k==='one'?'M205 31L120 81':'M205 31L158 81H120',ink,4);
  if(k==='triple')p+=rep(3,i=>at(0,i*39,1,bar(16,105,213)+line('M199 21L162 45H120')));
  if(k==='spool'||k==='mini')p+=rep(3,i=>at(0,i*34,1,k==='spool'?line('M128 26H151')+box(134,17,12,18,ink,3)+box(138,20,5,12,'#48677b'):line('M129 32H165V26')+pin(159,31)));
  if(k==='vent')p+=box(62,23,102,84,'#dce5e5',4)+box(164,24,18,82,'#8796a1')+rep(2,i=>box(71+i*45,36,38,48,cement,4)+box(75+i*45,42,30,23,ink,2)+box(75+i*45,32,31,5,ink))+rep(7,i=>box(167,40+i*7,12,3,ink,1));
  return svg(p)
 }
 const palm=line('M0 0Q4 -32 0 -54','#734e31',4)+rep(7,i=>`<g transform="translate(0 -53) rotate(${i*39})">${path('M0 0Q17 -14 32 4Q18 -2 0 0',i%2?green:'#1c553f')}</g>`);
 const house=(h,col=snow)=>box(0,-h,40,h,col)+path(`M-5 ${-h}l22 -14h11l17 14Z`,tile)+box(14,-19,12,19,ink)+rep(Math.floor((h-4)/22),j=>box(3,-h+4+22*j,33,9,ink)+box(1,-h+13+22*j,38,3,'#bfa582'));
 const tower=(f)=>path('M0 0L4 -21 11 -27 17 -56 24 -59 30 -51 38 -25 44 -17 53 0Z',f)+path('M17 -9L21 -51 31 -28 34 -18Z','#142a3030');
 let p=sky+hill+box(0,89,240,41,'#b2bd5c');
 if(['karst','sea','river','cave'].includes(k)){
  p=sky+box(0,78,240,52,k==='sea'?'#4898ac':'#b1bb4e')+rep(7,i=>at(i*38-15,78+i%3*4,.65+(i*7%5)*.15,tower(k==='karst'?'#515c5c':i%2?'#488379':'#31675d')));
  if(k==='karst')p+=rep(13,i=>at(i*20-4,121+i%3*6,.43+i%4*.1,tower('#344344')));
  else p+=path('M0 95Q146 83 240 96V105Q62 90 0 127Z','#70b8b8')+line('M70 112h60M143 102h46M8 99h44',snow,1)+path('M93 107h49l-10 6h-29Z','#783d22')+line('M118 107V87',ink,1)+path('M120 87l17 17h-17Z','#efb558')
 }
 if(['canal','delta','low','coco','ricehills','spire'].includes(k)){
  const south=['canal','low','coco'].includes(k);
  p=sky+(k==='ricehills'?hill:'')+box(0,80,240,50,'#afc968')+rep(5,i=>line(`M${38*i} 80l${(i-3)*25} 50`,'#6d9140',2))+path('M147 80H159L232 130H55Z','#5caaa9')+line('M146 81L55 130M161 81L232 130','#8a804d',3);
  p+=rep(4,i=>at(4+i*32,82,.7,house(south?32:58+i%2*20,i%2?'#ffdf9d':snow)));
  if(south)p+=rep(4,i=>at([13,57,188,228][i],104-i%2*20,1.2-i%2*.3,palm))+line('M88 109Q133 88 217 110','#e2bb89',5);
  else if(k==='spire')p+=rep(4,i=>line(`M${18+i*32} ${33-i%2*14}v-16`,ink,2));
  else p+=box(31,105,31,9,'#777970')+box(35,92,22,14,'#9f9e94')+box(40,93,11,9,ink)
 }
 if(['terrace','basalt','acacia','pine','mountain','island','sapa'].includes(k)){
  if(k==='terrace')p+=rep(8,i=>line(`M-5 ${69+i*9}q40 19 99 5T245 ${57+i*10}`,['#d2bf5e','#4c8746','#85a245'][i%3],8));
  if(k==='basalt'||k==='island')p+=path('M0 130L129 82H143L229 130Z','#bb5832')+path('M47 130L131 83H139L193 130Z','#db8650');
  if(k==='island')p+=box(0,82,65,48,'#58a9b6')+at(42,118,1.35,palm);
  if(k==='pine'||k==='acacia')p+=rep(13,i=>at(i*21,94+10*(i%4),.65+.25*(i%3),line('M0 0v-33','#63472e')+(k==='pine'?path('M0 -65l-16 34h8l-14 19h44l-15 -19h7Z','#1f5949'):oval(0,-40,12,22,green))));
  if(k==='mountain')p=sky+path('M0 99L73 73 104 40 137 26 153 44 172 69 240 99Z','#49766d')+box(0,94,240,36,'#b7c55c')+line('M16 107L137 27',ink,1)+box(57,79,10,8,tile);
  if(k==='sapa')p+=rep(6,i=>at(i*38,126-i%3*11,.92,house(60+i%2*20,i%2?snow:'#dfab79')))
 }
 if(k==='dunes')p=sky+path('M0 76Q45 28 138 79T240 67V130H0Z','#d9a455')+path('M0 66Q103 120 240 73V130H0Z','#f2cc86')+rep(3,i=>at(53+64*i,90,.8-i*.13,line('M0 0V-59M0 -59L-24 -48M0 -59L4 -85M0 -59L22 -44',snow,4)));
 if(k==='glass')p+=rep(12,i=>at(i%4*64-12,84+24*Math.floor(i/4),1,box(0,-13,65,20,'#dbe4df')+path('M0 -13l14 -13h35l16 13Z','#f8faf5','#889d9e')+line('M17 -14V5M45 -14V5','#9eafb3',1)));
 if(['pepper','dragon','coffee'].includes(k)){
  p+=box(0,87,240,43,'#b5663e');
  const plant=k==='pepper'?box(-3,-80,6,80,'#91612d')+rep(22,i=>oval(i%2?5:-5,-82+i*3.3,12,10,i%3?green:'#4d944e')):k==='dragon'?box(-4,-54,8,54,'#b6b7a7')+rep(9,i=>line(`M0 -51Q${(i-4)*8} -76 ${(i-4)*6} ${-17-i%3*7}`,i%2?'#267249':'#51994b',6))+oval(16,-34,4,6,'#e54061'):line('M0 0V-58','#693a28')+rep(26,i=>oval(i*7%43-21,-55+i%5*8,10,8,i%3?green:'#408748'))+rep(13,i=>oval(i*7%33-16,-45+i%4*4,2.6,2.6,'#f2643d'));
  p+=rep(5,i=>at(i*51+17,92,.6,plant))+rep(3,i=>at(37+i*81,126,1.12,plant))
 }
 if(k==='stilts')p+=rep(5,i=>box(41+i*36,67,5,52,'#62442c'))+box(35,39,158,44,'#966339')+path('M20 43L57 12H167L209 43Z',ink)+rep(4,i=>box(47+i*37,49,20,21,'#453023'))+line('M170 82L211 124','#c19772',7);
 if(k==='yellow')p=sky+rep(4,i=>at(65*i,120,1.65,house(44,'#f3ba46')))+rep(8,i=>oval(i*31+10,46+i%2*5,6,9,'#c63122'));
 if(k==='khmer')p+=box(52,66,137,49,'#efc15b')+rep(3,i=>at(120,78-i*21,1-i*.18,path('M-92 -23Q-86 -9 -62 -11L0 -40 62 -11Q86 -9 92 -23L80 1H-80Z','#ab4329','#fac949',3)))+rep(5,i=>box(58+30*i,79,6,35,'#ffde85'));
 return svg(p)
}
