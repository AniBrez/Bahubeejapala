from ui import ui
with ui() as p:
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 ev=p.evaluate
 for w in [320,393,430]:
  p.set_viewport_size(dict(width=w,height=740))
  ev("""()=>{function check(id){if(document.documentElement.scrollWidth>innerWidth)throw Error('width '+id)}
   go('home');check('home');
   for(const cc of codes){
    countryOpen(cc)
    for(const tab of ['Guide','Notes','Practice']){
     guideTab(tab);document.querySelectorAll('details').forEach(d=>d.open=true);check(cc+tab)
     if(tab==='Notes'){
      $('.sceneGroups .listbtn').click();check(cc+'detail');goBack();
      if(!$('.sceneGroups details').open)throw Error('back')
     }
    }
    atlasChange(cc);check(cc+'map')
   }
   go('scripts'); for(langIndex=0;langIndex<9;langIndex++){scripts();$('details').open=true;check(langIndex)}
   langIndex=0;go('stats');check('stats')
  }""")
 ev("go('scripts');D.count=999;languageRound()")
 for i in range(18):
  assert ev("D.languageRun.items[D.languageRun.i].choices.length===4")
  ev("pickLanguage(D.languageRun.items[D.languageRun.i].id);D.languageRun.i++;go('identifyQuiz')")
 assert '18 / 18' in p.locator('body').inner_text()
 ev("go('home');practiceScenes('All')")
 assert ev("$('.svExternal').target==='_blank'&&$('.svExternal').href.startsWith('https://www.google.com/maps/')&&!$('.svFrame')")
 ev("svCheck(true);goBack();settings()")
 assert not p.locator('#svKey').count()
 assert not errors,errors
 print('Responsive guides, scripts, 18 examples and external Google Maps passed')
