'use strict';
// A learner's transliteration key. Preserve signs in the reading, familiar names on the map.
const alphabet=`А|A|Архангельск|Like the a in father.
Б|B|Барнаул|Look for the flat top and one bowl.
В|V|Воронеж|Looks like B. Read V as in Volga.
Г|G|Грозный|Hard g as in go.
Д|D|Дагестан|Look for the two feet below the line.
Е|E / Ye|Екатеринбург|Ye at the start, after a vowel or a sign. Usually written e after a consonant.
Ё|Yo|Орёл|The two dots are often left off signs. Орел and Орёл can mean the same city.
Ж|Zh|Ижевск|The middle sound in measure.
З|Z|Казань|Shaped like a 3. Read z.
И|I|Иркутск|The diagonal slopes up to the right. Sounds like ee in see.
Й|Y · glide|Майкоп|The short arc changes И into a glide, like y in yes. Often i in names ending in ай.
К|K|Казань|K as in key.
Л|L|Липецк|Watch for a flat or pointed top. A printed Л can look like a tent.
М|M|Москва|M as in map.
Н|N|Новосибирск|Looks like H. Read N as in north.
О|O|Омск|Written o even when an unstressed vowel sounds closer to a.
П|P|Пермь|Looks like a gate. Compare Л, which has a sloping or hooked left leg.
Р|R|Ростов|Looks like P. Read R, often rolled.
С|S|Самара|Always read this letter as s in the spelling key.
Т|T|Томск|T as in town.
У|U|Уфа|Looks like Y. Sounds like oo in food.
Ф|F|Уфа|Look for the tall stem through a circle.
Х|Kh|Хабаровск|A rough sound like ch in loch.
Ц|Ts|Липецк|Two uprights and a short tail. Think of the end of cats.
Ч|Ch|Чита|Like ch in chip.
Ш|Sh|Шуя|Three uprights and a flat base. Think sh in ship.
Щ|Shch|Благовещенск|Ш with a short tail. Usually a long soft sh in speech.
Ъ|″ · hard sign|объезд|A separator before a vowel. No sound of its own. Объезд means detour.
Ы|Y · vowel|Кызыл|A single vowel written with two parts. Unlike Й it forms a syllable.
Ь|′ · soft sign|Тверь|Usually softens a consonant. No separate vowel. Often omitted on English maps.
Э|E · plain|Элиста|An e like the vowel in met, without a y sound.
Ю|Yu|Тюмень|Look for a vertical stroke linked to a circle.
Я|Ya|Ярославль|Looks like a reversed R. Read ya.`.split('\n').map((s,i)=>{
 const [ru,latin,example,note]=s.split('|');return {id:'letter'+i,ru,latin,example,note}
});
const keyRu=Object.fromEntries(alphabet.map(d=>[d.ru,d.latin.split(' ')[0]]));
function romanize(s){
 return [...s].map((a,i)=>{
  let u=a.toUpperCase(),v=keyRu[u];
  if(!v)return a;
  if(u==='Е'&&(!i||/[аеиоуюяёыэьъ\s-]/i.test(s[i-1])))v='Ye';
  return a===u?v:v.toLowerCase()
 }).join('')
}
// First 21 rows are paired with their republic. Codes are this app's map keys.
const cityRows=`01 Майкоп|Maykop
02 Уфа
03 Улан-Удэ
04 Горно-Алтайск|Gorno-Altaysk
05 Махачкала
06 Магас
07 Нальчик|Nalchik
08 Элиста
09 Черкесск
10 Петрозаводск
11 Сыктывкар
12 Йошкар-Ола
13 Саранск
14 Якутск
15 Владикавказ
16 Казань|Kazan
17 Кызыл
18 Ижевск
19 Абакан
20 Грозный|Grozny
21 Чебоксары
22 Барнаул
23 Краснодар
24 Красноярск
25 Владивосток
26 Ставрополь|Stavropol
27 Хабаровск
28 Благовещенск
29 Архангельск|Arkhangelsk
30 Астрахань|Astrakhan
31 Белгород
32 Брянск
33 Владимир
34 Волгоград
35 Вологда
36 Воронеж
37 Иваново
38 Иркутск
39 Калининград
40 Калуга
41 Петропавловск-Камчатский|Petropavlovsk-Kamchatsky
42 Кемерово
43 Киров
44 Кострома
45 Курган
46 Курск
47 Гатчина
48 Липецк
49 Магадан
50 Подольск|Podolsk
51 Мурманск
52 Нижний Новгород|Nizhny Novgorod
53 Великий Новгород|Veliky Novgorod
54 Новосибирск
55 Омск
56 Оренбург
57 Орёл
58 Пенза
59 Пермь|Perm
60 Псков
61 Ростов-на-Дону|Rostov-on-Don
62 Рязань|Ryazan
63 Самара
64 Саратов
65 Южно-Сахалинск
66 Екатеринбург
67 Смоленск
68 Тамбов
69 Тверь|Tver
70 Томск
71 Тула
72 Тюмень|Tyumen
73 Ульяновск|Ulyanovsk
74 Челябинск
75 Чита
76 Ярославль|Yaroslavl
77 Москва|Moscow
78 Санкт-Петербург|Saint Petersburg
79 Биробиджан
83 Нарьян-Мар|Naryan-Mar
86 Сургут
87 Анадырь|Anadyr
89 Салехард
23 Сочи
23 Новороссийск|Novorossiysk
24 Норильск|Norilsk
25 Находка
27 Комсомольск-на-Амуре|Komsomolsk-on-Amur
38 Братск
42 Новокузнецк
47 Выборг
50 Балашиха
63 Тольятти|Tolyatti
66 Нижний Тагил|Nizhny Tagil
74 Магнитогорск
16 Набережные Челны|Naberezhnye Chelny
35 Череповец
61 Таганрог
86 Ханты-Мансийск
89 Новый Уренгой|Novy Urengoy`.split('\n');
const cities=cityRows.map((s,i)=>{
 const k=s.slice(0,2),[ru,name]=s.slice(3).split('|'),latin=romanize(ru);
 return {id:'RU-city-'+k+'-'+citiesInRegion(i,k),k,ru,latin,name:name||latin,capital:i<21,
 major:i<83&&'02 16 23 24 34 36 52 54 55 59 61 63 66 74 77 78'.split(' ').includes(k)}
});
function citiesInRegion(i,k){return cityRows.slice(0,i).filter(x=>x.startsWith(k)).length}
const republics=cities.slice(0,21).map(cap=>{
 const k=cap.k,{ru,n}=MAPS.RU.r[k];
 return {id:'RU-rep-'+k,k,ru,name:k==='15'?'North Ossetia–Alania':n,latin:romanize(ru),cap}
});
function ruSolution(d){
 if(d.example)return d.example+' → '+romanize(d.example)+' · '+d.note;
 if(d.cap)return d.name+' · Capital · '+d.cap.ru+' → '+d.cap.latin+(d.cap.name!==d.cap.latin?' ('+d.cap.name+')':'');
 const r=MAPS.RU.r[d.k];
 return (d.name!==d.latin?'English map name · '+d.name+'. ':'')+(d.capital?'Capital of ':'Region · ')+r.n+' · '+r.ru+' → '+romanize(r.ru)
}
for(const d of [...republics,...cities]){
 CARDS.push({id:d.id,c:'RU',r:[d.k],cat:d.cap?'Republics':'Cities',art:d.ru,reading:true,extra:true,
 place:d.latin,q:d.cap?'Locate this republic.':'Which federal subject contains this city?',why:ruSolution(d)})
}
