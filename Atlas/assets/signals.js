'use strict';
// Hand-drawn practice diagrams. The shapes are schematic and numbers are fictional.
function signal(d){
 const key=d.art;
 const words={
  gampong:'KANTOR / GAMPONG',nagari:'KANTOR WALI / NAGARI',way:'Way Kanan / Way Jepara',ci:'Cikajang / Cileunyi',wono:'Wonosari / Sukorejo',huta:'Huta Bayu / Aek Kanopan',nanga:'Nanga Pinoh / Nanga Taman',tumbang:'Tumbang Samba / Tumbang Miri',wai:'Waikabubak / Wae Rebo',grid:'N 400 W / W 600 S',nc:'MAIN ST   → / 1200',parish:'PARISH / PUBLIC WORKS'};
 if(d.cat==='Province names')return `<div class="banner"><small>PEMILIHAN</small>${esc(key)}<em>SUARA KITA</em></div>`;
 if(words[key])return '<div class="roadsign">'+words[key].replace(' / ','<br>')+'</div>';
 const draw=s=>`<svg class="symbol" viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
 const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
 const path=(p,c='white',w=2,f='none')=>`<path d="${p}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
 const label=(s,y,size=32,c='#121923',x=120)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="${size}" fill="${c}">${s}</text>`;
 const circle=(x,y,r,f,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${stroke}" stroke-width="${w}"/>`;
 const line=(p,c,w)=>path(p,c,w);
 const dark='#151e26',gold='#ffd34d',post=box(115,43,10,87,'#98a7ab');
 const grid=fn=>[0,1,2].map(fn).join('');
 const stop=post+path('M104 5H136L158 27V57L136 79H104L82 57V27Z','white',3,'#b82c2d')+label('STOP',50,23,'white');
 if(key.startsWith('outline')){
  let d=MAPS.US.r[key.slice(7)].d,pts=d.match(/[\d.]+,[\d.]+/g).map(s=>s.split(',').map(Number)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  const rect=box(55,4,130,122,dark,7);
  let tx={outline01:115,outline12:141,outline13:116,outline39:120,outline40:140}[key];
  return draw(rect+`<svg x="64" y="11" width="112" height="108" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><path d="${d}" fill="white"/></svg>`+label('8',key==='outline12'?68:78,key==='outline12'?23:33,dark,tx));
 }
 if(['rail1','rail2','green'].includes(key)){
  let c=key==='green'?'#319269':'#2285c9',s=key==='green'?'white':gold;
  return draw(box(4,107,232,7,'#899a98')+grid(i=>box(40+i*59,42,9,65,'#cdd5d7'))+box(10,42,220,10,key==='rail2'?'#dc4739':c,2)+box(10,67,220,8,key==='rail2'?'#dc4739':c)+box(10,29,42,78,c,3)+box(14,36,34,64,s)+box(20,42,22,52,c)+box(199,48,17,59,key==='rail2'?dark:c)+box(199,48,17,21,key==='rail2'?'white':s));
 }
 if(['trident','long'].includes(key)){
  return draw(line('M120 10V130','#9caaac',8)+line('M40 41H200','#aebcc1',6)+line(key==='trident'?'M63 41V14 M177 41V14':'M43 41L120 111L197 41 M43 41V15 M197 41V15','#b1bec1',4)+[key==='long'?43:63,120,key==='long'?197:177].map(x=>box(x-6,8,12,12,dark,2)+box(x-8,11,16,2,'#7f969e')).join(''))
 }
 if(['wide','black'].includes(key)){
  return draw(box(0,0,240,130,'#636e56',7)+path('M85 0H155L235 130H5Z','#6b747b',1,'#6b747b')+line('M91 0L15 130M149 0L225 130','white',4)+(key==='black'?path('M117 0H123L132 130H108Z',dark,2,dark):'')+line(key==='wide'?'M114 0L94 130M126 0L146 130':'M118 0L111 130M122 0L129 130',gold,4))
 }
 if(key==='wire')return draw(line('M5 8Q105 49 235 8 M5 22Q130 65 235 22',dark,3)+grid(i=>box(41+i*65,32,24,62,gold,3)+grid(j=>circle(53+i*65,44+j*19,7,j===0?'#e14c43':dark))));
 if(key==='wall')return draw(box(0,94,240,36,'#607c43')+grid(i=>box(31+i*87,0,7,98,'#735445'))+grid(i=>Array.from({length:9},(_,j)=>box(j*30-i%2*14,55+17*i,29,16,['#a3aaa6','#bbbcb1','#858e8e'][(i+j)%3],5)).join('')));
 if(key==='vents')return draw(box(55,66,130,45,'#d7bc83')+line('M58 111V129M120 111V129M182 111V129','#bd9763',6)+path('M36 76L120 9L204 76Z','#d2764e',6,'#d9b182')+grid(i=>box(105-i*9,35+i*11,30+i*18,5,'#473933',2))+box(105,82,29,29,'#684537'));
 if(key==='pole')return draw(box(100,-2,40,132,'#92694a')+box(104,0,4,130,'#ab8561')+grid(i=>box(99,47+17*i,42,8,gold)));
 if(key==='stop'||key==='vertical'||key==='red')return draw(stop+(key==='stop'?box(90,91,60,12,'white')+box(100,91,40,12,dark):key==='vertical'?box(114,83,12,47,'white'):box(113,89,14,18,'#dd3930')));
 if(key==='blue')return draw(post+box(86,5,68,99,'#18714e',3)+label('108',34,22,'white')+label('034',63,22,'white')+label('021',92,22,'white'));
 if(key==='bollard')return draw(box(103,12,34,114,dark,5)+box(103,12,34,39,gold,5)+box(103,49,34,40,'white'));
 if(['diamond','round','nv'].includes(key))return draw(box(114,12,12,118,dark)+(key==='round'?circle(120,28,15,'white'):key==='diamond'?path('M120 6L141 29L120 52L99 29Z','white',1,'white'):box(102,5,36,62,dark,3)+box(108,12,24,46,'white')));
 if(key==='profile')return draw(box(61,3,119,124,dark,5)+path('M81 113L93 92L89 83L81 71L77 54L80 38L87 24Q105 3 138 14L153 23L155 35L151 40L160 53L155 56L156 64L154 68L155 74L150 78L140 78L138 89L152 105L154 115Z','white',1,'white')+label('20',67,34));
 if(key==='flag')return draw(box(57,4,126,122,dark,4)+path('M64 13H176L120 118Z','white',2,'white')+label('18',59,34));
 if(key==='mich')return draw(box(60,5,120,120,dark,4)+path('M120 9L176 65L120 121L64 65Z','white',1,'white')+label('M',52,21)+label('22',84,36));
 if(key==='zion')return draw(box(59,5,122,120,'white',4)+circle(120,65,32,'white','#bc2039',5)+[0,90,180,270].map(a=>`<g transform="rotate(${a} 120 65)">${[-9,-3,3,9].map(x=>box(118+x,12,4,23,'#bc2039')).join('')}</g>`).join('')+label('16',76,30));
 const panel=post+box(77,5,86,101,'white',5)+box(80,8,80,95,dark,4)+box(82,10,76,91,'white',3);
 if(key==='speed')return draw(panel+label('SPEED',39,19)+label('55',86,46));
 if(key==='letter'||key==='county')return draw(panel+(key==='county'?label('COUNTY',31,15)+line('M83 38H157',dark,2)+label('K',88,51):label('BB',70,42)));
 if(key==='fraction'||key==='va')return draw(panel+circle(120,55,35,'white',dark,3)+(key==='va'?label('621',65,27):label('12',51,24)+line('M98 55H142',dark,2)+label('3',78,22)));
 if(key==='atv')return draw(post+box(73,4,94,103,'#237650',7)+label('ATV',38,30,'white')+label('ROUTE',67,21,'white')+label('→',99,32,'white'));
 throw Error('Unknown signal '+key)
}
