from ui import ui
with ui() as p:
 errors=[]
 p.on('pageerror',lambda err:errors.append(err))
 ev=p.evaluate
 assert ev("!CARDS.some(c=>c.cat==='Plates'||c.cat==='Junctions'||c.id.startsWith('US-J')||c.id.startsWith('ID-P'))")
 assert ev("codes.every(k=>commonCards(k).length && commonCards(k).some(d=>d.pic))")
 assert ev("CARDS.filter(d=>d.common).length===116")
 ev("""D.release=2;D.saved=['US-J20','US-001','ID-P13'];D.progress={'US-001':{n:3,correct:2,run:2},'US-J20':{n:1,correct:0}};
 D.days[day()]={n:4,correct:2};D.session={mode:'guided',title:'Old session',ids:['US-J20','ID-P13','US-001','TR-001'],i:0,results:[],options:['US-J20','US-001','US-002','US-003']};save()""")
 p.reload()
 assert ev("D.saved.join()==='US-001'&&D.progress['US-001'].n===3&&D.days[day()].n===4&&D.session.ids.join()==='US-001,TR-001'")
 p.get_by_text('Continue',exact=True).tap()
 assert ev("active().id==='US-001' && options().length===4")
 ev("selectRegion(session.shown);grade(false);advance(2);selectRegion(session.shown);grade(false);advance(2);go('home')")
 ev("D.release=2;D.session={mode:'guided',title:'Old session',ids:['US-J20','ID-P13'],i:0,results:[],options:[]};save()")
 p.reload();assert ev("!D.session")
 p.locator('button[onclick*=showCommon]').first.tap()
 assert ev("view==='common'")
 for cc in ['ID','US','FR','RU','TR','PH','VN']:
  ev("showCommon('"+cc+"')")
  assert ev("document.querySelectorAll('.signalrow').length===commonCards(focusCountry).length")
  p.locator('.signalrow').first.tap()
  assert ev("view==='detail'")
  ev("goBack()");assert ev("view==='common'")
 ev("showCommon('ID');modeChange('open')")
 p.get_by_text('Practice common clues',exact=True).tap()
 assert ev("session.ids.every(id=>byID[id].common && byID[id].c==='ID') && !options().length")
 ev("D.session=null;launch([byID['ID-cue-palm']],'Test');selectRegion('61');grade(false)")
 assert ev("session.results[0].ok && session.pick==='61'")
 ev("advance(2);go('home');startMix()")
 assert ev("session.ids.every(id=>!byID[id].extra)")
 for w in [320,393,430]:
  p.set_viewport_size(dict(width=w,height=770))
  assert ev("""()=>{let issues=[];for(let cc of codes){showCommon(cc);if(document.documentElement.scrollWidth>innerWidth)issues.push(cc)};return issues}""")==[]
 assert not errors,errors
 print("Passed retained progress, mixed/retired queues, common lists, filters, multi-area grading and phone widths")
