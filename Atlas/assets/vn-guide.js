'use strict';
quick.VN=[
 ['Read the end of an address','Start at ĐC or Địa chỉ. Scan the last words for a province. Older signs can name one of the 63 pre-merger areas.'],
 ['Trace the steel under the arm','A short flat base favours north or centre. A clean V below the arm favours south. An A above it suggests the centre.'],
 ['Compare the two deltas','Palms, low homes and tiny bridges suggest the Mekong. Tall ornate houses and field graves lean towards the Red River.'],
 ['Separate plateau from coast','Red ground and pepper columns suggest the inland plateau. Sand, dry scrub and dragon fruit suggest the Phan Thiết coast.']
];
polePairs.VN=[
 ['tall','half','Which hole pattern is the better northern lead?','Trace the row almost to the top. Holes confined to the lower half can occur nationwide.'],
 ['twins','holes','Which repeated pattern favours northern Vietnam?','Two perforated shafts with large openings high up are a better northern clue than tiny pinholes on a round pole.'],
 ['above','triangle','Which top points to central Vietnam?','The A stands above the crossarm. A point below the bar favours the south.'],
 ['triangle','trap','Which brace is a southern lead?','Both diagonals meet at one point. A horizontal link at the bottom changes the shape to a trapezoid.'],
 ['one','elbow','Which offset arm favours the far south?','Follow the diagonal all the way to the shaft. The short horizontal elbow on the other drawing makes a half trapezoid.'],
 ['triple','one','Which stacked arrangement suggests the far north?','Look for three half trapezoids, each with a small flat foot.'],
 ['spool','mini','Which mounting suggests the far south?','Direct attachment to the shaft is the key detail. A tiny metal shelf carrying the spool is different.'],
 ['silver','black','Which shaft marking supports a southern guess?','A wide silver sleeve leans south. The simple black equipment label is a northern tendency.'],
 ['vent','black','Which detail is useful around Nha Trang?','Look at the slits on the side of the meter cabinet and the hinged windows on its front.'],
 ['smooth','holes','Which round shaft favours the north in sharp imagery?','Check the upper portion. Few pinholes together with a dark label support the north. Many tiny holes are more typical farther south.']
];
const vnTopics=['Poles','Landscapes','Crops','Buildings','Language','Highways'];
const vnPool=t=>vnCards.filter(c=>c.cat===t||c.vnKind===t);
let vnPage='Guide',vnFrom='home',vnQuery='';
function vnEntry(){return bar('map','Vietnam field guide','Regional clues · Old names · 34 areas','vnOpen()')}
function vnOpen(page='Guide'){vnFrom=view==='finish'?'home':view;vnPage=page;vnQuery='';go('vnGuide')}
function vnTab(page){vnPage=page;go('vnGuide')}
function vnSet(t,all=false){
 const a=vnPool(t);launch(all?shuffle(a):a,'Vietnam · '+(vnLabels[t]||t),false,all)
}
function vnPair(){startPairs(polePairs.VN,'VN')}
function vnGuide(){
 const intro=headerBar('Vietnam')+tabs({Guide:'Field guide',Drills:'Practice',Index:'Lookup'},vnPage,'vnTab');
 if(vnPage==='Index'){
  app.innerHTML=intro+'<p class="txt">Look up today’s map area from a town, an older province, a fixed line or the first two digits of a registration. Accents are optional.</p><input id="vnInput" class="search" placeholder="Try Dak Nong, 0252 or 86" oninput="vnFind(this.value)"><div id="vnResults"></div>';
  $('#vnInput').value=vnQuery;vnFind(vnQuery);return
 }
 if(vnPage==='Drills'){
  app.innerHTML=intro+streetEntry('VN')+bar('focus','Spot the difference','10 side-by-side pole comparisons','vnPair()')+
   heading('Name → blank map')+'<p class="txt">Find the modern outline without labels. A full round covers every name once. Quick rounds use your session size.</p>'+
   ['now','old'].map(t=>`<div class="panel vnRound"><b>${vnLabels[t]}</b><small>${vnPool(t).filter(seen).length} / ${vnPool(t).length} seen</small><div class="duo">${btn('Quick round',"vnSet('"+t+"')",'secondary')}${btn('All '+vnPool(t).length,"vnSet('"+t+"',true)")}</div></div>`).join('')+
   heading('Guess from a clue')+modeTabs()+[...vnTopics,'town','phone','plate'].map(t=>bar('pin',vnLabels[t]||t,vnPool(t).length+' clues · '+vnPool(t).filter(seen).length+' seen',"vnSet('"+t+"')")).join('');return
 }
 const notes=[
  ['Recognise Vietnam','Look for Vietnamese on shop awnings. Đ has a stroke, ơ and ư have small hooks, and vowels can carry two marks. Traffic keeps right. A red cap on a white concrete post, striped sign supports and yellow triangular warnings are useful together. Neighbouring countries share individual details.'],
  ['Read the address backwards','Example: ĐC. P. Cẩm Phô, TP. Hội An, Quảng Nam. The right end gives the old province. Hội An is the town to search for within modern Đà Nẵng. P. or phường means ward, X. or xã means commune, Q. or quận means urban district and H. or huyện means rural district. TP. stands for thành phố, a city. Tỉnh means province. Look for local schools, clinics, markets and repair shops.'],
  ['Spot a pre-merger sign','The July 2025 map has 34 provinces and municipalities. Many older signs still show 63 former areas or district names. Huế also appears as Thừa Thiên Huế. A modern name may cover very different terrain. Phan Thiết on the coast and Đà Lạt in the highlands both score as Lâm Đồng. Lookup shows the old names within each area.'],
  ['Decode road markers','Quốc lộ (QL) is a national road. ĐT on a route marker means a provincial road, while ĐT next to a shop number usually means telephone. Read both faces of a distance stone when possible. A destination 80 km away can easily be across a provincial border. QL1 covers much of the country, so use the named towns.'],
  ['Landline or mobile?','Look for 02 at the start of a domestic landline. Hà Nội uses 024 and the former Hồ Chí Minh City uses 028. Other domestic prefixes here have four digits. Replace +84 with 0 before comparing. Ignore 03, 05, 07, 08 and 09 mobile numbers for location. Historical landlines are useful in older imagery even where dialling plans change.'],
  ['Use parked vehicles carefully','Read the leading two digits, sometimes repeated in paint on a truck. A 43 or 92 points to the modern Đà Nẵng registration area. A moving lorry may be several provinces away. Compare a group of parked bikes or local taxis with an address. The national 80 series gives no province.']
 ];
 app.innerHTML=intro+`<section class="vnHero">${vnDraw({vnKind:'visual',art:'sea'})}<div><span class="eyebrow">North to south</span><h2>Read the road</h2><p>Start with a local address. Use poles and terrain when the text runs out.</p></div></section><div class="duo">${btn('Start practice',"vnTab('Drills')")}${btn('Find a name',"vnTab('Index')",'secondary')}</div>`+
  heading('First checks')+notes.map(([t,b],i)=>`<details class="vnNote" ${i===0?'open':''}><summary>${t}</summary>${i===0?vnMarkers():''}<p>${b}</p></details>`).join('')+
  heading('Compare the regions')+`<p class="txt">These are tendencies. A broad clue can have several practice targets. Confirm with an independent sign before narrowing to a province.</p>`+
  vnTopics.map(t=>`<details class="vnNote" data-topic="${t}"><summary>${t} · ${vnPool(t).length}</summary>${t==='Poles'?bar('focus','Spot the difference','10 pairs','vnPair()'):''}${btn('Practise '+t.toLowerCase(),"vnSet('"+t+"')",'secondary')}${vnPool(t).map(d=>btn(`<span class="tile">${d.pic?img(d.pic,'thumb'):diagram(d)}</span><span class="grow"><b>${d.place}</b><small>${d.why}</small></span>${icon('chev')}`,"vnExplain('"+d.id+"')",'listbtn vnRow')).join('')}</details>`).join('')+
  bar('layers','Vietnam deck','All clues, bookmarks and reviews',"countryOpen('VN')")+
  '<div class="attributes">Illustrations are schematic. The two plant photos are species references. The practice map simplifies coastlines and omits remote island groups.</div>'
}
function vnMarkers(){
 return '<svg viewBox="0 0 300 83" width="100%" aria-label="White marker with red cap, red and white post, warning sign and national road stone"><rect width="300" height="83" rx="11" fill="#bde0ec"/><path fill="#678862" d="M0 51L65 35L143 51L242 29L300 37V83H0Z"/><path fill="#fff" d="M32 78V31H53V78M140 78V19H149V78M222 78V33H268V78"/><path fill="#d44036" d="M32 44V28H53V44M140 70v-9h9v9M140 52v-9h9v9M222 44V26Q245 12 268 26V44Z"/><path fill="#ffc643" stroke="#c33" stroke-width="4" stroke-linejoin="round" d="M145 5L123 40H167Z"/><path stroke="#142532" stroke-width="4" d="M145 17V29M145 31V35"/><text x="245" y="36" text-anchor="middle" font-size="12" fill="white">QL.1</text><text x="245" y="59" text-anchor="middle" font-size="10" fill="#181d22">KM 215</text></svg>'
}
function vnExplain(id){vnExpanded=[...document.querySelectorAll('.vnNote')].map(d=>d.open);openDetail(id)}
let vnExpanded=[];
function vnFold(t){return fold(t).replaceAll('đ','d').replace(/[^a-z0-9]/g,'')}
function vnFind(q){
 vnQuery=q;let term=vnFold(q.replace(/^\+84/,'0'));
 const a=vnRows.filter(v=>[v.n,...(v.id==='46'?['Thừa Thiên Huế']:[]),...v.names.flatMap(x=>[x.name,x.town,x.line,...x.plates])].some(t=>/^\d+$/.test(term)?(t===term||term.startsWith('0')&&(t.startsWith(term)||term.startsWith(t))||t==='0'+term):vnFold(t).includes(term)));
 $('#vnResults').innerHTML=a.map(v=>btn(`<span class="grow"><b>${v.n}</b><small>${v.names.map(x=>x.name+' · '+x.line).join(' / ')}</small></span>${icon('chev')}`,"vnProfile('"+v.id+"')",'listbtn')).join('')||'<p class="txt">Try part of a province name, a landline prefix with 0, or two registration digits.</p>'
}
function vnProfile(k){
 const v=vnRegions[k];modal(v.n,`<p class="txt">${v.tip}</p>${mapMarkup('VN')}<h3>Names on older signs</h3>${v.names.map(x=>'<p><b>'+x.name+'</b> · '+x.town+'<br><small>Local prefix '+x.line+'</small></p>').join('')}<p>Registration group · ${v.names.flatMap(x=>x.plates).join(', ')}</p>${btn('Back to lookup','closeSheet()','secondary')}`);openMap('VN',{targets:[k]})
}
