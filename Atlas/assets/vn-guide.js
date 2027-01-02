'use strict';
let vnQuery='';
const vnPool=t=>CARDS.filter(c=>c.c==='VN'&&c.vnKind===t);
function vnGuide(){
 app.innerHTML=headerBar('Vietnam lookup')+'<input id="vnInput" class="search" placeholder="Place, phone or plate code" oninput="vnFind(this.value)"><div id="vnResults"></div>';
 $('#vnInput').value=vnQuery;vnFind(vnQuery)
}
function vnFold(t){return fold(t).replaceAll('đ','d').replace(/[^a-z0-9]/g,'')}
function vnFind(q){
 vnQuery=q;let term=vnFold(q.replace(/^\+84/,'0'));
 const a=vnRows.filter(v=>[v.n,...(v.id==='46'?['Thừa Thiên Huế']:[]),...v.names.flatMap(x=>[x.name,x.town,x.line,...x.plates])].some(t=>/^\d+$/.test(term)?(t===term||term.startsWith('0')&&(t.startsWith(term)||term.startsWith(t))||t==='0'+term):vnFold(t).includes(term)));
 $('#vnResults').innerHTML=a.map(v=>btn(`<span class="grow"><b>${v.n}</b><small>${v.names.map(x=>x.name+' · '+x.line).join(' / ')}</small></span>${icon('chev')}`,"vnProfile('"+v.id+"')",'listbtn')).join('')||'<p class="txt">Try part of a province name, a landline prefix with 0, or two registration digits.</p>'
}
function vnProfile(k){
 const v=vnRegions[k];modal(v.n,`<p class="txt">${v.tip}</p>${mapMarkup('VN')}<h3>Names on older signs</h3>${v.names.map(x=>'<p><b>'+x.name+'</b> · '+x.town+'<br><small>Local prefix '+x.line+'</small></p>').join('')}<p>Registration group · ${v.names.flatMap(x=>x.plates).join(', ')}</p>${btn('Back to lookup','closeSheet()','secondary')}`);openMap('VN',{targets:[k]})
}
