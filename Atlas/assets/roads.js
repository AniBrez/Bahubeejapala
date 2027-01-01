'use strict';
// Reference photographs show plant form. The practice targets follow the clue text.
const plants={
 "plant-sug_11": [
  "Sugarcane field in Salem.jpg",
  "Thamizhpparithi Maari",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Sugarcane_field_in_Salem.jpg"
 ],
 "plant-pol_2": [
  "Pol pineappleshore.jpg",
  "Juneprudente",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Pol_pineappleshore.jpg"
 ],
 "plant-ban_0": [
  "Bananal REFON.jpg",
  "José Reynaldo da Fonseca",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Bananal_REFON.jpg"
 ],
 "plant-corn_4": [
  "ZeaMays.jpg",
  "Christian Fischer",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:ZeaMays.jpg"
 ],
 "plant-rub_6": [
  "Tapped rubber tree.jpg",
  "Irvin calicut",
  "Public domain",
  "https://commons.wikimedia.org/wiki/File:Tapped_rubber_tree.jpg"
 ],
 "plant-cal_0": [
  "Citrus × microcarpa kz1.jpg",
  "Krzysztof Ziarnek, Kenraiz",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Citrus_%C3%97_microcarpa_kz1.jpg"
 ],
 "plant-alb_0": [
  "Starr 070215-4478 Falcataria moluccana.jpg",
  "Forest & Kim Starr",
  "CC BY 3.0",
  "https://commons.wikimedia.org/wiki/File:Starr_070215-4478_Falcataria_moluccana.jpg"
 ],
 "plant-cand_2": [
  "Senna alata.jpg",
  "Tauʻolunga",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Senna_alata.jpg"
 ],
 "plant-taro_0": [
  "Alocasia macrorrhizos1.jpg",
  "KENPEI",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Alocasia_macrorrhizos1.jpg"
 ],
 "plant-cass_2": [
  "Cassava cultivation in Kerala (cropped).jpg",
  "Gannu03",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Cassava_cultivation_in_Kerala_%28cropped%29.jpg"
 ],
 "plant-teak_2": [
  "Nilambur Teak Plantation 0666.jpg",
  "Vengolis",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Nilambur_Teak_Plantation_0666.jpg"
 ],
 "plant-cacao_0": [
  "Matadecacao.jpg",
  "Luisovalles",
  "CC BY 3.0",
  "https://commons.wikimedia.org/wiki/File:Matadecacao.jpg"
 ],
 "plant-pal_0": [
  "Palymyra in Tamil Nadu.jpg",
  "Lokeswaran Kaliyappan",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Palymyra_in_Tamil_Nadu.jpg"
 ],
 "plant-palm_0": [
  "Aren pinna 070612 042 stgd.jpg",
  "W.A. Djatmiko ( Wie146 )",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Aren_pinna_070612_042_stgd.jpg"
 ]
};
const roadside=[
{"c": "PH", "id": "PH-road-mesh", "r": ["09"], "place": "Open steel lattice", "q": "A square utility pole has open crisscross sides. Small distribution lines follow a village road.", "why": "Start on the Zamboanga Peninsula in western Mindanao. A tall highway structure with three hanging insulators is much less diagnostic. Check the small poles beyond the junction.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "mesh", "infra": true},
{"c": "PH", "id": "PH-road-slot", "r": ["01", "02", "03", "18"], "place": "Grooved concrete", "q": "Two long recessed faces run down square concrete poles, with solid edges and no holes.", "why": "Start north of Manila. Keep Bacolod on Negros in play, especially among cane fields. Look for a continuous channel rather than a ladder of holes.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "slot", "infra": true},
{"c": "PH", "id": "PH-road-ladder", "r": ["13", "03", "04"], "place": "Ladder above the pole", "q": "Two tall metal angles rise above the pole with several fine horizontal links between them.", "why": "Look around Metro Manila and its adjoining urban belt. Zoom into the top. Two square rods with only one or two links are widespread and much weaker.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "ladder", "infra": true},
{"c": "PH", "id": "PH-road-meter", "r": ["06"], "place": "Yellow meter boards", "q": "Several electricity meters sit against bright yellow backing panels outside homes.", "why": "Panay and nearby Guimaras are good candidates. Check the panel directly behind the meter. It may hold several round meters side by side or in a column.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "meter", "infra": true},
{"c": "PH", "id": "PH-road-sleeve", "r": ["07"], "place": "Thick insulator stem", "q": "A small insulator sits on a conspicuously thick pin, almost as if the stem has a sleeve.", "why": "Check Bohol in Central Visayas. Compare several supports before trusting it. A thick stem under the insulator is different from extra ceramic discs.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "sleeve", "infra": true},
{"c": "PH", "id": "PH-road-double", "r": ["08"], "place": "Two flat discs", "q": "Two thin, wide saucers are stacked on each pin along a coastal road.", "why": "A local clue for eastern Samar. Count discs on one pin, then check neighbouring poles. Ordinary rounded insulators can look doubled from below.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "double", "infra": true},
{"c": "PH", "id": "PH-road-quad", "r": ["11"], "place": "Four flat discs", "q": "Four flat, pancake-like discs are stacked on a single pin along a coastal road.", "why": "A narrow lead for Davao Occidental on southern Mindanao. Count the layers on one insulator, not separate insulators across the arm. Use only with a clear view.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "quad", "infra": true},
{"c": "PH", "id": "PH-road-paint", "r": ["01", "02", "03", "04", "05", "13"], "place": "Bright pole bases", "q": "The lower sections of many poles are painted saturated pink, blue or orange in a busy flat settlement.", "why": "Lean toward the populated plains of Luzon. Repetition matters. Plain yellow, white and black pole bases are widespread nationally.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "paint", "infra": true},
{"c": "PH", "id": "PH-road-lamp", "r": ["18"], "place": "Yellow street lamps", "q": "Several curved lamp posts are yellow from top to bottom with black bands near ground level.", "why": "Check Siquijor, grouped with Negros in this map. Look for painted streetlights along the road. Yellow supports under a guardrail cover a much wider area.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "lamp", "infra": true},
{"c": "PH", "id": "PH-road-triple", "r": ["05"], "place": "Three-stripe rail", "q": "Black slashes recur in groups of three along an otherwise white guardrail.", "why": "Start in Bicol, including Masbate. Count a few complete groups. One patch of black hazard paint on a bridge end is weaker.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "common": true, "art": "triple", "infra": true},
{"c": "PH", "id": "PH-road-yellow", "r": ["06", "07", "18"], "place": "Yellow supports", "q": "A silver rail rests on yellow supports. Some are chunky and square, others narrow and round.", "why": "Try the central islands of Panay, Negros or Cebu. Yellow supports appear elsewhere too. Check cane fields, concrete blocks or meter boards before narrowing further.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "common": true, "art": "yellow", "infra": true},
{"c": "PH", "id": "PH-road-aggregate", "r": ["04"], "place": "Pebbled blocks", "q": "The faces of roadside blocks are studded with stones and their ends slope inward.", "why": "Check southern Quezon in eastern Calabarzon. The combination of rough aggregate and tapered shape matters. Alternate red and blue blocks can confirm this part of Luzon.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "aggregate", "infra": true},
{"c": "PH", "id": "PH-road-bands", "r": ["14", "07"], "place": "Striped concrete", "q": "Repeated yellow and black diagonals cover concrete barriers. The background is hidden. Which two areas are worth checking?", "why": "Both the Cordillera and Cebu use this treatment. Pines on steep cool slopes favour the Cordillera. Yellow-edged blocks support northern Cebu. Either region earns credit.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "bands", "infra": true},
{"c": "PH", "id": "PH-road-cane", "r": ["18", "06"], "place": "Sugarcane fields", "q": "Tall grass-like rows crowd together. The narrow blades arch over jointed stems, often with dry leaves underneath.", "why": "Check Negros and Panay first. Cane grows much taller than paddy rice. Corn has broader leaves and a conspicuous tassel. Look for cane loads near mills.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "plant-sug_11", "specimen": true},
{"c": "PH", "id": "PH-road-pineapple", "r": ["10", "12"], "place": "Pineapple rows", "q": "Dense rows of low, spiky rosettes extend across a rolling agricultural plateau.", "why": "Bukidnon in Northern Mindanao and South Cotabato around Polomolok are useful anchors. The crop stays low and forms rigid, star-like tufts. Do not wait to see fruit.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "plant-pol_2", "specimen": true},
{"c": "PH", "id": "PH-road-bananas", "r": ["10", "11", "12", "19"], "place": "Commercial bananas", "q": "Paddle-shaped leaves with torn edges repeat in rows at the same height for field after field.", "why": "Try central and southern Mindanao, especially the Davao lowlands. The scale of the plantation matters. A few banana plants by a house tell you very little.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "plant-ban_0", "specimen": true},
{"c": "PH", "id": "PH-road-palm", "r": ["09", "10", "11", "12", "16", "19"], "place": "Oil palm estates", "q": "Heavy, spreading crowns on short thick trunks form straight rows across an estate.", "why": "Mindanao is the first island to test. Caraga and central Mindanao have extensive plantings. Check for rough old leaf bases. Tall, slender coconut palms occur widely.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "ID-cue-palm", "specimen": true},
{"c": "PH", "id": "PH-road-maize", "r": ["01", "02", "09", "10", "11", "12", "16", "19"], "place": "Corn belts", "q": "Broad blades stick out from upright stems with pale tassels. Which agricultural belts fit?", "why": "Northern Luzon, especially the Cagayan Valley, and Mindanao are both sensible. Compare the taller, narrower, denser leaves of mature cane. Corn alone is a weak regional clue.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-corn_4", "specimen": true},
{"c": "PH", "id": "PH-road-rubber", "r": ["09", "12", "19"], "place": "Tapped rubber", "q": "Evenly spaced trees have diagonal cuts and small cups attached low on the trunks.", "why": "Check western and southern Mindanao. Scan the row closest to the road for repeated cups. Even spacing alone fits many other planted trees.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-rub_6", "specimen": true},
{"c": "PH", "id": "PH-road-calamansi", "r": ["17"], "place": "Calamansi groves", "q": "Small citrus trees carry clusters of tiny round green to orange fruit in a low orchard.", "why": "Oriental Mindoro is worth testing when several orchards or stalls identify the crop as calamansi. Other citrus looks similar at road distance. Treat this as supporting evidence.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-cal_0", "specimen": true},
{"c": "PH", "id": "PH-road-albizia", "r": ["10", "11", "16"], "place": "Pale plantation trunks", "q": "Fast-growing trees have tall light trunks, branching high into airy spreading crowns.", "why": "Check eastern and central Mindanao for stands of falcata, also called Moluccan albizia. The fine foliage sits high above the ground. A single pale tree is weak evidence.", "cat": "Terrain", "road": "Terrain", "pattern": true, "pic": "plant-alb_0", "specimen": true},
{"c": "PH", "id": "PH-road-candles", "r": ["17"], "place": "Yellow flower spikes", "q": "Repeated shrubs have upright, candle-like yellow spikes above rows of paired oval leaflets.", "why": "Consider Palawan when stands of candle bush line the road. It also grows elsewhere in the tropics. Use this only alongside other island clues.", "cat": "Terrain", "road": "Terrain", "pattern": true, "pic": "plant-cand_2", "specimen": true},
{"c": "PH", "id": "PH-road-taro", "r": ["17"], "place": "Giant arrow leaves", "q": "Clusters of enormous upright arrow-shaped leaves crowd the verge.", "why": "Dense stands of Alocasia support a Palawan guess. Scattered individual plants are widespread across the country. Confirm with terrain and signs.", "cat": "Terrain", "road": "Terrain", "pattern": true, "pic": "plant-taro_0", "specimen": true},
{"c": "ID", "id": "ID-road-slot", "r": ["32", "31", "36"], "place": "Recessed pole faces", "q": "Repeated power poles have long recessed vertical panels on both sides of the shaft.", "why": "Start in western Java, including Jakarta and Banten. Walk your eye down the shaft. A groove is different from paint bands or a separate conduit.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "slot", "infra": true},
{"c": "ID", "id": "ID-road-even", "r": ["12"], "place": "Centred arm, offset pins", "q": "The pole bisects its crossarm, but one insulator stands on one side and two on the other.", "why": "North Sumatra is a strong lead. Check the lengths of the two ends first, then count pins. A genuinely offset arm with three pins is a different layout.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "even", "infra": true},
{"c": "ID", "id": "ID-road-frame", "r": ["51"], "place": "Rectangular fitting", "q": "Several pole tops have a small rectangular frame attached near the crossarm.", "why": "Look for Bali. Arm length and symmetry vary here, so use the rectangle alongside carved gateways or shrines. Exclude large transformer platforms.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "frame", "infra": true},
{"c": "ID", "id": "ID-road-under", "r": ["71", "72", "75"], "place": "Under-arm fitting", "q": "A second small fitting repeats immediately below the main crossarm on ordinary roadside poles.", "why": "Try the northern arm of Sulawesi and Central Sulawesi. Check plain poles between junctions. A double circuit with two complete arms is less useful.", "cat": "Poles", "road": "Poles", "pattern": true, "common": true, "art": "under", "infra": true},
{"c": "ID", "id": "ID-road-tape", "r": ["72", "74"], "place": "Taped companion poles", "q": "A thin black pole runs alongside the main power line. Two small blue and green bands sit near its tip.", "why": "Check the east peninsula of Central Sulawesi first. Northern parts of Southeast Sulawesi can also fit. The little companion pole matters more than tape colour alone.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "tape", "infra": true},
{"c": "ID", "id": "ID-road-flap", "r": ["72"], "place": "Clamped white flaps", "q": "A white flap is fastened high on the shaft by two horizontal straps. Nearby posts have yellow tops over white and black.", "why": "Central Sulawesi is a good fit. The recurring flap and three-colour posts are stronger together than a single white placard.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "flap", "infra": true},
{"c": "ID", "id": "ID-road-spikes", "r": ["72"], "place": "Downward spike collar", "q": "Pointed metal spikes fan downwards from a ring around several poles. Short roadside posts have yellow heads and white middles.", "why": "Look in Central Sulawesi. Animal guards occur elsewhere. Check the downward angle and the three-part roadside markers before committing.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "spikes", "infra": true},
{"c": "ID", "id": "ID-road-arms", "r": ["11"], "place": "Stack of crossarms", "q": "Near a busy town in northern Sumatra, several ordinary poles carry three or four horizontal crossarms.", "why": "Look around Langsa in northeastern Aceh. Check the next few poles. A single heavily equipped junction can have extra arms anywhere.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "arms", "infra": true},
{"c": "ID", "id": "ID-road-ads", "r": ["21"], "place": "Metal service adverts", "q": "An island city has clusters of small metal adverts fixed to utility poles reading SEDOT WC or MAMPET.", "why": "On Batam these drain-service ads can appear in large numbers. Bintan also fits. The words are ordinary Indonesian, so use the concentration of metal signs.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "ads", "infra": true},
{"c": "ID", "id": "ID-road-red", "r": ["21"], "place": "Dark red spike guards", "q": "An island road has deep red spiked animal guards wrapped around the poles.", "why": "Consider Bintan in the Riau Islands. Separate the painted spikes from ordinary red and white bands on the pole itself.", "cat": "Poles", "road": "Poles", "pattern": true, "art": "red", "infra": true},
{"c": "ID", "id": "ID-road-siger", "r": ["18"], "place": "Crown on bridge ends", "q": "A many-pointed golden crown repeats on red, black and yellow bridge ends and on street lights.", "why": "The Siger headdress is a strong Lampung clue in southern Sumatra. Count the peaks on a clear example. Red, black and yellow paint alone is much weaker.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "common": true, "art": "siger", "infra": true},
{"c": "ID", "id": "ID-road-hex", "r": ["18"], "place": "Honeycomb and yellow rail", "q": "A black and white honeycomb design covers the end block. The railing is yellow with black and white supports.", "why": "Check Lampung. Look beyond the yellow rail to the hexagons. A Siger crown on the next gateway would reinforce the guess.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "hex", "infra": true},
{"c": "ID", "id": "ID-road-redrail", "r": ["16"], "place": "Two red bands", "q": "A white bridge end carries two red bands. Red rails continue between white uprights.", "why": "Start in South Sumatra. The banded end and rail supports together are the useful part. National red and white decoration by itself tells you little.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "common": true, "art": "redrail", "infra": true},
{"c": "ID", "id": "ID-road-flower", "r": ["16"], "place": "Floral bridge ends", "q": "On Sumatra, a red and yellow flower pattern repeats on bridge ends. No pointed crown is visible.", "why": "Check South Sumatra first. Look for petals around a centre. Farther south, Lampung often uses the same colours around a peaked Siger headdress.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "flower", "infra": true},
{"c": "ID", "id": "ID-road-diagonal", "r": ["65"], "place": "Blue and yellow diagonals", "q": "Oblique blue and yellow stripes cover the solid bridge ends. The colours alternate several times.", "why": "Check North Kalimantan, particularly inland from Tanjung Selor. Solid blue and yellow panels with coloured posts are more typical of several eastern islands.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "diagonal", "infra": true},
{"c": "ID", "id": "ID-road-sumba", "r": ["53"], "place": "Contrasting patterned panels", "q": "Yellow and black end blocks flank panels with repeated white shapes on deep red or black. Dry pasture lies beyond.", "why": "Try Sumba in East Nusa Tenggara. Check for clusters of very tall central roof peaks. Yellow and black hazard paint alone is widespread.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "sumba", "infra": true},
{"c": "ID", "id": "ID-road-scroll", "r": ["61", "62", "63", "64", "65"], "place": "Interlocking curves", "q": "Elaborate paired hooks and curling painted forms repeat on a bridge and nearby gates.", "why": "Dayak ornament is a lead for Kalimantan. Look for similar motifs on walls and poles. The pattern helps more at island scale than at provincial scale.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "scroll", "infra": true},
{"c": "ID", "id": "ID-road-sticks", "r": ["18", "63"], "place": "Narrow painted stakes", "q": "Thin sticks mark a road edge in a repeated line. Many have red and white paint.", "why": "Lampung and southern South Kalimantan both use these narrow markers. Check whether nearby names begin with Way and look for a crown to favour Lampung.", "cat": "Guardrails", "road": "Guardrails", "pattern": true, "art": "sticks", "infra": true},
{"c": "ID", "id": "ID-road-cassava", "r": ["18", "32", "33", "34", "35", "36"], "place": "Cassava fields", "q": "Low shrubs have hand-shaped leaves with long narrow lobes on bare branching stems.", "why": "Look in Lampung and on Java. Search for more than a few plants in a garden. Way on stream signs combined with broad cassava fields strengthens the Lampung guess.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-cass_2", "specimen": true},
{"c": "ID", "id": "ID-road-cane", "r": ["33", "34", "35"], "place": "Cane belt", "q": "Narrow arching leaves grow densely above tall segmented stalks. Dry straw hangs near their base among red-tile villages.", "why": "Start in central or eastern Java. Compare maize, which has broader blades and obvious tassels. Canal banks around low, flooded plots suggest rice instead.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "plant-sug_11", "specimen": true},
{"c": "ID", "id": "ID-road-maize", "r": ["12", "18", "32", "33", "34", "35", "73"], "place": "Corn fields", "q": "Large upright plants carry tassels above broad leaves in rows on dry ground.", "why": "Consider Java, Lampung, North Sumatra or South Sulawesi. Corn is widespread. Combine it with roof materials, place names and several pole tops.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-corn_4", "specimen": true},
{"c": "ID", "id": "ID-road-teak", "r": ["33", "35"], "place": "Teak plantations", "q": "Tall trunks in regular rows rise into a canopy of unusually large, broad leaves.", "why": "Check Central and East Java, especially if clay tile roofs recur. Individual teak trees grow on other islands. Small collection cups on trunks suggest rubber instead.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-teak_2", "specimen": true},
{"c": "ID", "id": "ID-road-rubber", "r": ["12", "15", "16", "17", "18", "61", "63"], "place": "Rubber plantations", "q": "A slanting incision leads down to a small collecting cup on many trees in the same row.", "why": "Look in northern and southern Sumatra or western and southern Kalimantan. Rubber often has pale straight trunks, but a line of tapping cups is better evidence.", "cat": "Crops", "road": "Crops", "pattern": true, "common": true, "pic": "plant-rub_6", "specimen": true},
{"c": "ID", "id": "ID-road-cacao", "r": ["71", "72", "73", "74", "75", "76", "13"], "place": "Cacao trees", "q": "Large ribbed pods grow directly on trunks or thick branches under broad leaves.", "why": "Sulawesi and western Sumatra are good starting points. Look for rusty red new leaves on several trees. The attached pods help distinguish cacao from coffee.", "cat": "Crops", "road": "Crops", "pattern": true, "pic": "plant-cacao_0", "specimen": true},
{"c": "ID", "id": "ID-road-palmyra", "r": ["52", "53", "73"], "place": "Dense fan palms", "q": "Round, compact crowns of stiff fan leaves stand above dry pasture and scattered scrub.", "why": "Think of the Nusa Tenggara islands and drier South Sulawesi. Compare a tall palm with a much looser crown. Dry vegetation provides an important second clue.", "cat": "Terrain", "road": "Terrain", "pattern": true, "common": true, "pic": "plant-pal_0", "specimen": true},
{"c": "ID", "id": "ID-road-sugar", "r": ["71", "72", "73", "74", "75", "76"], "place": "Sugar palms", "q": "Several scattered palms have heavy dark fronds and long hanging fruit clusters. There are no straight plantation rows.", "why": "Start on Sulawesi. These palms grow on other islands too. Compare the dark untidy crowns with the regular spacing of commercial oil palms.", "cat": "Terrain", "road": "Terrain", "pattern": true, "pic": "plant-palm_0", "specimen": true},
];
for(const d of roadside){
 if(d.pic)SOURCES[d.id]=plants[d.pic]||SOURCES[d.pic];
 CARDS.push(d)
}
LINKS.ID.unshift(['6730c7e71067595212e11a4d','Regional clues · Bandoeng']);
for(const [cc,sets] of Object.entries({
 PH:{Guardrails:'V1 V2 V3 V4 V5',Terrain:'001 002 003 009 010 012'},
 ID:{Poles:'cue-trident cue-long',Guardrails:'cue-bollard cue-rail1 cue-rail2 cue-green',Crops:'cue-palm cue-tea cue-rice',Terrain:'cue-dry cue-wai R33 R52'}
})){
 for(const [topic,names] of Object.entries(sets)){
  for(const suffix of names.split(' '))CARDS.find(d=>d.id===cc+'-'+suffix).road=topic
 }
}
// Hardware exercises and alternative leads. The map accepts every listed training area.
for(const [c,art,codesText,place,q,why,common=false] of [
 ['PH','rib','13 03 04','Fine grey ribs','A short grey insulator looks almost solid. Many shallow ribs run closely together.','Check Metro Manila and the urban belt on either side. The ribs barely interrupt the outline. Deep, separated saucers suggest a different fitting. Look for the ladder top on nearby streets.'],
 ['PH','neck','08','Three ribs and a long neck','Three raised rings sit below a tall, narrow extension carrying the wire.','Check Biliran and northwest Leyte. Count the three ridges below the extension. In Bohol the thick part sits below the insulator, closer to the crossarm.'],
 ['PH','cylinder','01 08','Four ridges on a cylinder','Four ridges protrude slightly from a barrel-shaped insulator. There is very little air between them.','Start in Ilocos Norte. Southern Biliran is an alternative. Check whether the four rims hug a solid cylinder. Four broad, clearly separated plates suggest the Davao Occidental clue.'],
 ['PH','gamu','02','GMI or GMU on a box','Two black boxes attached to nearby poles read GMI and GMU. Both strings are repeated down the street.','Try Gamu in Isabela, on the Cagayan valley floor. Pole boxes sometimes shorten the municipality and sometimes include a province initial. Confirm on a school sign. There is no universal codebook.',true],
 ['PH','abra','14','BGE on a box','Small white boxes have the letters BGE in large print above a line of numbers.','Check Bangued in Abra, inland from Ilocos Sur. Look for another box or a barangay address. The equipment colour itself is widespread.'],
 ['ID','offset','11 12 13 14 15 16 17 18 73 76 74','Offset arm with two braces','On straight stretches, one end of the arm sticks out farther than the other. Two diagonal braces reach the shaft.','Start with Sumatra or southern Sulawesi. This is a broad clue. Trace the metal bar to its ends. A centred arm carrying a shifted group of pins is a better lead for North Sumatra.',true],
 ['ID','paintcode','51','Horizontal painted codes','Short lines of lettering run across a blue rectangle painted directly on the shaft.','Bali is worth checking. Focus on horizontal writing in a painted patch. Some patches are green. Look for a rectangular fitting at the top or a split gate along the street.',true],
 ['ID','reverse','71 72 73 74 75 76','Flat face outwards','Viewed from the side, the flat back of a metal channel faces away from the shaft. Its open edges point inward.','Try Sulawesi. Normally the flat face lies against the pole. This is a close-up detail. If you cannot see the channel edges, check the fitting below the arm instead.'],
 ['ID','aframe','61 62 63 64 65 52 53','A-shaped support','Several supports form a capital A, even where the wires continue straight.','Compare Kalimantan with the Nusa Tenggara islands. Dry grass slopes and extra-long top braces favour the latter. A single reinforced bend has little value because wire tension can require a second leg anywhere.'],
 ['ID','greenlamp','72','Long green lamps','Long green lamp arms extend from distribution poles. Several layers of forested mountains rise behind town.','Try Ampana on the coast of Central Sulawesi. Check for the bay and overlapping ridges. A single green light gives little information.'],
 ['ID','blue','72','Blue shafts and fences','Blue poles recur alongside blue-and-white fences and blue gateways. Raised homes are common.','Look around Tolitoli on the northwest coast of Central Sulawesi. The repeated colour across several kinds of street furniture is the useful part. Blue paint on its own is weak.'],
 ['ID','power','21','Orange utility label','An orange and white BRIGHT PLN label repeats on meter boxes and other electrical equipment.','Check Batam in the Riau Islands. Read the word BRIGHT. PLN by itself is nationwide. Look for clusters of small metal plumbing ads on nearby posts.'],
 ['ID','cabinet','21','Two-tone electrical cabinets','An island road features small blue-and-white cabinets attached to poles. Some have yellow doors instead.','When choosing between Bintan and Batam, favour Bintan. Check for a dark red spike collar. Blue and yellow cabinets alone are common elsewhere in Indonesia.']
]){
 const entry={id:c+'-road-'+art,c,art,r:codesText.split(' '),place,q,why,common,cat:'Poles',road:'Poles',pattern:true,infra:true};
 roadside.push(entry);CARDS.push(entry)
}
