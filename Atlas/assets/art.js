'use strict';
// Simplified recognition diagrams. Sizes, typography and example numbers are illustrative.
function diagram(d){
 if(d.c==='VN')return vnDraw(d);
 if(d.reading)return '<div class="rusign" lang="ru">'+esc(d.art)+'</div>';
 if(d.infra)return infraGraphic(d);
 if(d.pattern&&!d.id.startsWith('US-V'))return signal(d);
 if(d.cat==='District signs')return '<div class="district">PEMERINTAH<br>'+esc(d.art)+'</div>';
 let t=d.art, shape='',color='#182128';
 if(d.c==='PH'&&t!=='DPWH'){
   let styles={redblue:'linear-gradient(#d73235 50%,#174594 50%)',edges:'linear-gradient(90deg,#ffc936 14%,#f0f2f2 14% 86%,#ffc936 86%)',stripe:'repeating-linear-gradient(120deg,#171e21 0 13px,#ffca24 13px 26px)',short:'#fff'};
   return '<div class="blocks '+t+'">'+('<i style="background:'+styles[t]+'"></i>').repeat(3)+'</div>'
 }
 if(t==='sun')shape=Array.from({length:18},(_,i)=>'<ellipse cx="80" cy="26" rx="7.9" ry="17" transform="rotate('+i*20+' 80 65)"/>').join('')+'<circle cx="80" cy="65" r="40"/>';
 if(t==='hive')shape='<path d="M29 107 Q20 99 32 94 Q24 85 35 79 Q29 70 41 65 Q37 55 48 50 Q45 41 56 37 Q53 26 68 24 Q69 14 80 14 T92 24 Q107 26 104 37 Q115 41 112 50 Q123 55 119 65 Q131 70 125 79 Q136 85 128 94 Q140 99 131 107 Z"/><path fill="none" stroke="#141a20" stroke-width="3" d="M56 37H104M32 94H128M48 50H112"/>';
 if(t==='key')shape='<path d="M16 32H52L47 14H113L108 32H144L120 109H40Z"/>';
 if(t==='spade'){color='white';shape='<path fill="#006945" stroke="white" stroke-width="4" d="M10 46 Q80 -8 150 46 L122 105 Q80 125 38 105Z"/>'}
 if(shape)return '<svg class="shield" viewBox="0 0 160 128" fill="white">'+shape+'<text x="80" y="84" font-family="sans-serif" font-size="40" font-weight="bold" text-anchor="middle" fill="'+color+'">12</text></svg>';
 return '<div class="wordmark '+d.c+'">'+esc(t).replace(' / ','<br>')+'</div>'
}
