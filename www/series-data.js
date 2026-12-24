// Each series adds two Top 10 lists, one quiz and one ordering challenge.
var NEW_SERIES=[
 {key:'uc',name:'Uncharted',icon:'🧭',color:'#80552f,#d7a74f',track:'adventureBgm',
  top:[
   ['شخصيات Uncharted',['Nathan Drake','Elena Fisher','Victor Sullivan','Chloe Frazer','Sam Drake','Nadine Ross','Rafe Adler','Harry Flynn','Zoran Lazarević','Gabriel Roman']],
   ['مواقع Uncharted',['Shambhala','Libertalia','Ubar','Madagascar','Nepal','Borneo','Tibet','Yemen','Panama','Scotland']]
  ],
  quiz:[
   ['من بطل سلسلة Uncharted الرئيسي؟','Nathan Drake','Sam Fisher','Lara Croft','Ezio Auditore'],
   ['ما لقب Victor Sullivan؟','Sully','Nate','Rafe','Sam'],
   ['من بطلة The Lost Legacy؟','Chloe Frazer','Elena Fisher','Nadine Ross','Poppy'],
   ['أي شخصية هي أخو Nathan الأكبر؟','Sam Drake','Harry Flynn','Rafe Adler','Sully'],
   ['ما المدينة الأسطورية في Uncharted 2؟','Shambhala','Libertalia','Ubar','Yara'],
   ['أين تبحث Chloe وNadine عن Golden Tusk؟','الهند','نيبال','مدغشقر','اسكتلندا'],
   ['ما اسم مستعمرة القراصنة في Uncharted 4؟','Libertalia','Shambhala','Borneo','Panama'],
   ['من خصم Nathan في Uncharted 4؟','Rafe Adler','Victor Sullivan','Sam Drake','Elena Fisher'],
   ['أي استوديو طوّر ألعاب Uncharted الرئيسية على PlayStation؟','Naughty Dog','Rockstar Games','Capcom','Ubisoft'],
   ['أي لعبة تجمع قصة Uncharted 4 وThe Lost Legacy؟','Legacy of Thieves Collection','Uncharted 2','Uncharted: Drake’s Fortune','Uncharted 3']
  ],
  rank:['فصول Uncharted 4',['The Lure','Infernal Place','The Malaysia Job','A Normal Life','Hector Alcazar','Once a Thief','Lights Out','The Grave of Henry Avery','Those Who Prove Worthy','The Twelve Towers']]},
 {key:'fc',name:'Far Cry',icon:'🔥',color:'#a33221,#e37c32',track:'adventureBgm',
  top:[
   ['شخصيات Far Cry',['Vaas Montenegro','Jason Brody','Citra Talugmai','Pagan Min','Ajay Ghale','Joseph Seed','Faith Seed','Antón Castillo','Diego Castillo','Dani Rojas']],
   ['أجزاء Far Cry',['Far Cry','Far Cry 2','Far Cry 3','Far Cry 3 Blood Dragon','Far Cry 4','Far Cry Primal','Far Cry 5','Far Cry New Dawn','Far Cry 6','Far Cry Instincts']]
  ],
  quiz:[
   ['من قائد القراصنة في Far Cry 3؟','Vaas Montenegro','Pagan Min','Joseph Seed','Antón Castillo'],
   ['من بطل Far Cry 3؟','Jason Brody','Ajay Ghale','Dani Rojas','Diego Castillo'],
   ['في أي بلد خيالي تدور Far Cry 4؟','Kyrat','Yara','Hope County','Rook Islands'],
   ['من حاكم Kyrat؟','Pagan Min','Vaas Montenegro','Joseph Seed','Hoyt Volker'],
   ['أين تقع أحداث Far Cry 6؟','Yara','Kyrat','Hope County','Oros'],
   ['من ابن Antón Castillo؟','Diego Castillo','Jason Brody','Ajay Ghale','Hurk Drubman'],
   ['في أي منطقة تدور Far Cry 5؟','Hope County','Yara','Kyrat','Rook Islands'],
   ['من قائد طائفة Eden’s Gate؟','Joseph Seed','Pagan Min','Vaas Montenegro','Dani Rojas'],
   ['أي جزء تدور أحداثه في عصور ما قبل التاريخ؟','Far Cry Primal','Far Cry 2','Far Cry New Dawn','Far Cry 6'],
   ['من ناشر سلسلة Far Cry؟','Ubisoft','Capcom','Nintendo','Sony']
  ],
  rank:['أجزاء Far Cry حسب الإصدار',[['Far Cry',2004],['Far Cry Instincts',2005],['Far Cry 2',2008],['Far Cry 3',2012],['Blood Dragon',2013],['Far Cry 4',2014],['Far Cry Primal',2016],['Far Cry 5',2018],['New Dawn',2019],['Far Cry 6',2021]]]},
 {key:'fnaf',name:'FNaF',icon:'🐻',color:'#493276,#9a5fb4',track:'neighborBgm',
  top:[
   ['الأنيماترونيكس في FNaF',['Freddy Fazbear','Bonnie','Chica','Foxy','Golden Freddy','Toy Freddy','Toy Bonnie','Toy Chica','Mangle','Puppet']],
   ['ألعاب FNaF',['Five Nights at Freddy’s','Five Nights at Freddy’s 2','Five Nights at Freddy’s 3','Five Nights at Freddy’s 4','Sister Location','Freddy Fazbear’s Pizzeria Simulator','Ultimate Custom Night','Help Wanted','Security Breach','Help Wanted 2']]
  ],
  quiz:[
   ['ما اسم الدب الذي يحمل اسم المطعم؟','Freddy Fazbear','Foxy','Bonnie','Chica'],
   ['ما اسم الثعلب في اللعبة الأولى؟','Foxy','Freddy','Bonnie','Puppet'],
   ['ما اسم الأرنب في اللعبة الأولى؟','Bonnie','Foxy','Chica','Freddy'],
   ['من بطل Security Breach الصغير؟','Gregory','Michael','Jeremy','Henry'],
   ['ما اسم المجمع في Security Breach؟','Mega Pizzaplex','Fazbear’s Fright','Circus Baby’s','Fredbear’s'],
   ['أي لعبة تدور في موقع تحت الأرض مع Circus Baby؟','Sister Location','FNaF 2','FNaF 3','Help Wanted'],
   ['ما اسم اللعبة التي تجمع تحديات أنيماترونيكس كثيرة؟','Ultimate Custom Night','FNaF 1','Security Breach','FNaF World'],
   ['من مطور ألعاب FNaF الأصلية؟','Scott Cawthon','Naughty Dog','Mojang','Ubisoft'],
   ['ما اسم الدمية ذات القناع في FNaF 2؟','Puppet','Foxy','Springtrap','Bonnie'],
   ['أي جزء يقدم تجربة الواقع الافتراضي؟','Help Wanted','FNaF 4','FNaF 2','Sister Location']
  ],
  rank:['ألعاب FNaF حسب الإصدار',[['FNaF',201408],['FNaF 2',201411],['FNaF 3',201503],['FNaF 4',201507],['FNaF World',201601],['Sister Location',201610],['Pizzeria Simulator',201712],['Ultimate Custom Night',201806],['Help Wanted',201905],['Security Breach',202112]],'date']},
 {key:'hn',name:'Hello Neighbor',icon:'🏠',color:'#a35a21,#e8ad42',track:'neighborBgm',
  top:[
   ['شخصيات Hello Neighbor',['Nicky Roth','Theodore Peterson','Aaron Peterson','Mya Peterson','Trinity Bales','Enzo Esposito','Maritza Esposito','Quentin','Delroy','The Guest']],
   ['أدوات Hello Neighbor',['Flashlight','Crowbar','Wrench','Lockpick','Magnet','Umbrella','Shovel','Scissors','Key','Hammer']]
  ],
  quiz:[
   ['ما نوع اللعب الأساسي في Hello Neighbor؟','التسلل وحل الألغاز','سباق السيارات','كرة القدم','بناء المدن'],
   ['أين يخفي الجار سره في اللعبة الأولى؟','القبو','الحديقة','المدرسة','المتحف'],
   ['ما اسم الجار؟','Theodore Peterson','Nicky Roth','Quentin','Trinity Bales'],
   ['من بطل Hello Neighbor 2؟','Quentin','Nicky Roth','Enzo','Aaron'],
   ['ما اسم اللعبة التي يتعاون فيها الأطفال لاكتشاف الجار؟','Secret Neighbor','Hello Neighbor 2','Hide and Seek','Hello Neighbor'],
   ['أي لعبة تسبق أحداث Hello Neighbor الأصلية؟','Hide and Seek','Hello Neighbor 2','Secret Neighbor','Hello Neighbor 3'],
   ['ما اسم ناشر Hello Neighbor؟','tinyBuild','Ubisoft','Capcom','Sony'],
   ['ما اسم مدينة السلسلة؟','Raven Brooks','Yara','Raccoon City','Libertalia'],
   ['ما الأداة المناسبة للإضاءة في مكان مظلم؟','Flashlight','Shovel','Umbrella','Hammer'],
   ['ما الذي يميز ذكاء الجار في اللعبة الأولى؟','يتعلم من تصرفات اللاعب','يقود سيارة سباق','يبني مدينة','يلعب كرة القدم']
  ],
  rank:['إصدارات Hello Neighbor حسب الزمن',[['Alpha 1',201611],['Alpha 2',201612],['Alpha 3',201703],['Hello Neighbor',201712],['Hide and Seek',201812],['Secret Neighbor',201910],['Hello Neighbor 2',202212]],'date']},
 {key:'pp',name:'Poppy Playtime',icon:'🧸',color:'#235f9c,#cf4390',track:'playtimeBgm',
  top:[
   ['شخصيات Poppy Playtime',['Huggy Wuggy','Kissy Missy','Poppy','Mommy Long Legs','Bunzo Bunny','PJ Pug-a-Pillar','CatNap','DogDay','The Prototype','Miss Delight']],
   ['Smiling Critters وشخصياتها',['DogDay','CatNap','Bobby BearHug','Bubba Bubbaphant','CraftyCorn','Hoppy Hopscotch','KickinChicken','PickyPiggy','Huggy Wuggy','Kissy Missy']]
  ],
  quiz:[
   ['ما اسم المصنع في Poppy Playtime؟','Playtime Co.','Fazbear Entertainment','Umbrella','Playtime Studio'],
   ['ما اسم الدمية الزرقاء الطويلة؟','Huggy Wuggy','CatNap','DogDay','Bunzo'],
   ['ما اسم نظيرة Huggy الوردية؟','Kissy Missy','Poppy','Mommy Long Legs','CraftyCorn'],
   ['من أبرز خصوم الفصل الثاني؟','Mommy Long Legs','CatNap','Huggy Wuggy','DogDay'],
   ['ما اسم الأداة ذات اليدين الممتدتين؟','GrabPack','Pip-Boy','Portal Gun','Fazwatch'],
   ['أي شخصية مرتبطة بأجواء النوم في الفصل الثالث؟','CatNap','DogDay','Bunzo Bunny','Poppy'],
   ['أي شخصية تقود Smiling Critters؟','DogDay','CatNap','PJ Pug-a-Pillar','Miss Delight'],
   ['من الشخصية التي تظهر كدمية تحمل اسم اللعبة؟','Poppy','Kissy Missy','Huggy Wuggy','Bunzo'],
   ['ما اسم الوحش الطويل الذي يشبه اليرقة؟','PJ Pug-a-Pillar','Bubba Bubbaphant','Bobby BearHug','CraftyCorn'],
   ['ما اسم لعبة Mob Entertainment التي تبدأ داخل مصنع ألعاب مهجور؟','Poppy Playtime','Hello Neighbor','FNaF World','Far Cry 3']
  ],
  rank:['إصدارات Poppy Playtime حسب الزمن',[['Chapter 1',202110],['Chapter 2',202205],['Project: Playtime',202212],['Chapter 3',202401],['Chapter 4',202501]],'date']}
];
function appendSeriesTop(list){
 NEW_SERIES.forEach(function(s){s.top.forEach(function(t){
  list.push({n:s.icon+' '+t[0],t:'خمّن العناصر العشرة في '+t[0],x:s.key,series:s.key,
   i:t[1].map(function(n){return [n,s.name]})});
 })});
}
function appendSeriesQuiz(list){
 NEW_SERIES.forEach(function(s){list.push({n:s.icon+' أسئلة '+s.name,x:s.key,series:s.key,c:s.color,
  q:s.quiz.map(function(q){return [q[0],q.slice(1),0,'متوسط']})})});
 list.push({n:'🏅 جولة السلاسل الخمس',x:'mix',mix:true,c:'#80552f,#9a5fb4',
  q:NEW_SERIES.reduce(function(a,s){return a.concat(s.quiz.map(function(q){return [q[0],q.slice(1),0,'متوسط']}))},[])});
}
function appendSeriesRank(list){
 NEW_SERIES.forEach(function(s){var r=s.rank;list.push({n:s.icon+' رتّب '+s.name,x:s.key,series:s.key,
  t:'رتّب '+r[0]+(r[2]==='chapter'?' من الأول إلى الأخير':' من الأقدم إلى الأحدث'),
  d:'asc',date:r[2]==='date',chapter:r[2]==='chapter',u:'فصل',it:r[1]})});
}

// A single uninterrupted challenge covers all four sections of three series.
function startSeriesChallenge(mixIndex){
 var selected=shuf(NEW_SERIES).slice(0,3),tasks=[],step=0,chosen=[],locked=false;
 selected.forEach(function(s){
  var u=seriesUnits(s.key);
  u.top.forEach(function(i){tasks.push({kind:'top',index:i,series:s})});
  u.quiz.forEach(function(i){tasks.push({kind:'quiz',index:i,series:s})});
  u.rank.forEach(function(i){tasks.push({kind:'rank',index:i,series:s})});
 });
 var panel=document.createElement('section');
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
 panel.setAttribute('aria-label','جولة السلاسل');
 panel.style.cssText='position:fixed;inset:0;z-index:9999;overflow:auto;background:#111827;color:#f8fafc;padding:20px;direction:rtl;font-family:inherit';
 document.body.appendChild(panel);
 var quizPos=0,questions=[],choices=[];
 function close(){panel.remove();setTrack('def');bgmPlay()}
 function button(label,action){
  var b=document.createElement('button');b.textContent=label;
  b.style.cssText='border:1px solid #64748b;background:#243247;color:#fff;border-radius:12px;padding:12px;margin:4px;cursor:pointer;font:inherit';
  b.onclick=action;return b;
 }
 function frame(title){
  panel.replaceChildren();
  var box=document.createElement('div');box.style.cssText='max-width:760px;margin:20px auto';panel.appendChild(box);
  box.appendChild(button('✕ خروج',close));
  var h=document.createElement('h2');h.textContent=title;box.appendChild(h);
  var p=document.createElement('p');p.textContent='جولة السلاسل · القسم '+Math.min(step+1,tasks.length)+' / '+tasks.length;box.appendChild(p);
  return box;
 }
 function fail(){
  if(locked)return;locked=true;
  var box=frame('انتهت الجولة');
  var p=document.createElement('p');p.textContent='حدث خطأ في الجولة. يمكنك المحاولة من جديد.';box.appendChild(p);
  box.appendChild(button('إعادة الجولة',function(){close();startSeriesChallenge(mixIndex)}));
  box.appendChild(button('القائمة',close));
 }
 function advance(){
  var t=tasks[step];
  if(t.kind==='top')completeTopList(t.index,true);
  if(t.kind==='rank')completeRankList(t.index,true,RT[t.index].it.length);
  if(t.kind==='quiz')completeQuiz(t.index,true);
  step++;render();
 }
 function render(){
  locked=false;chosen=[];quizPos=0;
  if(step===tasks.length){
   completeQuiz(mixIndex,true);
   var done=frame('أكملت الجولة بلا أخطاء!');done.appendChild(button('القائمة',close));return;
  }
  var t=tasks[step];setTrack(t.series.key);
  var box=frame(t.series.name+' · '+(t.kind==='top'?'Top 10':t.kind==='rank'?'رتّبها':'الأسئلة'));
  var note=document.createElement('p');box.appendChild(note);
  var grid=document.createElement('div');box.appendChild(grid);
  if(t.kind==='top'){
   var items=D[t.index].i.map(function(x){return x[0]});
   var others=D.filter(function(d){return d.series&&d.series!==t.series.key}).reduce(function(a,d){return a.concat(d.i.map(function(x){return x[0]}))},[]);
   choices=shuf(items.concat(shuf(Array.from(new Set(others.filter(function(n){return items.indexOf(n)<0})))).slice(0,10)));
   note.textContent='اختر العناصر العشرة التابعة للقائمة التالية بلا خطأ';
   var sub=document.createElement('h3');sub.textContent=D[t.index].t;box.insertBefore(sub,grid);
   choices.forEach(function(n){grid.appendChild(button(n,function(e){
    if(locked)return;if(items.indexOf(n)<0){fail();return}
    if(e.currentTarget.disabled)return;e.currentTarget.disabled=true;e.currentTarget.style.background='#166534';
    chosen.push(n);if(chosen.length===items.length){locked=true;advance()}
   }))});
  }else if(t.kind==='rank'){
   var entries=RT[t.index].it.slice();note.textContent=RT[t.index].t+'، اختر بالترتيب';
   shuf(entries).forEach(function(item){grid.appendChild(button(item[0],function(e){
    if(locked)return;
    var remaining=entries.filter(function(x){return chosen.indexOf(x)<0});
    if(item[1]!==Math.min.apply(null,remaining.map(function(x){return x[1]}))){fail();return}
    if(e.currentTarget.disabled)return;e.currentTarget.disabled=true;e.currentTarget.style.background='#166534';
    chosen.push(item);if(chosen.length===entries.length){locked=true;advance()}
   }))});
  }else{
   questions=shuf(QS[t.index].q);
   function question(){
    var q=questions[quizPos];note.textContent=q[0]+' · '+(quizPos+1)+' / '+questions.length;
    grid.replaceChildren();
    shuf(q[1].map(function(n,i){return {n:n,ok:i===q[2]}})).forEach(function(o){
     grid.appendChild(button(o.n,function(){
      if(locked)return;if(!o.ok){fail();return}
      quizPos++;if(quizPos===questions.length){locked=true;advance()}else question();
     }));
    });
   }
   question();
  }
 }
 render();
}
