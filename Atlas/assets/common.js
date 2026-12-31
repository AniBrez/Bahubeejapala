'use strict';
let focusCountry='US', focusFrom='home';
const quick={
 US:[
 ['Road signs','Read the outline before the number. Look for an M diamond, a keystone or a green spade. Check whether lettered roads say COUNTY.'],
 ['Posts and poles','Scan a few poles in a row. Watch for low yellow bands, reflectors on stop sign posts and repeated shapes on roadside posts.'],
 ['Vegetation and relief','Separate open grass, row crops, wet conifers and broadleaf woods. Mountain shape and moisture help you narrow the belt.'],
 ['Settlement','Look for numbered street grids, low stone walls, porch styles and the words on local government signs.']
 ],
 ID:[
 ['Shopfronts and posters','Look for Kab. before a regency, or Jabar, Jatim, Sulsel and similar province abbreviations. Multiple addresses beat a passing vehicle.'],
 ['Bridge details','Compare the solid end block, rail colour and roadside posts. Look for a crown, diagonal bands or two red stripes.'],['Roofs and street edges','Compare curved red tiles with corrugated sheets. Scan several roof ends for upturned tips, slotted gables, shrines and offerings.'],
 ['Crops and moisture','Distinguish rows of oil palms from tall coconut trees, clipped tea from flooded rice, and dry eastern hills from wet plantation belts.'],
 ['Village names and poles','Look for repeated Ci, Wono, Huta or Way names. Check the upper crossarms on several plain distribution poles.']
 ],
 TR:[['Terrain and crops','Compare the wet tea and hazelnut slopes of the Black Sea with dry interior fields and Mediterranean greenhouse clusters.'],['Street and utility signs','Read the municipal abbreviation on a bus, water cover or works sign. Look for the same text more than once.']],
 PH:[['Poles and meters','Check the shaft for grooves or an open lattice. Look for yellow panels behind electricity meters.'],['Plantations','Compare low pineapple rosettes, broad banana leaves and upright cane. Look for a whole field.'],['Road edges','Watch for repeated concrete block colors, then check elevation and vegetation.'],['Transport and relief','Read route lettering on jeepneys and compare densely built mountain slopes with lower agricultural valleys.']],
 RU:[['Housing and terrain','Inspect window surrounds, building foundations and how much tree cover the hills support.'],['Local language','A second script or distinctive letters beside Russian can narrow the republic. Calibrate it with the landscape.']],
 FR:[['Street plates and language','Check for a second local name on town signs, street plate colors and district numbering.'],['Walls and roofs','Compare red brick, light stone and timber framing across several buildings. Look at the slope of their roofs as well.']]
};
const commonCards=cc=>deck(cc).filter(c=>c.common).sort((a,b)=>Number(!!b.pattern)-Number(!!a.pattern));
function showCommon(cc){
 if(view!=='common')focusFrom=view;
 focusCountry=cc;go('common')
}
function common(){
 const cc=focusCountry,a=commonCards(cc);
 app.innerHTML=headerBar('Common clues')+`<div class="pills">${codes.map(k=>btn(flags[k]+' '+k,`showCommon('${k}')`,'pill '+(cc===k?'active':''))).join('')}</div>
 <div class="focusbox"><span class="eyebrow">${NAMES[cc]} · First checks</span><h2>What to scan first</h2>
 ${quick[cc].map(([t,s],i)=>`<div class="tip"><strong>0${i+1}</strong><div><b>${t}</b><p>${s}</p></div></div>`).join('')}
 <small>Ordered by usefulness in typical scenes. Actual frequency varies by map and location.</small></div>
 ${modeTabs()}${btn('Practice common clues '+icon('arrow'),"launch(commonCards(focusCountry),'Common clues')")}
 ${heading('Examples','<small>'+a.length+' clues</small>')}
 <p class="muted mini">Open an example to see where it helps. Green areas are practice targets. Other areas may share the same feature.</p>
 ${a.map(c=>`<button class="listbtn signalrow" onclick="openDetail('${c.id}')"><span class="tile">${c.pic?img(c.pic,'thumb'):diagram(c)}</span><span class="grow"><b>${esc(c.pattern&&!c.id.startsWith('US-V')?c.place:c.q)}</b><small>${esc(place(c))}</small></span>${icon('chev')}</button>`).join('')}`;
 const pill=$('.pills .active');if(pill)pill.parentElement.scrollLeft=Math.max(0,pill.offsetLeft-95)
}
function migrate(){
 if(D.release===3)return;
 D.saved=D.saved.filter(id=>byID[id]);
 const s=D.session;
 if(s){
  const done=s.results.filter(x=>byID[x.id]),pending=s.ids.slice(s.i+Number(!!s.graded)).filter(id=>byID[id]);
  const retain=!!byID[s.ids[s.i]];
  if(!retain&&!pending.length)D.session=null;
  else{
   if(s.ids.length!==done.length+pending.length)s.day=null;
   s.ids=done.map(x=>x.id).concat(pending);s.results=done;
   s.graded=retain&&s.graded;s.i=done.length-Number(s.graded);
   if(!retain){s.pick=null;s.hinted=false;s.reveal=false}
   if(!retain||s.options.some(id=>!byID[id]))s.options=null;
  }
 }
 D.release=3;save()
}
function candidateNames(c,k){
 const city=anchorNames[c.c]?.[k];
 return esc(city||c.place)
}
function targetLabel(c){
 if(c.r.length===1)return '';
 return `<small class="range">${c.r.length} accepted areas · pick one</small>`
}
