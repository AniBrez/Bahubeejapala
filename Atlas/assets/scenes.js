'use strict';
// Angles adjusted against the actual panoramas. Store panorama IDs, never image files.
// Name, camera, yaw, pitch, close FOV, place, detail, related offline card, distractors.
const streetScenes={};
function poleViews(cc,rows){
 for(const [id,pano,h,p,f,where,name,note,card,others] of rows){
  streetScenes[id]={id,cc,pano,h,p,f,where,name,note,card:card?cc+'-'+card:'',others:others.split('|')};
 }
}
poleViews('ID',[
 ['fork','qRYyZgAvLmq0MasyhiMVKA',102.4,16,12,'Central Java','Trident top','Compare the three dark tips. The middle one sits on the raised concrete shaft. The two outer tips sit much lower on a short bar. Look for more of these before committing to Java.','cue-trident','Bali|Aceh'],
 ['pins','2WVpwHJmWdqSF1g7z35urQ',47,33,16,'North Sumatra','Balanced arm, uneven pins','Measure the bar on each side of the concrete. It is nearly balanced, but two insulators sit on the right and one on the left. A useful Medan-area clue.','road-even','Central Sulawesi|Bali'],
 ['block','Z34AQop0Tziu0UaNAtyJpw',12.4,20,12,'Bali','Small rectangular fitting','Look just below the centre insulator. The extra box around the join is much smaller than a transformer. Check for Balinese gates as a second clue.','road-frame','North Sumatra|West Java'],
 ['code','2cG0RlKPIMiCuN5G0viYiA',127,-15,13,'Bali','Blue inventory patch','Read across the blue patch. Short lines of characters run horizontally on the shaft. A blue stripe alone is much weaker.','road-paintcode','West Kalimantan|Banten'],
 ['bands','eycxfwJ9_8UV8GxPK8b8fA',29.2,12.7,11,'Central Sulawesi','Two bands on black steel','Follow the slim dark pole to the two separate pale blue and green bands. Check other slender poles along the road for the same sequence.','road-tape','Central Java|East Nusa Tenggara'],
 ['groove','-6HHgK13SqH4c5GMMtWEVg',225,-6,25,'Banten','Deep concrete recess','Follow the dark groove down the shaft. The centre is solid concrete. The recess supports a western Java guess, including Banten.','road-slot','Bali|North Sumatra'],
 ['brace','V7CxkLMeEbreWaqFsZO55Q',135,22,23,'East Nusa Tenggara','Long diagonal on Flores','Trace the long diagonal to where it joins the shaft well below the arm. Look for repetition on a straight run before favouring the Lesser Sundas.','cue-long','West Java|North Sumatra'],
 ['two','AQlEV650LumWf4fTDIblCg',117.5,23.5,19,'East Nusa Tenggara','Two braces on Sumba','Two long braces meet well down the shaft. Count supports separately from insulators. This is another version of the long supports found on the Nusa islands.','cue-long','Banten|Central Java'],
 ['aframe','3nGYmc8VEq5OLNlvvmP9Zg',323,9,43,'West Kalimantan','A-frame support','Follow the extra sloping leg down towards the ground. A horizontal tie connects it to the main support. This can also occur in the Nusas or wherever a line bends.','road-aframe','West Java|North Sumatra'],
 ['wedge','Mfc-P3zSw2YSodYz5bZToQ',289.8,26,14,'Riau','Short triangular plate','Notice how little of the shaft the compact metal triangle covers under the bar. Compare it with the long diagonal braces on Sumba. This fitting alone cannot locate Riau.','','Bali|Central Java']
]);
poleViews('PH',[
 ['mesh','Ugx-Yhu8LechNObXZKjjog',270,12,26,'Zamboanga Peninsula','Open lattice shaft','Look through the shaft. Fine diagonals form a lattice with sky between the members. This is a strong lead for western Mindanao, with exceptions on other highways.','road-mesh','Cagayan Valley|Bicol'],
 ['hang','P2w6mRngo7ah_-irsEkPYw',305,20,27,'SOCCSKSARGEN','Lattice with hanging strings','Look at the arms as well as the open steel. Three hanging strings on a highway warn against always choosing Zamboanga for lattice poles. This example is farther east on Mindanao.','road-mesh','Cagayan Valley|Central Luzon'],
 ['slot','PBPSjTdob-sCMO1yhpuaSw',0.7,6,30,'Cagayan Valley','Grooved concrete','The narrow channel runs inside a continuous face. No sky shows through the shaft. Check northern Luzon first, but remember that Negros can look similar.','road-slot','Bicol|Zamboanga Peninsula'],
 ['rail','rJ5whg93atQ72xjEtIWwcA',244.9,53,25,'CALABARZON','Ladder above concrete','Look above the concrete at the two metal uprights. Several fine horizontal links connect them. This example is in Cavite, south of Metro Manila.','road-ladder','Eastern Visayas|Davao Region'],
 ['rail2','5KZGSONowmo0NwnotaMjMQ',217.5,20,37,'CALABARZON','Ladder from the roadway','Trace the upright beyond the concrete and inspect the thin rungs. This is a second view on the Cavite road. The nearby pole and the more distant one help you see the repeated design.','road-ladder','Central Visayas|Bicol'],
 ['false','7b1hav_rQ6kin9vSaFBB0w',312.5,33,18,'Cordillera','The ladder lookalike','These square uprights have very few connecting rods. Their outline alone can trick you into guessing Manila. This example is in the mountains near Baguio.','road-ladder','Metro Manila|Central Visayas'],
 ['pin','EN88l_3WUC8ThFxiEvknng',12,33,15,'Cagayan Valley','Single top insulator','Trace the narrow metal extension on the side of the angled shaft. It projects above the top and holds one insulator. This helps with the country much more than the region.','','Western Visayas|Davao Region'],
 ['wire','qDaTXDs5lNPuLyww98JMQw',347.6,10,20,'MIMAROPA','Paired wires on Palawan','Follow the two wires and find the repeating V-shaped spacers. Check the broad road in the wider view. Use this combination as a local clue in southern Palawan.','','Central Luzon|Bicol']
]);
poleViews('VN',[
 ['trap','9sErVtNGy0-PoAOKN_N8Bg',24.6,15.9,12,'Northern Vietnam','Flat-bottomed brace','Follow the diagonals below the crossarm. A short horizontal piece closes the gap between them. This northern example has a top fitting as well. Similar braces extend into central Vietnam.','road-trap','Central Vietnam|Southern Vietnam'],
 ['vee','KmlEd2hSwCbZoSyyCXxSSg',35.9,18.8,13,'Southern Vietnam','Pointed V','Follow both supports to their single meeting point. The centre insulator sits directly on top of the concrete. This combination favours the south.','road-triangle','Central Vietnam|Northern Vietnam'],
 ['cap','pqq3mfyPxut594gl8i65Xw',110.7,32.5,14,'Central Vietnam','A above the crossarm','Look above the horizontal arm. Two supports rise to an apex. Ignore the wires crossing behind the assembly. This example is near Huế.','road-above','Northern Vietnam|Southern Vietnam'],
 ['three','yQhccXQmVpW19aviKBUcEw',269.8,29.2,22,'Northern Vietnam','Stacked half trapezoids','Each one-sided frame has a small flat return where it reaches the pole. Count the repeated levels before mistaking them for southern offset arms.','road-triple','Central Vietnam|Southern Vietnam'],
 ['pierced','FjdmgWacNyak2Q4qXh17cQ',215,6,52,'Northern Vietnam','Openings up the shaft','Follow the long row of rectangular openings towards the wires. In the wide view compare the nearer shaft with the crossarms down the lane.','road-tall','Southern Vietnam|Central Vietnam'],
 ['low','FSIKwKDM2vpaerLSHLhiAw',165.7,-3,27,'Northern Vietnam','Openings only low down','The holes stop and the upper shaft becomes solid. This example happens to be northern, but low holes are common across Vietnam. They are weak regional evidence.','road-tall','Southern Vietnam|Central Vietnam'],
 ['plain','CLsT0XuWTB2oN3a3-60WWg',91.3,17,16,'Northern Vietnam','Smooth round shaft','Look at the exposed concrete beside the house. There is no regular line of small perforations here. Only use missing pinholes when the image is sharp.','road-smooth','Southern Vietnam|Central Vietnam'],
 ['dots','qZlkRRVakkLKZmJ9CTVb5A',329.2,19.2,13,'Southern Vietnam','Rows of tiny holes','Look at the small dark pinholes on the upper shaft. Compare their size with the big rectangular slots on the other pole type. Small holes also occur in central areas.','road-holes','Northern Vietnam|Central Vietnam'],
 ['bamboo','7PAP07dzmzKzBSUb23FCLQ',350,5,39,'Northern Vietnam','Bamboo supports','Find the nodes in these thin leaning poles. The lines cross a cultivated mountain valley. This combination favours the northwest.','road-bamboo','Central Vietnam|Southern Vietnam'],
 ['twin','o3sFfPIShfOTLqIste_k-g',22.5,11,24,'Central Vietnam','Paired concrete shafts','Find the seam and the two separate rows of small holes. A pair of poles does not imply northern Vietnam. Check whether the openings are actually large and rectangular.','','Northern Vietnam|Southern Vietnam']
]);
const streetPairs=[
 ['pins','fork','Which arm has two insulators on one side of the shaft?'],
 ['block','wedge','Which join has a rectangular block beneath it?'],
 ['two','brace','Which top has two long diagonal supports?'],
 ['bands','code','Which pole has bands instead of rows of lettering?'],
 ['mesh','slot','Which shaft lets you see through the steel?'],
 ['rail','false','Which top has several fine rungs like a ladder?'],
 ['hang','pin','Which example has insulators hanging down from arms?'],
 ['trap','vee','Which brace has a small horizontal base?'],
 ['cap','vee','Which support rises above the horizontal crossarm?'],
 ['three','trap','Which pole has stacked one-sided frames?'],
 ['pierced','low','Which shaft has large openings extending high up?'],
 ['dots','plain','Which shaft has a line of small pinholes?']
];
