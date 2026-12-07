/* SAFA · ASYS 245 shared navigation — v1 (Oct 2026)
   Usage on any page:
     <link rel="stylesheet" href="../../assets/safa-nav.css">   (nav chrome only — safe on any page)
     <link rel="stylesheet" href="../../assets/safa.css">       (full SAFA page styling — study pages and hubs only)
     <body data-mod="4" data-page="notes">   data-mod optional; data-page = a key in MODS[n].pages, "hub", "home" or "wordbank";
     <body data-exam="quiz-3" data-page="mock"> exam/quiz review pages: data-exam = a key in EXS, data-page = "hub" or a key in its pages;
                                             data-label overrides the breadcrumb label; data-nav-theme="dark" for always-dark pages
     <script src="../../assets/safa.js" defer></script>
   Builds: sticky top bar, module sheet, breadcrumb + chip strip, footer. Nothing else on the page changes. */
(function(){
  var me = document.currentScript || document.querySelector('script[src*="assets/safa.js"]');
  var ROOT = me.src.replace(/assets\/safa\.js.*$/,'');
  if(!document.querySelector('link[href*="safa-nav.css"]')){
    var l=document.createElement('link'); l.rel='stylesheet'; l.href=ROOT+'assets/safa-nav.css'; document.head.appendChild(l);
  }
  var MODS = [
    {n:1,t:'The Atmosphere',dir:'asys245/module-1/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module1.html'],['cards','Cards','03_Flashcards_Module1.html'],['sheet','Sheet','04_Formula_Sheet_Module1.html'],['lab','Atmosphere lab','05_Atmosphere_Column_Lab_Module1.html']]},
    {n:2,t:'Lift & Drag',dir:'asys245/module-2/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module2.html'],['cards','Cards','03_Flashcards_Module2.html'],['sheet','Sheet','04_Formula_Sheet_Module2.html'],['lab','Stall simulator','05_Airfoil_Stall_Lab_Module2.html']]},
    {n:3,t:'Stability & Control',dir:'asys245/module-3/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module3.html'],['cards','Cards','03_Flashcards_Module3.html'],['sheet','Sheet','04_Formula_Sheet_Module3.html'],['map','Map','05_Stability_Control_Map_Module3.html'],['table','Table','06_Stability_Control_Table_Module3.html'],['lab','Controls lab','09_Flight_Controls_Lab_Module3.html'],['yaw','Adverse yaw lab','07_Adverse_Yaw_Lab_Module3.html'],['yawsheet','Yaw sheet','08_Adverse_Yaw_Sheet_Module3.html']]},
    {n:4,t:'Flight Controls',dir:'asys245/module-4/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module4.html'],['cards','Cards','03_Flashcards_Module4.html'],['sheet','Sheet','04_Formula_Sheet_Module4.html'],['poster','C172 poster','05_C172_Secondary_Flight_Controls_Module4.html'],['model3d','3D Skyhawk','06_Skyhawk_Exploded_View_Module4.html'],['lab3','Controls lab','../module-3/09_Flight_Controls_Lab_Module3.html']]},
    {n:5,t:'Phases of Flight',dir:'asys245/module-5/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module5.html'],['cards','Cards','03_Flashcards_Module5.html'],['sheet','Sheet','04_Formula_Sheet_Module5.html']]},
    {n:6,t:'Performance: Stall & High-Speed Flight',dir:'asys245/module-6/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module6.html'],['cards','Cards','03_Flashcards_Module6.html'],['sheet','Sheet','04_Formula_Sheet_Module6.html'],['lab2','Stall simulator','../module-2/05_Airfoil_Stall_Lab_Module2.html']]},
    {n:7,t:'Weight & Balance',dir:'asys245/module-7/',pages:[
      ['notes','Notes','01_Cornell_Notes_Module7.html'],['cards','Cards','03_Flashcards_Module7.html'],['sheet','Sheet','04_Formula_Sheet_Module7.html']]},
    {n:8,t:'Airfoil Construction & Performance',soon:true},
    {n:9,t:'ATA Chapters',soon:true},
    {n:'H',t:'Hydraulics',soon:true},
    {n:12,t:'Doors',soon:true},
    {n:13,t:'Windows',soon:true},
    {n:'LG',t:'Landing Gear · Tundra Tires & Skis',soon:true}
  ];
  /* Exams and Quizzes: review built for one quiz or exam. Newest first. hub:true = the set has its own index page. */
  var EXS = [
    {k:'quiz-3',n:'Q3',nav:'Quiz 3 review',short:'Quiz 3',t:'Quiz 3 · Performance & Weight & Balance',dir:'asys245/quiz-3/',hub:true,pages:[
      ['mock','Practice quizzes','01_Practice_Quizzes_Quiz3.html'],['cards','Cards','02_Flashcards_Quiz3.html'],['review','Review assignment','03_Study_Review_Quiz3.html']]},
    {k:'exam-1',n:'E1',nav:'Exam 1 mock exams',short:'Exam 1',t:'Exam 1 · Modules 1–6',dir:'asys245/exam-1/',hub:false,pages:[
      ['mock','Mock exams',''],['cards','Final exam cards','03_Flashcards_Final.html']]}
  ];
  var WB = 'asys245/module-1/02_Word_Bank.html', EXH = '#exams';
  var b = document.body, modN = b.getAttribute('data-mod'), page = b.getAttribute('data-page')||'';
  var mod = null; MODS.forEach(function(m){ if(String(m.n)===String(modN)) mod=m; });
  var exK = b.getAttribute('data-exam')||(page==='exam'?'exam-1':''), ex = null; EXS.forEach(function(x){ if(x.k===exK) ex=x; });
  if(ex && page==='exam') page='mock';
  var isWB = page==='wordbank', isHub = page==='hub'||page==='home';
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  var MENU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* top bar */
  var h=document.createElement('header'); h.className='sb';
  h.innerHTML='<div class="in"><a class="brand" href="'+ROOT+'" aria-label="ASYS 245 home"><img src="'+ROOT+'assets/safa-white.png" alt="SAFA" width="37" height="26"><span>ASYS 245<small>Aircraft Systems 1</small></span></a>'+
    '<button class="menu" type="button" aria-haspopup="dialog" aria-controls="safa-sheet"><span>Modules</span>'+MENU+'</button></div>';
  b.insertBefore(h,b.firstChild);

  /* module sheet */
  var d=document.createElement('dialog'); d.className='sheet'; d.id='safa-sheet'; d.setAttribute('aria-label','Modules');
  var items='<div class="grp">Course</div>';
  items+='<a href="'+ROOT+'"'+(page==='home'?' class="on" aria-current="page"':'')+'><span class="n">⌂</span>All modules</a>';
  items+='<a href="'+ROOT+WB+'"'+(isWB?' class="on" aria-current="page"':'')+'><span class="n">WB</span>Word Bank</a>';
  items+='<div class="grp">Exams and Quizzes</div>';
  EXS.forEach(function(x){ items+='<a href="'+ROOT+x.dir+'"'+(ex&&ex.k===x.k?' class="on"':'')+'><span class="n">'+x.n+'</span>'+esc(x.nav)+'</a>'; });
  items+='<div class="grp">Modules</div>';
  MODS.forEach(function(m){
    if(m.soon) items+='<a class="soon" aria-disabled="true"><span class="n">'+m.n+'</span>'+esc(m.t)+'<span class="soonpill">soon</span></a>';
    else items+='<a href="'+ROOT+m.dir+'"'+(mod&&mod.n===m.n?' class="on"':'')+'><span class="n">'+m.n+'</span>'+esc(m.t)+'</a>';
  });
  d.innerHTML='<div class="panel"><div class="head"><b>Modules</b><button type="button" class="close" aria-label="Close menu">'+X+'</button></div>'+items+'<div class="foot">Progress and notes save on this device. Works offline once opened.</div></div>';
  b.appendChild(d);
  h.querySelector('.menu').addEventListener('click',function(){ if(d.showModal) d.showModal(); else d.setAttribute('open',''); });
  d.querySelector('.close').addEventListener('click',function(){ d.close ? d.close() : d.removeAttribute('open'); });
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });

  /* breadcrumb + chip strip, directly under the bar */
  if(mod||isWB||ex){
    var sub=document.createElement('div'); sub.className='s-sub'+(isHub?' narrow':'');
    var parts='<a href="'+ROOT+'">Modules</a>';
    if(mod){
      parts+='<span class="sep" aria-hidden="true">›</span>';
      if(page==='hub') parts+='<span class="here">Mod '+mod.n+' · '+esc(mod.t)+'</span>';
      else{
        var cur=null; mod.pages.forEach(function(p){ if(p[0]===page) cur=p; });
        parts+='<a href="'+ROOT+mod.dir+'">Mod '+mod.n+'</a><span class="sep" aria-hidden="true">›</span><span class="here">'+esc(b.getAttribute('data-label')||(cur?cur[1]:'Study'))+'</span>';
      }
    } else if(ex){
      var excur=null; ex.pages.forEach(function(p){ if(p[0]===page) excur=p; });
      parts+='<span class="sep" aria-hidden="true">›</span><a href="'+ROOT+EXH+'">Exams &amp; Quizzes</a><span class="sep" aria-hidden="true">›</span>';
      if(page==='hub') parts+='<span class="here">'+esc(ex.t)+'</span>';
      else parts+=(ex.hub?'<a href="'+ROOT+ex.dir+'">'+esc(ex.short)+'</a>':'<span>'+esc(ex.short)+'</span>')+'<span class="sep" aria-hidden="true">›</span><span class="here">'+esc(b.getAttribute('data-label')||(excur?excur[1]:'Review'))+'</span>';
    } else parts+='<span class="sep" aria-hidden="true">›</span><span class="here">Word Bank</span>';
    var html='<div class="in"><nav class="s-crumb" aria-label="Breadcrumb">'+parts+'</nav>';
    if(mod && page!=='hub'){
      html+='<nav class="s-chips" aria-label="Study sets in this module"><a href="'+ROOT+mod.dir+'">Mod '+mod.n+' home</a>';
      mod.pages.forEach(function(p){ html+='<a href="'+ROOT+mod.dir+p[2]+'"'+(p[0]===page?' class="on" aria-current="page"':'')+'>'+esc(p[1])+'</a>'; });
      html+='<a href="'+ROOT+WB+'">Word Bank</a></nav>';
    } else if(ex && page!=='hub'){
      html+='<nav class="s-chips" aria-label="Study sets for '+esc(ex.short)+'">'+(ex.hub?'<a href="'+ROOT+ex.dir+'">'+esc(ex.short)+' home</a>':'');
      ex.pages.forEach(function(p){ html+='<a href="'+ROOT+ex.dir+p[2]+'"'+(p[0]===page?' class="on" aria-current="page"':'')+'>'+esc(p[1])+'</a>'; });
      html+='<a href="'+ROOT+EXH+'">All exams &amp; quizzes</a></nav>';
    }
    sub.innerHTML=html+'</div>';
    h.insertAdjacentElement('afterend',sub);
    var ch=sub.querySelector('.s-chips'), on=ch&&ch.querySelector('.on');
    if(on) ch.scrollLeft=Math.max(0,on.offsetLeft-ch.offsetLeft-(ch.clientWidth-on.offsetWidth)/2);
  }

  /* footer */
  var f=document.createElement('footer'); f.className='sf';
  f.innerHTML='<div class="in"><div class="logos"><img src="'+ROOT+'assets/safa-white.png" alt="South Alberta Flight Academy" width="57" height="40"><span class="tile"><img src="'+ROOT+'assets/sait-logo.png" alt="SAIT" width="22" height="30"></span></div>'+
    '<small>ASYS 245 Aircraft Systems 1 study sets, built from each class for South Alberta Flight Academy students. Not an official SAIT publication — confirm anything safety-critical against the manual. <a href="'+ROOT+'">All modules</a></small></div>';
  b.appendChild(f);

  /* edge to edge: pages that pad their own <body> (the labs) would otherwise inset the bar, strip and footer */
  function bleed(){
    var cs=getComputedStyle(b), pl=parseFloat(cs.paddingLeft)||0, pr=parseFloat(cs.paddingRight)||0,
        pt=parseFloat(cs.paddingTop)||0, pb=parseFloat(cs.paddingBottom)||0;
    var els=[h,f,document.querySelector('.s-sub')];
    els.forEach(function(el){ if(!el) return;
      el.style.marginLeft=(-pl)+'px'; el.style.marginRight=(-pr)+'px';
      el.style.width='calc(100% + '+(pl+pr)+'px)'; el.style.maxWidth='none'; });
    h.style.marginTop=(-pt)+'px'; f.style.marginBottom=(-pb)+'px';
  }
  bleed(); addEventListener('resize',bleed);

  /* deep link to a Cornell section: …/01_Cornell_Notes_ModuleN.html#sec-4 scrolls to that row and flashes it gold */
  var sec=/^#sec-(\d+)$/.exec(location.hash), row=sec&&document.querySelector('.row[data-sec="'+sec[1]+'"]');
  if(row){
    setTimeout(function(){
      row.scrollIntoView({block:'start'});
      /* clear the sticky top bar and any sticky page toolbar under it */
      var under=0;
      Array.prototype.forEach.call(document.querySelectorAll('body>*,body>*>*'),function(el){
        var ps=getComputedStyle(el).position; if(ps!=='sticky'&&ps!=='fixed') return;
        var r=el.getBoundingClientRect(); if(r.top<=2&&r.bottom>under&&r.bottom<320) under=r.bottom;
        if(r.top>2&&r.top<=under+2&&r.bottom<320) under=r.bottom;
      });
      window.scrollBy(0,row.getBoundingClientRect().top-under-10);
      row.style.transition='box-shadow .5s'; row.style.borderRadius='10px'; row.style.boxShadow='0 0 0 3px #d8b358';
      setTimeout(function(){ row.style.boxShadow='none'; },2600);
    },80);
  }

  /* offline: save the course on this device (https or localhost only) */
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){
    addEventListener('load',function(){ navigator.serviceWorker.register(ROOT+'sw.js',{scope:ROOT}).catch(function(){}); });
  }

  /* "Put it on your phone" card — home page only, hidden once installed or dismissed */
  var card=document.getElementById('install');
  if(card){
    var KEY='asys245-install-dismissed', standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
    var dismissed=false; try{ dismissed=localStorage.getItem(KEY)==='1'; }catch(e){}
    var ua=navigator.userAgent, ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    var txt=card.querySelector('.how'), btn=card.querySelector('.go'), no=card.querySelector('.no'), deferred=null;
    function show(){ if(!standalone&&!dismissed) card.hidden=false; }
    var framed=false; try{ framed=window.self!==window.top; }catch(e){ framed=true; }
    if(framed){ /* inside the Google Site embed: installing here would save the Google Site, so send them to the real site */
      txt.innerHTML='To get the ASYS 245 app icon and offline study, open the full site first, then install it from there.';
      btn.hidden=false; btn.textContent='Open full site';
      btn.addEventListener('click',function(){ window.open(ROOT,'_blank','noopener'); });
      show();
    } else if(ios){ txt.innerHTML='Tap <b>Share</b> (the square with an arrow pointing up), then <b>Add to Home Screen</b>. It opens full screen and works without a connection.'; btn.hidden=true; show(); }
    addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); deferred=e; btn.hidden=false;
      txt.textContent='Adds an ASYS 245 icon to your home screen. Opens full screen and works without a connection.'; show(); });
    btn.addEventListener('click',function(){ if(!deferred) return; deferred.prompt(); deferred.userChoice.then(function(){ deferred=null; card.hidden=true; }); });
    no.addEventListener('click',function(){ card.hidden=true; try{ localStorage.setItem(KEY,'1'); }catch(e){} });
    addEventListener('appinstalled',function(){ card.hidden=true; });
  }
})();
