from ui import ui

with ui() as p:
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 ev=p.evaluate
 p.set_default_timeout(12000)
 p.get_by_text('Read Cyrillic').first.tap()
 assert ev("view==='academy' && alphabet.map(x=>x.ru).join('')==='АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'")
 assert ev("""republics.length===21 && republics.every((d,i)=>Number(d.k)===i+1&&d.cap.k===d.k) &&
 cities.length===100 && new Set(cities.map(d=>d.k)).size===83 && cities.filter(d=>d.major).length===16 &&
 cities.every(d=>d.ru!==d.latin&&!/[А-Яа-яЁё]/.test(d.latin)) &&
 romanize('Москва')==='Moskva' && romanize('Орёл')==='Oryol' &&
 republics.find(d=>d.name==='Tatarstan').cap.ru==='Казань'""")
 p.locator('.letters button').nth(6).tap()
 assert 'Yo' in p.locator('.sheet').inner_text()
 ev("closeSheet();setLesson('rep')")
 p.get_by_text('Find the capital',exact=True).tap()
 start=ev("D.drill.ids[0]")
 p.get_by_text('Not sure',exact=True).tap()
 p.reload()
 ev("startAcademy();setLesson('city')")
 p.locator("button[onclick*=reading]").first.tap()
 assert ev("lesson==='rep' && D.drill.picked==='skip' && D.drill.ids[0]") == start
 assert ev("$('.answer').innerText.includes(lookupRu[D.drill.ids[0]].cap.latin)")
 ev("nextReading();while(D.drill){markReading(D.drill.ids[D.drill.i]);nextReading()}")
 p.get_by_text('Retry 1 missed').tap()
 assert ev('D.drill.ids.length===1 && D.drill.ids[0]')==start
 ev("markReading(D.drill.ids[0]);nextReading();go('academy');D.count=999")
 p.set_viewport_size({'width':320,'height':720})
 for tab,kinds,total in [('abc',['read','back'],33),('rep',['read','back','pair'],21),('city',['read','back'],100)]:
  ev("setLesson('"+tab+"');setLevel('all')")
  for kind in kinds:
   result=ev("""kind=>{
    beginDrill(kind);let n=0;
    while(D.drill){
     let s=D.drill,id=s.ids[s.i],d=lookupRu[id],b=[...document.querySelectorAll('.readchoices button')];
     if(new Set(b.map(x=>x.lastChild.textContent)).size!==4||b.length!==4)throw Error('options '+id);
     if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+id);
     b[s.options.indexOf(id)].click();
     if(!s.results.at(-1).ok||!$('.answer').innerText.includes(d.latin))throw Error('solution '+id);
     nextReading();n++
    }
    return n
   }""",kind)
   print(tab,kind,result)
   assert result==total
   ev("go('academy')")
 ev("setLesson('city');setLevel('all')")
 p.locator('.academy input').fill('Moscow')
 p.locator('#ruList .listbtn').first.tap()
 assert ev("view==='detail'")
 ev("goBack()")
 assert ev("$('.academy input').value==='Moscow'")
 ev("D.mode='open';launch([byID['RU-city-77-0']],'Test');placeList()")
 assert not ev("$('#results').innerText.includes('Москва')||$('#results').innerText.includes('Moskva')")
 ev("closeSheet();selectRegion('77');grade(false)")
 assert ev("$('.answer').innerText.includes('Moskva') && $('.answer').innerText.includes('Moscow')")
 ev("advance(2);go('home');D.mode='guided';openRoads('PH')")
 for cc,expected in [('PH',[14,9,7,9]),('ID',[20,12,9,6])]:
  ev("roadSwitch('"+cc+"')")
  counts=ev("""()=>Object.keys(roadTopics).map(t=>{
   roadChange(t);
   if(document.documentElement.scrollWidth>innerWidth)throw Error('guide width '+t);
   let list=roadSet();if(list.some(d=>d.extra||d.r.some(k=>!regionName(d.c,k))||d.pic&&!SOURCES[d.id]))throw Error(t);
   if(document.querySelectorAll('.signalrow').length!==list.length)throw Error('rows');
   $('.signalrow').click();goBack();if(view!=='roads')throw Error('return');
   return list.length
  })""")
  print(cc,counts)
  assert counts==expected
 ev("roadSwitch('PH');roadChange('Guardrails');D.mode='open';launch([byID['PH-road-bands']],'Shared');selectRegion('07');grade(false)")
 assert ev('session.results[0].ok')
 assert not errors,errors
 print('Reading, persistence, retry, search, map feedback and roadside guides passed.')
