'use strict';
// Outdoor search centres, not fixed details of a particular capture.
// Country / map areas / topic / region / area / latitude / longitude / bearing / field note.
const identify={
 ID:[['Road','Left-hand traffic. Look for front plates on motorcycles and black-and-white roadside posts.'],['Address','Kab. means regency. Desa marks a village and Jl. means street.'],['Poles','Compare crossarm lengths, then count insulators on each side of the shaft.']],
 PH:[['Road','Right-hand traffic, jointed concrete slabs and tall yellow kilometre posts.'],['Address','Brgy. means barangay. Look for a municipality and province after it.'],['Poles','Check for a grooved concrete face or an open lattice. Count the short links at the top.']],
 VN:[['Road','White posts with red tops, striped sign supports and yellow triangular warnings.'],['Address','Look for Đ, Ơ and Ư. ĐC starts an address. Read the final place name first.'],['Poles','Trace the brace below the bar. A short flat link favours the north or centre. A V favours the south.']],
 TR:[['Road','Blue direction boards, broad lettering and stacked black-and-yellow chevrons.'],['Letters','Look for İ, ı, Ş and Ğ together. Belediyesi identifies a municipality.'],['Region','A water company can locate a city. İSKİ serves Istanbul, İZSU serves İzmir.']],
 FR:[['Road','Look for a yellow D-number plaque, a white town sign with a red border and round white junction posts.'],['Words','Mairie means town hall. A second town name in Breton, Basque or Corsican can narrow the coast.'],['Region','The first two postal digits often identify a department. Cross-check local architecture.']],
 RU:[['Road','Broad junctions, rows of white posts with dark panels and square concrete power poles.'],['Words','Область means region. Край is a territory. Look for the preceding name.'],['Region','Dense birch can suggest the inland forest belt. Check terrain and road signs before picking a region.']],
 US:[['Road','Yellow lines separate opposing traffic. Look for SPEED LIMIT in miles per hour and yellow pennant warnings.'],['Route','State highway markers vary. A sunflower suggests Kansas, a beehive suggests Utah.'],['Words','Parish on public signs favours Louisiana. Lettered county routes suggest Wisconsin, but Missouri also uses letters.']]
};
const svTopics=['Climate','Land use','Built environment','Poles'];
const regionalRows=`ID|53|0|East Nusa Tenggara|Waingapu|-9.663|120.257|210|Open grass and scattered trees on Sumba reflect a long dry season. Compare the hills with humid western Java.
ID|32|0|West Java|Puncak Pass|-6.704|106.994|155|Elevation cools these wet volcanic slopes. Check the continuous vegetation and low rows of tea clearings.
ID|13|0|West Sumatra|Bukittinggi|-0.305|100.370|250|Look beyond the houses for high, green volcanic ridges. The Barisan range follows the west side of Sumatra.
ID|51|0|Bali|Kintamani|-8.283|115.365|10|The Batur caldera breaks up the highland skyline. Dark lava can look dry beside densely planted slopes.
ID|33|1|Central Java|Borobudur plain|-7.606|110.211|350|Small irrigated fields, dense villages and volcanoes often share the same plain in Java.
ID|14|1|Riau|Duri|1.281|101.202|65|On eastern Sumatra, check for palm crowns at regular intervals on low, gently rolling land.
ID|51|2|Bali|Ubud|-8.507|115.262|88|Check roof corners, split gates and carved walls. Several together are stronger than one shrine.
ID|13|2|West Sumatra|Padang|-0.949|100.355|100|Look for pointed upswept roofs on public buildings. This Minangkabau style can survive in a dense city.
PH|14|0|Cordillera|Baguio|16.411|120.597|50|Steep streets, cooler upland vegetation and pines separate Baguio from the lowland cities of Luzon.
PH|01|0|Ilocos Region|Pagudpud|18.563|120.786|275|Check for a narrow, exposed coastal strip with mountains immediately inland. Seasonal dryness varies around the northern tip.
PH|05|0|Bicol|Legazpi|13.147|123.751|335|A steep isolated cone above a humid coastal plain suggests Mayon. Cloud can hide the summit.
PH|17|0|MIMAROPA|Coron town|11.999|120.204|150|Compare the sheltered bay and rocky island skyline with the open coastal plains of northern Luzon.
PH|03|1|Central Luzon|Muñoz|15.714|120.900|50|Large irrigated fields and a level horizon suggest the central rice plain. Water levels depend on the crop cycle.
PH|10|1|Northern Mindanao|Malaybalay|8.156|125.129|165|Cultivated rolling uplands and layered ridges fit the Bukidnon plateau. Check a town name to separate it from Luzon.
PH|01|2|Ilocos Region|Vigan|17.573|120.389|180|Look for continuous old shopfronts, upper wooden windows and masonry bases in the historic centre.
PH|13|2|Metro Manila|Makati|14.553|121.024|55|Compare dense towers along major avenues with low neighbourhoods on side streets. Check for a city name in the address.
VN|15|0|Northwest highlands|Sa Pa|22.335|103.842|210|Cool, cloudy mountain slopes and tightly stepped valleys contrast with the broad northern delta.
VN|46,48|0|Central coast near Huế|Hải Vân Pass|16.188|108.131|150|Watch how steep forested ridges run right down to the coast between Huế and Đà Nẵng.
VN|92|0|Mekong Delta|Cần Thơ|10.033|105.788|90|The Mekong lowlands have little relief. Channels, low homes and palms are stronger together than a canal alone.
VN|68|0|South-central coast|Mũi Né|10.949|108.295|25|Pale dunes and dry scrub mark the drier coast east of Phan Thiết. Old signs call this Bình Thuận.
VN|68|1|Central Highlands|Đà Lạt|11.962|108.459|70|Cooler upland cultivation produces clusters of pale greenhouses on rolling slopes. Look for pines above the roofs.
VN|37|1|Red River Delta|Ninh Bình|20.252|105.975|265|Rice flats are interrupted by abrupt limestone towers. Compare northern multi-storey houses with lower Mekong homes.
VN|01|2|Red River Delta|Hà Nội|21.036|105.850|20|In older streets, scan the bottom of shop signs for ngõ or a Hà Nội district. A narrow facade alone is widespread.
VN|79|2|Southeast Vietnam|Hồ Chí Minh City|10.772|106.699|275|Hẻm on address boards is useful in the south. Check for TP.HCM or an older district number.
TR|53|0|Rize|Çayeli|41.087|40.724|175|Very wet Black Sea air meets steep mountains. Look for dense, clipped tea rows rising almost directly from the coast.
TR|42|0|Konya|Cihanbeyli|38.660|32.925|200|The interior plateau has broad horizons, low grass and dry cereal fields. Compare its relief with eastern Anatolia.
TR|07|0|Antalya|Kaş|36.202|29.637|195|Bright limestone, evergreen scrub and steep slopes above the sea favour the Mediterranean coast.
TR|36|0|Kars|Kars plateau|40.606|43.094|240|Open treeless uplands can be green in summer. Rounded hills and high pasture distinguish this colder northeast from the central plain.
TR|45|1|Manisa|Alaşehir|38.352|28.517|345|Long vineyard rows fill a broad Aegean valley. Compare trellises with the denser tea slopes by the Black Sea.
TR|50|1|Nevşehir|Göreme|38.643|34.830|80|Soft volcanic rock erodes into pale cones and deep gullies. Look for openings cut into the rock.
TR|34|2|Istanbul|Karaköy|41.024|28.974|195|Look for ferries, steep dense streets and İBB or İSKİ on public equipment near the Golden Horn.
TR|35|2|İzmir|Alsancak|38.439|27.142|245|A long waterfront of apartment blocks wraps around the bay. İZSU and ESHOT are useful municipal clues.
FR|53|0|Brittany|Pointe du Raz|48.038|-4.716|265|An Atlantic headland with low wind-shaped scrub and stone walls. Check slate roofs and Breton names farther inland.
FR|93|0|Provence-Alpes-Côte d’Azur|Gordes|43.911|5.199|70|Pale stone villages, dry summers and evergreen scrub point towards inland Provence. Red tiles alone cover much of the south.
FR|84|0|Auvergne-Rhône-Alpes|Chamonix|45.923|6.869|155|A deep valley, dark conifers and sharp high peaks favour the Alps. A wooded hill on its own says much less.
FR|94|0|Corsica|Piana|42.238|8.638|345|The western coast has steep reddish rock above the sea. Check for Corsican spellings and tight mountain roads.
FR|44|1|Grand Est|Riquewihr|48.166|7.302|95|Vines climb the edge of the Vosges above compact villages. Germanic names and timber framing reinforce Alsace.
FR|75|1|Nouvelle-Aquitaine|Mimizan|44.205|-1.256|95|Straight roads through flat maritime pine forest on sandy ground are characteristic of the Landes.
FR|32|2|Hauts-de-France|Lille|50.638|3.063|145|Look for repeated red-brick terraces and narrow gables. Check French road markings before choosing either side of the Belgian border.
FR|76|2|Occitanie|Toulouse|43.604|1.444|220|Warm pink brick and shutters fit the Garonne valley. Compare low-pitched tile roofs with northern brick towns.
RU|51|0|Murmansk Oblast|Kirovsk|67.614|33.671|12|Short trees, bare upper slopes and a compact settlement beneath rounded mountains suggest the far northwest.
RU|08|0|Republic of Kalmykia|Elista|46.309|44.268|95|Dry steppe and shelterbelts extend around Elista. Look for Kalmyk names or Buddhist architecture in town.
RU|23|0|Krasnodar Krai|Sochi|43.581|39.721|215|The sheltered Black Sea coast combines palms with steep wet hills. Contrast this with open farmland north of the Caucasus.
RU|24|0|Krasnoyarsk Krai|Divnogorsk|55.960|92.371|20|Dark conifer slopes reach the broad Yenisei. Combine Siberian place names with the scale of the river and hills.
RU|22|1|Altai Krai|Biysk|52.536|85.207|190|Cultivated lowland and birch stands lead towards the Altai foothills. Check the difference between Altai Krai and the mountain republic.
RU|03|1|Republic of Buryatia|Ulan-Ude|51.834|107.584|160|Dry open valleys lie between wooded hills east of Baikal. Buryat words and Buddhist landmarks add evidence.
RU|78|2|Saint Petersburg|Nevsky Prospekt|59.935|30.327|300|Long continuous facades, granite embankments and narrow canals fit the historic centre.
RU|25|2|Primorsky Krai|Vladivostok|43.116|131.884|125|Steep streets around a sea inlet and Japanese imports suggest the Pacific coast. Check for a port or bridge.
US|04|0|Arizona|Gates Pass|32.220|-111.099|250|A rocky basin with branching saguaro cacti is a strong Sonoran Desert clue. Higher parts of Arizona can be forested.
US|53|0|Washington|Forks|47.950|-124.385|170|Wet Pacific air supports tall conifers and dense undergrowth west of the Cascades. Eastern Washington is much drier.
US|12|0|Florida|Key Largo|25.086|-80.447|225|Flat limestone islands, palms and a narrow highway corridor suggest the Keys. Look for water in more than one direction.
US|49|0|Utah|Moab|38.574|-109.550|35|Layered red rock and broad dry valleys suggest the Colorado Plateau. A beehive route marker settles the state.
US|19|1|Iowa|Ames|42.031|-93.697|270|Large planted rectangles, gentle rises and isolated farmsteads fit the Corn Belt. Check county roads for stronger evidence.
US|06|1|California|Fresno|36.819|-119.920|270|Regular orchard rows and irrigated green patches against dry ground fit the Central Valley.
US|22|2|Louisiana|New Orleans|29.960|-90.060|85|Raised houses, porches and ironwork suit the humid Gulf Coast. Parish on a sign is a strong state clue.
US|25|2|Massachusetts|Concord|42.460|-71.349|110|Clapboard houses, old stone walls and winding roads suggest New England. Cross-check a state highway sign.`;
for(const [cc,areas,t,where,area,lat,lng,yaw,note] of regionalRows.split('\n').map(row=>row.split('|'))){
 const id=cc+'-'+area.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-');
 streetScenes[id]={id,cc,areas:areas.split(','),topic:svTopics[+t],location:lat+','+lng,h:+yaw,p:2,f:45,where,name:area,note};
}
// The Vietnamese pole sources identify broad zones. Grade any constituent area.
const vietnamZones={
 'Northern Vietnam':'01 04 08 11 12 14 15 19 20 22 24 25 31 33 37',
 'Central Vietnam':'38 40 42 44 46 48 51 52 56 66 68',
 'Southern Vietnam':'75 79 80 82 86 91 92 96'
};
const poleAreas={
 ID:{'Central Java':'33','North Sumatra':'12','Bali':'51','Central Sulawesi':'72','Banten':'36','East Nusa Tenggara':'53','West Kalimantan':'61','Riau':'14'},
 PH:{'Zamboanga Peninsula':'09','SOCCSKSARGEN':'12','Cagayan Valley':'02','CALABARZON':'04','Cordillera':'14','MIMAROPA':'17'}
};
for(const s of Object.values(streetScenes)){
 if(!s.location&&poleAreas[s.cc]?.[s.where])s.areas=[poleAreas[s.cc][s.where]];
 s.topic??='Poles';
 if(!s.location&&s.cc==='VN'){
  s.zone=true;s.areas=vietnamZones[s.where].split(' ')
 }
}
