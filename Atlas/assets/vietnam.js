'use strict';
NAMES.VN='Vietnam';
LINKS.VN=[['68b7ff05f53f81ad9c215845','Vietnam · regional clues by trausi']];
const vnR=MAPS.VN.r;
// Modern map ID | locating cue | name used on signs, town, fixed line, historic plate prefixes.
const vnRows=`12|Find the far northwest corner along China, north of Điện Biên.|Lai Châu,Lai Châu,213,25
11|Follow the western border with Laos, below Lai Châu and west of Sơn La.|Điện Biên,Điện Biên Phủ,215,27
14|Look along the long upland strip facing Laos between Điện Biên and the approaches to Hà Nội.|Sơn La,Mộc Châu,212,26
15|Northwest of Hà Nội, follow the Red River upstream to the Chinese border.|Lào Cai,Sa Pa,214,24|Yên Bái,Nghĩa Lộ,216,21
08|The northernmost tip and its valley to the south, between Lào Cai and Cao Bằng.|Tuyên Quang,Tuyên Quang,207,22|Hà Giang,Đồng Văn,219,23
04|Find the northeast border arc directly east of the northern tip, above Lạng Sơn.|Cao Bằng,Trùng Khánh,206,11
19|The inland strip immediately above Hà Nội, reaching north towards Cao Bằng.|Thái Nguyên,Thái Nguyên,208,20|Bắc Kạn,Ba Bể,209,97
20|This border province sits above Bắc Ninh and west of the Quảng Ninh coast.|Lạng Sơn,Đồng Đăng,205,12
22|Trace the northeastern coast from Hạ Long to the Chinese border at Móng Cái.|Quảng Ninh,Hạ Long,203,14
25|A crescent wrapping around the west side of Hà Nội, from Việt Trì south into the hills.|Phú Thọ,Việt Trì,210,19|Vĩnh Phúc,Vĩnh Yên,211,88|Hòa Bình,Mai Châu,218,28
01|The inland capital in the Red River Delta. Look east of Phú Thọ and south of Thái Nguyên.|Hà Nội,Sơn Tây,24,29 30 31 32 33 40
24|Immediately northeast of Hà Nội, below Lạng Sơn. It stops short of the coast.|Bắc Ninh,Từ Sơn,222,99|Bắc Giang,Bắc Giang,204,98
31|The northern port and the corridor running west towards Hà Nội. Cát Bà lies offshore.|Hải Phòng,Cát Bà,225,15 16|Hải Dương,Chí Linh,220,34
33|Follow the plain southeast of Hà Nội towards the coast below Hải Phòng.|Hưng Yên,Hưng Yên,221,89|Thái Bình,Thái Bình,227,17
37|The southern edge of the Red River Delta, just above Thanh Hóa.|Ninh Bình,Tam Cốc,229,35|Hà Nam,Phủ Lý,226,90|Nam Định,Nam Định,228,18
38|The broad first province below the northern delta. Find the coast above Nghệ An.|Thanh Hóa,Sầm Sơn,237,36
40|The wide bulge that reaches far west into Laos, with Vinh near its southeast corner.|Nghệ An,Vinh,238,37
42|Follow the coast south of Vinh into the narrow waist, above the old Quảng Bình area.|Hà Tĩnh,Hà Tĩnh,239,38
44|The narrow central waist north of Huế. Đồng Hới is in the northern half and Đông Hà in the southern half.|Quảng Trị,Đông Hà,233,74|Quảng Bình,Đồng Hới,232,73
46|Between Quảng Trị and the Hải Vân Pass. Older signs also say Thừa Thiên Huế.|Huế,Huế,234,75
48|South of the Hải Vân Pass. Today the city area stretches past Hội An to Tam Kỳ and west towards Laos.|Đà Nẵng,Đà Nẵng,236,43|Quảng Nam,Hội An,235,92
51|The coastal strip below Đà Nẵng extends far west into the northern Central Highlands.|Quảng Ngãi,Quảng Ngãi,255,76|Kon Tum,Kon Tum,260,82
52|Go east from Pleiku to the coast at Quy Nhơn. Both now share one map area.|Gia Lai,Pleiku,269,81|Bình Định,Quy Nhơn,256,77
66|The east–west band below Gia Lai, connecting the coffee plateau to Tuy Hòa.|Đắk Lắk,Buôn Ma Thuột,262,47|Phú Yên,Tuy Hòa,257,78
56|The coastal arc around Nha Trang, between Tuy Hòa and the coast east of Phan Thiết.|Khánh Hòa,Nha Trang,258,79|Ninh Thuận,Phan Rang,259,85
68|South of Đắk Lắk. The area includes cool Đà Lạt and the dry coast around Mũi Né.|Lâm Đồng,Đà Lạt,263,49|Đắk Nông,Gia Nghĩa,261,48|Bình Thuận,Phan Thiết,252,86
75|The inland belt immediately northeast of Hồ Chí Minh City up to the Cambodian border.|Đồng Nai,Biên Hòa,251,39 60|Bình Phước,Đồng Xoài,271,93
80|The Cambodian frontier west of Hồ Chí Minh City and the plain extending south towards the delta.|Tây Ninh,Tây Ninh,276,70|Long An,Tân An,272,62
79|Start at Sài Gòn. The modern city area extends north to Thủ Dầu Một and southeast to Vũng Tàu.|Hồ Chí Minh,Sài Gòn,28,41 50 51 52 53 54 55 56 57 58 59|Bình Dương,Thủ Dầu Một,274,61|Bà Rịa – Vũng Tàu,Vũng Tàu,254,72
82|Trace the upper delta from the Cambodian border through Cao Lãnh and Mỹ Tho to the sea.|Đồng Tháp,Cao Lãnh,277,66|Tiền Giang,Mỹ Tho,273,63
86|The islands and river mouths southeast of Mỹ Tho, across the river from Cần Thơ.|Vĩnh Long,Vĩnh Long,270,64|Bến Tre,Bến Tre,275,71|Trà Vinh,Trà Vinh,294,84
91|The western delta reaches the Gulf of Thailand and the offshore island of Phú Quốc.|An Giang,Châu Đốc,296,67|Kiên Giang,Rạch Giá,297,68
92|From the main city on the Hậu River go southeast towards the Sóc Trăng coast.|Cần Thơ,Cần Thơ,292,65|Hậu Giang,Vị Thanh,293,95|Sóc Trăng,Sóc Trăng,299,83
96|The southern tip of Vietnam and the low coast running east to Bạc Liêu.|Cà Mau,Cà Mau,290,69|Bạc Liêu,Bạc Liêu,291,94`.split('\n').map(row=>{
 const [id,tip,...parts]=row.split('|'),n=vnR[id].n;
 const names=parts.map(t=>{const [name,town,line,plates]=t.split(',');return {name,town,line:'0'+line,plates:plates.split(' ')}});
 return {id,tip,n,names}
});
const vnRegions=Object.fromEntries(vnRows.map(v=>[v.id,v]));
const vnLabels={now:'Current names',old:'Older names',phone:'Landlines',plate:'Registration',town:'Town signs'};
const vnCards=[];
for(const v of vnRows){
 for(const [i,item] of v.names.entries()){
  const {name,town,line,plates}=item;
  const note=(i?name+' is now part of '+v.n+'. ':'')+v.tip+' Look for '+town+' or a local '+line+' number.';
  function add(kind,art,q,why,suffix=''){
   vnCards.push({id:'VN-'+kind+'-'+v.id+'-'+i+suffix,c:'VN',r:[v.id],vnKind:kind,cat:vnLabels[kind],place:kind==='town'?town:kind==='phone'?line+' · '+name:kind==='plate'?art+' · '+v.n:name,art,sign:['phone','plate'].includes(kind)?art:undefined,extra:true,q,why,blind:kind==='now'||kind==='old'})
  }
  if(!i)add('now',v.n,'Tap this province or municipality.',v.tip+' Nearby names to remember include '+v.names.map(x=>x.town).join(', ')+'.');
  else add('old',name,'An older address ends here. Tap its current area.',note);
  if(name!==town&&v.n!==town)add('town',town,'Which current area contains this place?',note);
  add('phone',line+'  ••• ••••','This fixed-line prefix repeats on local shops. Where would you look?',line+' is associated with '+name+'. '+note+' Treat this as a sign-reading clue. Old codes can survive a merger.');
  for(const num of plates)add('plate',num+'C – •••.••','Which area issues this registration prefix?',num+' belongs to the '+v.n+' registration group. '+v.tip+' A moving vehicle can be far from home. Check several parked vehicles.', '-'+num)
 }
}
vnCards.push({id:'VN-old-hue',c:'VN',r:['46'],vnKind:'old',cat:vnLabels.old,place:'Thừa Thiên Huế',art:'Thừa Thiên Huế',extra:true,q:'Where does this former province name belong?',why:'Huế became a centrally governed city in January 2025. '+vnRegions['46'].tip,blind:true});
const vnNorth='01 04 08 11 12 14 15 19 20 22 24 25 31 33 37',vnCentral='38 40 42 44 46 48 51 52 66 56 68',vnSouth='75 79 80 82 86 91 92 96';
const vnDelta='82 86 91 92 96 80',vnRed='01 24 31 33 37 25',vnHill='11 12 14 15 08';
function vnLesson(cat,rows){
 for(const [art,ids,place,q,why,importance,pic] of rows){
  const card={id:'VN-road-'+art,c:'VN',r:ids.split(' '),cat,place,q,why,common:!!importance,pattern:true,vnKind:'visual'};
  if(pic){card.pic=pic;card.specimen=true;SOURCES[card.id]=SOURCES[pic]||plants[pic]}
  else card.art=art;
  vnCards.push(card)
 }
}
vnLesson('Poles',[
 ['tall',vnNorth,'Holes high up the shaft','Large rectangular openings continue past the midpoint, almost to the wires.','Start in northern Vietnam. Trace the last large opening relative to the full height of the shaft. The common version that stops halfway gives very little regional information.',1],
 ['twins',vnNorth,'Paired perforated shafts','Two perforated concrete shafts stand tightly together. Both have long rows of large openings.','Favour the north when the holes climb well past halfway. Two ordinary poles carrying a transformer are a weak clue. Check a nearby straight run.'],
 ['smooth',vnNorth,'Plain round concrete','Several round shafts look smooth even close to the crossarm. Black labels recur at eye level.','Lean north. Check the sunlit edge of the next shaft before assuming small pinholes are absent. A blurry or overexposed pole can look perfectly smooth.',1],
 ['black',vnNorth,'Black equipment labels','Simple black labels repeat on concrete poles beside houses with narrow rooftop spires.','Both details lean northern. Distinguish a small printed equipment label from a painted band. A readable local address is stronger.'],
 ['trap',vnNorth+' '+vnCentral,'Flat-bottomed brace','Two diagonals under the crossarm join a short horizontal bar.','Trace the bottom edge. A flat base makes an inverted trapezoid, a useful north or central lead. One half of the shape can survive on an asymmetric arm. A point at the bottom changes the guess.',1],
 ['triple',vnNorth,'Three half trapezoids','Three crossarms stack vertically. Each diagonal turns into a short horizontal foot before it reaches the pole.','Prioritise the north, especially the far north. Count the repeated elbows in the braces. Three unbraced bars or a transformer platform carry less information.',1],
 ['bamboo',vnHill,'Slender village supports','Very thin segmented bamboo carries a local line beside timber stilt houses in a steep valley.','Try the northwest mountain belt first. Bamboo supports are informal. Look for repeated raised wooden floors and a steep cultivated valley to strengthen the guess.'],
 ['above',vnCentral,'A above the bar','Two sloping steel members meet above a horizontal arm. The apex carries a pin.','Check central Vietnam. An A can sit to one side. Orient yourself using the horizontal bar, since a triangular brace hanging below suggests the south.',1],
 ['triangle',vnSouth,'Pointed brace below','Two braces meet in a clean point below the bar. The central pin sits on the concrete shaft.','A useful southern lead. Check that the two diagonal pieces actually touch. A short flat link makes a trapezoid, and a metal extension under the middle pin weakens this read.',1],
 ['one',vnSouth,'Single straight diagonal','Most of the crossarm projects to one side. One diagonal runs directly back to the shaft.','Start in the south, especially the delta. The diagonal should run straight into the shaft. A short elbow just before contact is a half trapezoid and can send you north instead.',1],
 ['spool',vnSouth,'Spools on the shaft','Small ceramic spools are fastened directly to the side of the pole.','Try the far south first. Zoom into the mounting. If the spool rests on a tiny L-shaped metal arm, it is a different fitting with a much wider northern and central distribution.'],
 ['silver',vnSouth,'Wide metal sleeve','Shiny metal wraps around the shaft in a broad smooth band above head height.','A supporting southern clue that also appears in the centre. A narrow fastening strap around a cable box is much less useful. Compare the next three ordinary poles.'],
 ['holes',vnSouth+' '+vnCentral,'Small pinholes near the top','Tiny circular holes run along the upper shaft, with a few recessed panels lower down.','A common design. Central and southern areas are reasonable practice targets. Northern examples exist. Give more weight to the brace shape, especially a clean A or V.'],
 ['vent','56','Vented meter cabinets','On several poles the cabinet has small hinged inspection windows and a row of narrow ventilation slits on its side.','Check the Nha Trang part of Khánh Hòa. The side vents and window design matter together. Plain pale grey meter boxes appear widely, and the modern province also includes former Ninh Thuận.',1]
]);
vnLesson('Landscapes',[
 ['canal',vnDelta,'Mekong canal villages','Water runs arrow-straight beside the road. Low houses, coconut palms and small private bridges repeat for kilometres.','Follow the canals southwest of Hồ Chí Minh City. In the Mekong Delta the waterway often doubles as the village street. The northern delta has straight channels too, usually with fewer palms and taller concrete houses.',1],
 ['delta',vnRed,'Red River plain','Flat paddies surround dense clusters of tall narrow homes. Isolated masonry graves stand in the fields.','Start around Hà Nội, Hưng Yên or the former Nam Định and Thái Bình areas. Water alone cannot separate the deltas. Compare the height of the houses, palms and field graves.',1],
 ['ricehills','38 40','Low fields with distant hills','A broad plain of rice fields ends at a wall of low hills. A local sign has the prefix 0237 or 0238.','Follow the north-central plain. Thanh Hóa uses 0237 and Nghệ An uses 0238. Low hill silhouettes behind paddies help separate this coast from the very flat delta farther north.'],
 ['karst','08','Đồng Văn plateau','Bare dark limestone teeth break through low vegetation on steep slopes. The road winds around a high, exposed plateau.','Try the old Hà Giang area at the northern tip of Tuyên Quang, around Đồng Văn and Mèo Vạc. Many northern ranges have pointed peaks. Look for bare rock between the tiny fields.',1],
 ['sea','22 31','Karst at sea','Steep limestone towers rise directly from salt water beside a coastal promenade.','Check Hạ Long and Bái Tử Long in Quảng Ninh, then Cát Bà in Hải Phòng. Inland towers reflected in narrow freshwater channels suggest the Ninh Bình alternative.',1],
 ['river','37','Karst among paddies','Sheer limestone towers rise straight out of flat rice fields. Narrow, busy boat channels weave between them.','Look around Tam Cốc and Tràng An in Ninh Bình. The nearby open Red River plain helps. Karst in a high mountain valley has a much wider northern range.'],
 ['terrace','15 08 12 11','Terraced valleys','Tight contour steps cover entire mountainsides above a deep inhabited valley.','Check Sa Pa or Mù Cang Chải first. Both are now in Lào Cai. Hoàng Su Phì in former Hà Giang and parts of Lai Châu and Điện Biên also fit. Terracing alone cannot identify a particular valley.'],
 ['basalt','52 66 68','Red plateau roads','Deep rust-red cuts flank a gently rolling road. Plantation rows replace paddy fields and mountains sit far away.','Try the interior around Pleiku, Buôn Ma Thuột or Gia Nghĩa. Inspect the soil in several cuts. Red ground also occurs in the southeast and on Phú Quốc.',1],
 ['dunes','68 56','Dry coast and dunes','Pale sand drifts up to a wide road. Sparse scrub, rocky hills and coastal wind turbines repeat.','Start on the coast between Phan Thiết and Phan Rang. Former Bình Thuận now belongs to Lâm Đồng, while Ninh Thuận belongs to Khánh Hòa. The plateaus inland look very different.',1],
 ['island','91','Forested island ridge','Dark red verges lead to beach resorts. A low forested ridge runs along the far side and signs mention Dương Đông.','Find Phú Quốc in the Gulf of Thailand, just off Cambodia. Older addresses say Kiên Giang. Tap An Giang on the new map. Red soil alone could also indicate the mainland.'],
 ['mountain','80','A solitary peak','A single steep mountain rises out of an almost perfectly flat plain of farms. Cable cars lead up the slope.','Check Núi Bà Đen, northeast of Tây Ninh city. Look for the isolated outline and local temple signs. The Seven Mountains area of An Giang also breaks up an otherwise flat landscape.'],
 ['pine','20 22','Northeastern pine hills','Pines cover rolling hills. Vietnamese signs also point towards a Chinese land crossing.','Look around Lạng Sơn or inland Quảng Ninh. Móng Cái points to the coast, Đồng Đăng inland. Pines also surround Đà Lạt, so use the border reference to split them.']
]);
vnLesson('Crops',[
 ['pepper','52 66 68 75 80','Pepper columns','Dense green leaves form tall cylindrical columns. Almost none of the support trunk is visible.','Pepper vines climb posts or living trees. Compare the interior of Gia Lai and Đắk Lắk with former Đắk Nông and Bình Phước. Rubber has exposed trunks and a high canopy.',1],
 ['dragon','68 80 82','Dragon fruit posts','A mass of long floppy cactus arms spills over the top of every short concrete post. Wires and lamps span the rows.','Look inland from Phan Thiết first. On completely flat, moist ground check the former Long An and Tiền Giang border near Mỹ Tho. The current targets there are Tây Ninh and Đồng Tháp.',1],
 ['tea','19 25 14 15 68','Tea rows','Low clipped shrubs form continuous curving bands on a cool hillside.','Try Thái Nguyên, Phú Thọ or the northern uplands around Mộc Châu. Keep Bảo Lộc in southern Lâm Đồng in play. Tea looks like a trimmed hedge, while coffee has individually branching bushes.',1,'ID-cue-tea'],
 ['rubber','75 80 52 66 68','Tapped rubber','Tall thin trunks repeat in a geometric grid. Each has a sloping cut, plastic wrap or a collection cup.','Look north of Hồ Chí Minh City towards Tây Ninh and former Bình Phước, or in the Central Highlands. Tapping marks help separate mature rubber from untapped timber plantations.',1,'plant-rub_6'],
 ['coffee','66 52 68','Coffee bushes','Waist-to-head-height shrubs have glossy paired leaves and clusters of red or green berries close to the branches. The soil is deep red.','Start on the Central Highlands plateau around Buôn Ma Thuột, Pleiku or the Đắk Nông area. Look for bushy crowns instead of the tall green pillars made by pepper vines.',1],
 ['glass','68','Greenhouse carpet','Translucent roofs cover valley after valley between pines and densely built slopes.','Look on the cool plateau around Đà Lạt in Lâm Đồng. A single greenhouse can occur almost anywhere. The extraordinary density across rolling hills is the useful part.',1],
 ['coco','86','Coconut waterways','Dense coconut groves, narrow creeks and small bridges surround workshops selling kẹo dừa.','Kẹo dừa means coconut candy. Look around Bến Tre in today’s Vĩnh Long. Coconut palms themselves are widespread across the Mekong Delta.'],
 ['acacia','48 51 52','Coastal timber plots','Young, narrow-leaved trees cover whole slopes in even-aged blocks. Freshly cut patches interrupt the green. QL1 appears nearby.','Consider acacia plantations on the central coast, especially the former Quảng Nam and Bình Định areas and Quảng Ngãi. Tree species are hard to judge at speed. Check for a central A-shaped pole.']
]);
vnLesson('Buildings',[
 ['stilts',vnHill,'Timber upper floor','A timber living floor stands on posts. The ground level is open and the roof has a triangular end vent.','Try the mountain valleys of the northwest. Compare a row of houses. Stilt homes also occur elsewhere, including the Central Highlands and floodplains.'],
 ['spire',vnNorth,'Spires above balconies','Several narrow, multi-storey homes have ornate balconies, classical columns and needle-like roof finials.','Lean north, especially on the Red River plain. The finial is the stronger clue. A single tall narrow city house is common across Vietnam.',1],
 ['low',vnDelta,'Single-storey frontage','One-storey concrete homes follow a canal. Corrugated awnings shade deep, open front rooms and coconut palms fill the gaps.','Try the Mekong Delta. The combination of building height, continuous canal-side settlement and tropical vegetation matters more than roof material.'],
 ['yellow','48','Ochre merchant houses','Mustard-yellow shop walls, dark wooden shutters, tiled roofs and lanterns fill a low historic street.','Check Hội An, south of Đà Nẵng. A sign ending in Quảng Nam refers to the old province. The current map includes Hội An in Đà Nẵng.',1],
 ['sapa','15','Mountain resort','Steep streets lead past densely signed hotels, ornate façades and terraces above a deep, cool valley. Fansipan appears on tour posters.','Look for Sa Pa southwest of Lào Cai city, close to the Chinese border. Đà Lạt is another cool hill resort but has a much larger belt of greenhouses.'],
 ['khmer','92 86','Khmer temple roofs','Layered temple roofs have ornate upturned ends. Rounded Khmer script appears beneath Vietnamese on the sign.','Check Sóc Trăng or Trà Vinh on the lower Mekong. On the new map those belong to Cần Thơ and Vĩnh Long. Khmer communities are also present elsewhere in the delta.']
]);
const vnSigns={
 northwest:['MƯỜNG','Mường Lay · Mường Chà'],highland:['ĐẮK · BUÔN','Buôn Hồ  /  Đắk Mil'],kon:['KON · PLEI','Kon Plông  /  Pleiku'],
 northlane:['NGÕ 42','P. KIM MÃ · Q. BA ĐÌNH'],southlane:['HẺM 36','P. BẾN NGHÉ · Q. 1'],danang:['ĐC. TP HỘI AN','TỈNH QUẢNG NAM'],cyril:['MŨI NÉ','РЕСТОРАН  •  HẢI SẢN'],dual:['ĐT. 0256','TP. QUY NHƠN · BÌNH ĐỊNH'],
 coast:['QL.1','ĐỒNG HỚI  ↑   ĐÔNG HÀ  ↓'],road6:['QL.6','MỘC CHÂU  ↑   SƠN LA  ↑'],road14:['QL.14','PLEIKU  ↑   BUÔN MA THUỘT  ↓'],road20:['QL.20','BẢO LỘC  ↑   ĐÀ LẠT  ↑'],road91:['QL.91','LONG XUYÊN  ↑   CHÂU ĐỐC  ↑'],road4:['QL.4D','SA PA  ↑   LÀO CAI  ↓'],road51:['QL.51','BÀ RỊA  ↑   VŨNG TÀU  ↑'],
 market:['CHỢ NỔI','CÁI RĂNG'],cave:['VƯỜN QUỐC GIA','PHONG NHA – KẺ BÀNG'],waterfall:['THÁC BẢN GIỐC','TRÙNG KHÁNH'],hue:['THỪA THIÊN HUẾ','ĐT. (0234)  ••• ••••']
};
vnLesson('Language',[
 ['northwest',vnHill,'Mường in a valley','Several local names start with Mường. The road winds past raised timber homes.','Start in the northwest. Mường Lay and Mường Chà are in Điện Biên. Mường also occurs farther south in the mountains. Collect two local names before narrowing the search.'],
 ['highland','66 68','Đắk and Buôn','Addresses repeatedly contain Đắk, Đăk or Buôn. Coffee bushes line a red verge.','Start on the Central Highlands plateau. Buôn Hồ is in Đắk Lắk and Đắk Mil was in Đắk Nông, now Lâm Đồng. The single word Đắk also appears farther north.',1],
 ['kon','51 52','Kon and Plei','Village and school names start with Kon or Plei. The horizon is a high rolling plateau.','Look around old Kon Tum and Gia Lai. Kon Plông maps to modern Quảng Ngãi. Pleiku is inland in Gia Lai. On this map both provinces also stretch to the coast.'],
 ['northlane','01','Ngõ and quận','A small alley sign gives a ward and Ba Đình. What is the city?','Ngõ means alley and favours northern usage. P. is phường, Q. is quận on an older urban address. Ba Đình and Kim Mã together identify Hà Nội.',1],
 ['southlane','79','Hẻm and a numbered district','A shop mentions Bến Nghé and Q. 1. Nearby house numbers have several slashes.','Hẻm means alley and is a useful southern tendency. Bến Nghé and the former District 1 identify central Hồ Chí Minh City. Slashes alone only suggest a nested address.'],
 ['danang','48','Read the last line','An older shop address ends with Tỉnh Quảng Nam. Which current area is it in?','ĐC means address. TP marks the city and tỉnh the former province. Find Hội An south of Đà Nẵng, within today’s Đà Nẵng boundary.',1],
 ['cyril','68','Two scripts at a beach','Resort restaurants advertise in Vietnamese and Russian along a windy, sandy coast.','Check Mũi Né just east of Phan Thiết. Russian alone is a weak clue since Nha Trang also attracts Russian speakers. Dunes and the place name separate the two.'],
 ['dual','52','Coastal address, inland name','The town on an old business sign is Quy Nhơn. Which current area includes this coast?','The former coastal province Bình Định joined Gia Lai. A 0256 number supports the coast. A 0269 number is associated with the Pleiku side inland.'],
 ['market','92','Floating market','Boats carry produce beneath signs marked Chợ nổi Cái Răng.','Chợ is a market. Cái Răng is the well-known floating market southwest of central Cần Thơ. A market name can narrow the delta much more than a palm-lined canal.'],
 ['cave','44','National park name','Limestone cliffs and tour buses sit beside a sign containing Phong Nha.','Vườn quốc gia means national park. Phong Nha–Kẻ Bàng is inland from Đồng Hới in former Quảng Bình, now Quảng Trị.'],
 ['waterfall','04','Border waterfall','Thác Bản Giốc and Trùng Khánh appear on tour signs in a limestone valley.','Thác means waterfall. Bản Giốc lies on the Chinese border in Cao Bằng. Distinguish this green valley from the exposed stone slopes around Đồng Văn.'],
 ['hue','46','Older city wording','The address includes Thừa Thiên and the local phone prefix is 0234.','Look just north of the Hải Vân Pass. Thừa Thiên Huế became the centrally governed city of Huế in 2025. The historic name remains useful.']
]);
vnLesson('Highways',[
 ['coast','44','The central waist','QL.1 passes between two places shown in opposite directions. Where do they bracket the road?','QL means quốc lộ, a national road. QL1 runs almost the length of Vietnam. Đồng Hới and Đông Hà narrow this part to what is now Quảng Trị.',1],
 ['road6','14 25','The northwest mountain road','A QL6 destination board lists Mộc Châu and Sơn La ahead.','From Hà Nội, follow QL6 west through former Hòa Bình, now Phú Thọ, towards Mộc Châu in Sơn La. The route continues into Điện Biên. Destinations can be across a border.'],
 ['road4','15','Mountain pass to Sa Pa','A QL4D road sign points one way to Sa Pa and back to Lào Cai city.','The section linking the city and hill resort sits in Lào Cai. QL4D itself continues over the pass into Lai Châu, so read the names as well.'],
 ['road14','52 66','The highland spine','Pleiku and Buôn Ma Thuột lie in opposite directions on QL14.','Trace the inland route south through Gia Lai to Đắk Lắk. The route continues beyond both cities. Look for red soil, coffee shrubs and pepper posts.'],
 ['road20','75 68','Climb towards Đà Lạt','A QL20 sign points ahead to Bảo Lộc and Đà Lạt.','Follow QL20 from Đồng Nai into Lâm Đồng. A warm rubber belt favours the lower approach. Tea, pines and cool slopes suggest the climb or plateau.'],
 ['road51','75 79','Industrial road to the sea','QL51 points south towards Bà Rịa and Vũng Tàu, with container depots along the road.','Check the corridor from Biên Hòa in Đồng Nai to the coast. The old Bà Rịa–Vũng Tàu end now maps to Hồ Chí Minh City.'],
 ['road91','92 91','Western Mekong corridor','A QL91 sign lists Long Xuyên and Châu Đốc. Canals parallel the road.','Follow the Hậu River from Cần Thơ northwest through An Giang. The corridor to the Cambodian border is a stronger clue than the general delta landscape.']
]);
CARDS.push(...vnCards);
