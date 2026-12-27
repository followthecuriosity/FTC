
function imgFor(s){return (typeof LANG!=='undefined'&&LANG==='ur'&&s.imgUr)?s.imgUr:(s.imgEn||s.img);}
function byId(id){for(var i=0;i<STORIES.length;i++)if(STORIES[i].id===id)return STORIES[i];return null;}
function bookById(id){for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id===id)return BOOKS[i];return null;}
var activeCat='all',query='',bookFilter='all',openStoryId=null,openBookId=null,activeDesk=null,storiesExpanded=false;

/* ---------- theme (dark / bright) ---------- */
function currentTheme(){
  var a=document.documentElement.getAttribute('data-theme');
  if(a)return a;
  try{var s=localStorage.getItem('ftc-theme');if(s==='dark'||s==='light')return s;}catch(e){}
  return 'dark'; /*ftc-light-persist-20261217 remembered choice, not phone-system guess*/
}
function paintThemeLabels(){
  /* ftc-lang-theme-20261220: label language = open page language, always */
  var label=currentTheme()==='dark'
    ?(LANG==='ur'?'ہلکا':'Light')
    :(LANG==='ur'?'گہرا':'Dark');
  document.querySelectorAll('[data-theme-label]').forEach(function(el){el.textContent=label;});
}
document.querySelectorAll('[data-theme-btn]').forEach(function(b){
  b.addEventListener('click',function(){
    document.documentElement.setAttribute('data-theme',currentTheme()==='dark'?'light':'dark');
    try{localStorage.setItem('ftc-theme',currentTheme());}catch(e){} /*ftc-light-persist-20261217*/
    paintThemeLabels();
  });
});

/* ---------- date / stars ---------- */
function paintDate(){
  var d=new Date();
  var days={en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],ur:['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'],
              hi:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार']};
  var months={en:['January','February','March','April','May','June','July','August','September','October','November','December'],
              ur:['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'],
              hi:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर']};
  document.getElementById('todayDate').textContent=days[LANG][d.getDay()]+', '+d.getDate()+' '+months[LANG][d.getMonth()]+' '+d.getFullYear();
  var _yr=document.getElementById('year');if(_yr)_yr.textContent=d.getFullYear();
}
(function(){
  var box=document.getElementById('stars'),html='';
  if(!box)return;
  for(var i=0;i<70;i++){var s=(Math.random()*2+1).toFixed(1);
    html+='<i style="left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;width:'+s+'px;height:'+s+'px;animation-delay:'+(Math.random()*3.4)+'s"></i>';}
  box.innerHTML=html;
})();

/* ---------- renderers ---------- */
function cardHTML(s){
  return '<button class="card" data-open="'+s.id+'">'
   +'<span class="thumb"><img src="'+imgFor(s)+'" alt="'+esc(L(s.alt))+'" loading="lazy"><span class="chip">'+esc(catLabel(s.cat))+(s.bookId?' · '+esc(t('fromBook')):'')+'</span></span>'
   +'<span class="card-body"><h3>'+esc(L(s.title))+'</h3><p>'+esc(L(s.excerpt))+'</p>'
   +'<span class="card-meta"><span>'+(s.kind?esc(L(s.kind))+' · ':'')+s.mins+' '+esc(t('minRead'))+'</span><span class="read">'+esc(t('readFull'))+' '+(LANG==='ur'?'←':'→')+'</span></span></span></button>';
}
/* ftc-trending-feature-2026-12-17: featured = daily trending pool
   (discovery/science/space/tech/AI/finance/crypto), shuffled. */
var heroIdx=null,heroTimer=null;
function trendingPool(){
  var cats={ai:1,tech:1,finance:1,giants:1,science:1,space:1};
  var pool=[],seen={};
  var picks=(window.FTC_TRENDING&&window.FTC_TRENDING.picks)||[];
  picks.forEach(function(id){var s=byId(id);if(s&&!seen[id]){seen[id]=1;pool.push(s);}});
  STORIES.forEach(function(s){if(cats[s.cat]&&!seen[s.id]){seen[s.id]=1;pool.push(s);}});
  var pri=['flu-a-europe-one-in-four-tests-positive','flu-europe-one-in-four-tests-positive','metr-ai-agents-hid-cheating-monitors-missed','meta-muse-video-2-image-2-launch','conspiracy-titanic','uranus'];var ordered=pri.map(function(id){return STORIES.filter(function(x){return x.id===id;})[0];}).filter(Boolean);var rest=pool.filter(function(x){return pri.indexOf(x.id)<0;});return ordered.concat(rest).slice(0,12);
}
function heroSeed(n){
  var d=new Date(),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),h=0;
  for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
  return n?h%n:0;
}
function renderHero(){
  var pool=trendingPool();if(!pool.length)return;
  if(heroIdx===null||heroIdx>=pool.length)heroIdx=0;
  var lead=pool[heroIdx];
  var side=[1,2,3].map(function(k){return pool[(heroIdx+k)%pool.length];})
    .map(function(s){
      return '<button class="side-card" data-open="'+s.id+'"><img src="'+imgFor(s)+'" alt="'+esc(L(s.alt))+'"><span><span class="cat">'+esc(catLabel(s.cat))+'</span><h3>'+esc(L(s.title))+'</h3><p>'+esc(L(s.excerpt))+'</p></span></button>';}).join('');
  var dots=pool.map(function(s,i){
    return '<button type="button" class="hero-dot'+(i===heroIdx?' on':'')+'" data-hero-dot="'+i+'" aria-label="'+esc(L(s.title))+'"></button>';}).join('');
  document.getElementById('heroGrid').innerHTML=
    '<button class="lead-card" data-open="'+lead.id+'" aria-label="'+esc(L(lead.title))+'">'
    +'<img src="'+imgFor(lead)+'" alt="'+esc(L(lead.alt))+'">'
    +'<span class="lead-body"><span class="chip">'+esc(catLabel(lead.cat))+' · '+esc(P('Trending today','آج کا رجحان','आज का ट्रेंड'))+'</span>'
    +'<h1>'+esc(L(lead.title))+'</h1><p>'+esc(L(lead.excerpt))+'</p>'
    +'<span class="meta"><span class="play">'+esc(L(lead.kind))+'</span><span>'+lead.mins+' '+esc(t('minRead'))+'</span><span>'+esc(P('English','اردو','हिन्दी'))+'</span></span></span></button>'
    +'<div class="side-stack">'+side+'</div>'
    +'<div class="hero-nav"><button type="button" data-hero-nav="-1" aria-label="Previous trending article">&#8592;</button>'
    +'<span class="hero-dots">'+dots+'</span>'
    +'<button type="button" data-hero-nav="1" aria-label="Next trending article">&#8594;</button></div>';
  startHeroShuffle();
}
function heroStep(d){
  var pool=trendingPool();if(!pool.length)return;
  heroIdx=((heroIdx||0)+d+pool.length)%pool.length;renderHero();
}
function startHeroShuffle(){
  if(heroTimer)clearInterval(heroTimer);
  heroTimer=setInterval(function(){
    var g=document.getElementById('heroGrid');
    if(!g||document.hidden||g.matches(':hover')||g.contains(document.activeElement))return;
    heroStep(1);
  },25000);
}
document.addEventListener('click',function(e){
  var nav=e.target.closest?e.target.closest('[data-hero-nav]'):null;
  if(nav){heroStep(parseInt(nav.dataset.heroNav,10));return;}
  var dot=e.target.closest?e.target.closest('[data-hero-dot]'):null;
  if(dot){heroIdx=parseInt(dot.dataset.heroDot,10);renderHero();}
});

function renderHomeNiches(){
  if(!document.getElementById('homeNiches'))return;
  var niches=['ai','tech','finance','viral','space','history'];
  var cards=niches.map(function(k){
    var story=null;
    for(var i=0;i<STORIES.length;i++){if(STORIES[i].cat===k){story=STORIES[i];break;}}
    if(!story)return '';
    return '<button class="niche-card" data-open="'+story.id+'"><img src="'+imgFor(story)+'" alt="'+esc(L(story.alt))+'" loading="lazy">'
      +'<span><span class="cat">'+esc(catLabel(k))+'</span><h3>'+esc(L(story.title))+'</h3></span></button>';
  }).join('');
  var trending=['viral-verify','ai-models','finance-markets','giants-race','baghdad'].map(function(id,i){
    var story=byId(id);if(!story)return '';
    return '<li><button data-open="'+story.id+'"><span class="num">'+(i+1)+'</span><span class="t">'+esc(L(story.title))+'</span></button></li>';
  }).join('');
  document.getElementById('homeNiches').innerHTML=
    '<div class="niche-panel"><h2>'+esc(t('nicheTitle'))+'</h2><div class="niche-grid">'+cards+'</div></div>'
   +'<div class="trending-panel"><h2>'+esc(t('trendingTitle'))+'</h2><ol>'+trending+'</ol></div>';
}
function deskSub(d){
  return {label:L(d.label),desc:L(d.desc),cat:d.cat,goto:d.goto,q:d.q,book:d.book,desk:d.label};
}
function renderNav(){
  var NAV=[
   {label:t('navHome'),goto:'home',home:true},
   {label:t('navBooks'),goto:'books',subs:LIBRARY_DESKS.map(deskSub)},
   {label:t('navSciTech'),goto:'categories',subs:DESK_GROUPS[0].desks.map(deskSub)},
   {label:t('navFin'),cat:'finance',subs:DESK_GROUPS[1].desks.map(deskSub)},
   {label:t('navViralPublic'),goto:'viral',subs:DESK_GROUPS[2].desks.map(deskSub)},
   {label:t('navVideos'),goto:'videos'}
  ];
  function attrs(x){
    var a='';
    if(x.goto)a+=' data-goto="'+x.goto+'"';
    if(x.cat)a+=' data-cat="'+x.cat+'"';
    if(x.q)a+=' data-q="'+x.q+'"';
    if(x.book)a+=' data-book-filter-nav="'+x.book+'"';
    if(x.desk)a+=' data-desk-en="'+esc(x.desk.en)+'" data-desk-ur="'+esc(x.desk.ur)+'" data-desk-hi="'+esc(x.desk.hi||x.desk.en)+'"';
    return a;
  }
  document.getElementById('navLinks').innerHTML=NAV.map(function(item){
    var subs=item.subs?'<button class="nav-caret" data-caret aria-label="'+esc(item.label)+' — '+esc(P('subcategories','ذیلی زمرے','उप-श्रेणियाँ'))+'" aria-haspopup="true" aria-expanded="false">▾</button>'
      +'<div class="nav-menu" role="menu">'+item.subs.map(function(sub){
        return '<button role="menuitem"'+attrs(sub)+'><span class="nd"><b>'+esc(sub.label)+'</b>'
          +(sub.desc?'<small>'+esc(sub.desc)+'</small>':'')+'</span></button>';
      }).join('')+'</div>':'';
    return '<span class="nav-item'+(item.subs?' has-sub':'')+'">'
      +'<button class="nav-main'+(item.home?' nav-home':'')+'"'+attrs(item)+'>'+esc(item.label)+'</button>'+subs+'</span>';
  }).join('');
}
function ftcNorm(x){return (x||'').toString().toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
  .replace(/\u064A/g,'\u06CC').replace(/\u0643/g,'\u06A9').replace(/\u0629/g,'\u06C1')
  .replace(/\u06BE/g,'\u06C1').replace(/\u0647/g,'\u06C1').replace(/[\u0622\u0623\u0625]/g,'\u0627').replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u06CC').replace(/[\u200C\u200D]/g,' ')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function renderCards(){
  var tokens=ftcNorm(query).split(/\s+/).filter(Boolean);
  var list=STORIES.filter(function(s){
    if(s.urOnly&&LANG!=='ur')return false;
    var okCat=tokens.length||activeCat==='all'||activeCat.split(',').indexOf(s.cat)>-1;
    if(!tokens.length)return okCat;
    var hay=ftcNorm(s.id.replace(/-/g,' ')+' '+s.title.en+' '+s.title.ur+' '+s.excerpt.en+' '+s.excerpt.ur+' '+catLabel(s.cat)+' '+(s.tags?s.tags.en.join(' ')+' '+s.tags.ur.join(' '):'')+' '+(s.kind?s.kind.en+' '+s.kind.ur:''));
    return tokens.every(function(t){return hay.indexOf(t)>-1;});
  });
  if(tokens.length)list=list.slice().sort(function(a,b){
    function sc(s){var ti=ftcNorm(s.title.en+' '+s.title.ur);return tokens.reduce(function(n,t){return n+(ti.indexOf(t)>-1?2:0);},0);}
    return sc(b)-sc(a);});
  document.getElementById('storiesTitle').textContent=tokens.length?P('Search results','تلاش کے نتائج','खोज परिणाम')+' ('+list.length+')':(activeDesk?t('storiesOf')(L(activeDesk)):(activeCat==='all'?t('stories'):t('storiesOf')(catLabel(activeCat))));
  /* Compact homepage: a few articles only. Category/search views show
     more, and the rest stays one tap away (show more / all articles),
     so the homepage itself closes at the footer in 3-4 pages. */
  var filtered=(activeCat!=='all'||!!activeDesk||!!query.trim());
  var limit=storiesExpanded?list.length:(filtered?8:4);
  var pri2=['flu-a-europe-one-in-four-tests-positive','flu-europe-one-in-four-tests-positive','metr-ai-agents-hid-cheating-monitors-missed','meta-muse-video-2-image-2-launch','conspiracy-titanic','uranus'];list=pri2.map(function(id){return list.filter(function(x){return x.id===id;})[0];}).filter(Boolean).concat(list.filter(function(x){return pri2.indexOf(x.id)<0;}));var shown=list.slice(0,limit);
  document.getElementById('cards').innerHTML=shown.length?shown.map(cardHTML).join('')
    :'<div class="empty"><h3 style="margin-bottom:8px">'+esc(t('noStory'))+'</h3><p>'+esc(t('noStorySub'))+'</p></div>';
  var more=document.getElementById('storiesMore');
  if(more){
    var btn='';
    if(list.length>limit)btn='<button type="button" id="storiesShowMore">'
      +esc(P('Show more articles','مزید مضامین دکھائیں','और लेख दिखाएँ'))
      +' ('+(list.length-limit)+')</button>';
    else if(storiesExpanded&&list.length>(filtered?8:4))btn='<button type="button" id="storiesShowLess">'
      +esc(P('Show less','کم دکھائیں','कम दिखाएँ'))+'</button>';
    more.innerHTML=btn+'<a href="/'+LANG+'/">'
      +esc(P('All articles','تمام مضامین','सभी लेख'))+' '+(LANG==='ur'?'←':'→')+'</a>';
    var sm=document.getElementById('storiesShowMore');
    if(sm)sm.addEventListener('click',function(){storiesExpanded=true;renderCards();});
    var sl=document.getElementById('storiesShowLess');
    if(sl)sl.addEventListener('click',function(){storiesExpanded=false;renderCards();
      document.getElementById('stories').scrollIntoView({behavior:'smooth'});});
  }
}

function renderToday(){
  /* ftc-coverage-desk-4slots-20261218: four fixed desks (AI, Finance, Viral, History & Mysteries). Every card shows
     the newest article of its desk (daily uploads update it on their own)
     plus one older high-curiosity pick that rotates day by day, so new
     and important old stories stay in the mix together. */
  var slots=[
   {cats:['ai'],img:'assets/img/img-019.webp',
    slot:{en:'Morning Brief',ur:'صبح کی بریفنگ',hi:'सुबह की पहली खबर'},
    h:{en:'AI & Tech',ur:'اے آئی اور ٹیک',hi:'नए AI मॉडल और उनके काम'},
    icon:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/>',
    p:{en:'What launched, what it can really do, and what it costs — before the hype settles.',
       ur:'کون سا ماڈل آیا، اصل میں کیا کر سکتا ہے اور قیمت کیا ہے — شور سے پہلے سیدھی بات۔',
       hi:'कौन सा मॉडल आया, आपके काम का है या नहीं और जेब पर कितना पड़ेगा, आसान शब्दों में।'},
    picks:['meta-muse-video-2-image-2-launch','ai-gemini-titanium','ai-models','ai-open-vs-closed']},
   {cats:['conspiracy','viral'],img:'assets/img/img-006.webp',
    slot:{en:'Claim Check',ur:'دعوے کی جانچ',hi:'दोपहर का बाज़ार हाल'},
    h:{en:'Claim vs Evidence',ur:'دعویٰ بمقابلہ ثبوت',hi:'शेयर, सोना और आपकी जेब'},
    icon:'<path d="M4 19V5M4 19h16"/><path d="M7 15l4-5 3 3 5-7"/>',
    p:{en:'Big claims checked against the evidence — what is proven, what is not.',
       ur:'بڑے دعوے ثبوت کے سامنے رکھ کر جانچے جاتے ہیں — کیا ثابت ہے اور کیا نہیں۔',
       hi:'बाज़ार ऊपर-नीचे हो तो मोबाइल, नौकरी और घर के खर्च पर उसका असर कैसे आता है।'},
    picks:['whatsapp-fake-video-30-second-check','conspiracy-bermuda','chatgpt-gpt-6-3-astra-privacy-pin-video-fact-check','conspiracy-moon-landing','viral-verify']},
   {cats:['science','space','history'],img:'assets/img/img-008.webp',
    slot:{en:'Latest Stories',ur:'تازہ کہانیاں',hi:'दिन भर की वायरल चर्चा'},
    h:{en:'History & Science',ur:'تاریخ اور سائنس',hi:'वायरल खबरें और लोगों के सवाल'},
    icon:'<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8v6.4L15.2 12z"/>',
    p:{en:'Space, science and the past — told as stories, with facts first.',
       ur:'خلاء، سائنس اور ماضی — کہانی کے انداز میں، مگر حقائق پہلے۔',
       hi:'जो वीडियो और खबर सब जगह घूम रही है, पहले उसकी सच्चाई, फिर लोगों का असली सवाल।'},
    picks:['hagia-sophia-underground-tunnels-network','erra-epic-ai-recovered-120-lost-lines','colosseum-ghost-inscription-domitian','space-ocean-glint']},
   {cats:['history'],img:'assets/img/img-011.webp',
    slot:{en:'Evening Story',ur:'شام کی کہانی',hi:'शाम की रहस्य कथा'},
    h:{en:'History Stories',ur:'حیران کن تاریخ',hi:'इतिहास के अनसुलझे रहस्य'},
    icon:'<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/>',
    p:{en:'Lost cities, erased names and tunnels under famous walls — the past, told as a story.',
       ur:'گمشدہ شہر، مٹے ہوئے نام اور مشہور دیواروں کے نیچے چھپی سرنگیں — ماضی، کہانی کے انداز میں۔',
       hi:'खोए शहर, मिटाए गए नाम और पुरानी इमारतों के नीचे छिपे रास्ते — बीता कल, कहानी की तरह।'},
    picks:['pompeii','baghdad','indus','history-ai-scripts','x-egyptian-tomb']}
  ];
  var dateTxt=document.getElementById('todayDate').textContent;
  var now=new Date(),dayPct=Math.min(100,Math.max(2,Math.round((now.getHours()*60+now.getMinutes())/14.4)));
  var dayNum=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
  var sky='<div class="desk-sky" aria-hidden="true">'
    +'<span style="bottom:16%;inset-inline-start:1.5%;font-size:2.2rem">?</span>'
    +'<span style="top:12%;inset-inline-end:7%;font-size:1.7rem;animation-delay:1.2s">✦</span>'
    +'<span style="bottom:10%;inset-inline-start:46%;font-size:1.4rem;animation-delay:2.1s">✦</span>'
    +'<span style="top:44%;inset-inline-end:2.5%;font-size:2rem;animation-delay:.6s">?</span></div>';
  document.getElementById('todayDesk').innerHTML=sky
    +'<div class="today-date"><i></i><span>'+esc(dateTxt)+'</span></div>'
   +'<div class="coverage-grid">'+slots.map(function(x,si){
      var inDesk=STORIES.filter(function(s){return x.cats.indexOf(s.cat)>-1;});
      var latest=inDesk[0]||null;
      var pool=x.picks.map(byId).filter(function(s){return s&&(!latest||s.id!==latest.id);});
      if(!pool.length)pool=inDesk.slice(1,5);
      var pick=pool.length?pool[(dayNum+si*2)%pool.length]:null;
      var img=latest?latest.img:x.img;
      return '<button class="coverage-card" data-cat-tile="'+x.cats.join(',')+'"'
       +' data-desk-en="'+esc(x.h.en)+'" data-desk-ur="'+esc(x.h.ur)+'" data-desk-hi="'+esc(x.h.hi||x.h.en)+'"'
       +' aria-label="'+esc(L(x.h))+'">'
       +'<span class="cc-img"><img src="'+img+'" alt="'+esc(L(x.h))+'" loading="lazy"><span class="slot">'+esc(L(x.slot))+'</span>'
       +'<span class="cc-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+x.icon+'</svg></span></span>'
       +'<span class="cc-body"><h3>'+esc(L(x.h))+'</h3><p>'+esc(L(x.p))+'</p>'
       +(latest?'<span class="cc-latest"><b>'+P('Latest: ','تازہ مضمون: ','ताज़ा लेख: ')+'</b>'+esc(L(latest.title))+'</span>':'')
       +(pick?'<span class="cc-pick"><b>'+P('Curiosity pick: ','حیران کن انتخاب: ','आज फिर पढ़ें: ')+'</b>'+esc(L(pick.title))+'</span>':'')
       +'</span></button>';
    }).join('')+'</div>'
   +'<div class="desk-day" aria-hidden="true"><div class="dd-labels">'
   +slots.map(function(x){return '<span>'+esc(L(x.slot))+'</span>';}).join('')
   +'</div><div class="dd-track"><div class="dd-fill" style="width:'+dayPct+'%"></div></div></div>';
}
function renderHub(){
  if(!document.getElementById('hubGrid'))return;
  document.getElementById('hubGrid').innerHTML=DESK_GROUPS.map(function(g){
    var tiles=g.desks.map(function(d){
      var n=d.count&&d.cat?STORIES.filter(function(x){return x.cat===d.cat;}).length:0;
      var attrs=d.goto?' data-goto="'+d.goto+'"'
        :' data-cat-tile="'+d.cat+'" data-desk-en="'+esc(d.label.en)+'" data-desk-ur="'+esc(d.label.ur)+'" data-desk-hi="'+esc(d.label.hi||d.label.en)+'"'
         +(d.q?' data-q="'+d.q+'"':'');
      return '<button class="hub-tile"'+attrs+' aria-label="'+esc(L(d.label))+' — '+esc(t('openDesk'))+'">'
       +'<img src="'+d.img+'" alt="" loading="lazy"><span class="hb"><h3>'+esc(L(d.label))+'</h3><p>'+esc(L(d.desc))+'</p>'
       +'<span class="count">'+(n?n+' '+esc(n===1?P('story','مضمون','लेख'):t('storiesWord')):esc(t('openDesk')))+'</span></span></button>';
    }).join('');
    return '<div class="hub-group"><div class="hub-group-head"><h3>'+esc(L(g.title))+'</h3><span class="rule"></span>'
      +'<p>'+esc(L(g.intro))+'</p></div><div class="hub-grid">'+tiles+'</div></div>';
  }).join('');
}
function renderViral(){
  if(!document.getElementById('viralGrid'))return;
  var steps=[
   {h:{en:'What happened?',ur:'کیا ہوا؟'},p:{en:'The moment itself, described plainly before any opinion.',ur:'لمحہ خود، کسی رائے سے پہلے سادگی سے بیان۔'}},
   {h:{en:'Where and when?',ur:'کہاں اور کب؟'},p:{en:'Place, date and time checked against weather, language and shadows.',ur:'مقام، تاریخ اور وقت موسم، زبان اور سایوں سے پرکھے ہوئے۔'}},
   {h:{en:'Who is the source?',ur:'ماخذ کون ہے؟'},p:{en:'The first uploader, not the loudest reposter.',ur:'پہلا اپلوڈر، سب سے شور مچانے والا ری پوسٹر نہیں۔'}},
   {h:{en:'What is confirmed?',ur:'کیا تصدیق شدہ ہے؟'},p:{en:'Edits, old footage and AI signs checked; unconfirmed labelled as such.',ur:'ایڈٹس، پرانی فوٹیج اور اے آئی کی نشانیاں چیک؛ غیر تصدیق شدہ ویسا ہی لکھا ہوا۔'}},
   {h:{en:'What happens next?',ur:'آگے کیا ہوگا؟'},p:{en:'Official response, consequences and the next update to watch for.',ur:'سرکاری ردعمل، نتائج اور اگلی اپڈیٹ جس کا انتظار ہے۔'}}
  ];
  document.getElementById('viralGrid').innerHTML=cardHTML(byId('viral-verify'))
   +'<div class="check-panel"><h3>'+esc(t('checkTitle'))+'</h3><ol class="check-list">'
   +steps.map(function(x,i){return '<li><span class="step">'+(i+1)+'</span><span><b>'+esc(L(x.h))+'</b><span>'+esc(L(x.p))+'</span></span></li>';}).join('')
   +'</ol><button class="grad-btn" data-cat-tile="viral" style="margin-top:20px">'+esc(catLabel('viral'))+' — '+esc(t('openDesk'))+' '+(LANG==='ur'?'←':'→')+'</button></div>';
}


/* ---------- AI Model Atlas / Tech Giants / X Viral Desk ---------- */
var activeCompany='openai';
var LOGO_PATHS={"openai": "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", "anthropic": "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z", "google": "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z", "meta": "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z", "microsoft": "M0 0v11.408h11.408V0zm12.594 0v11.408H24V0zM0 12.594V24h11.408V12.594zm12.594 0V24H24V12.594z", "amazon": "M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 01-10.951-.577 17.88 17.88 0 01-5.43-3.35c-.1-.074-.151-.15-.151-.22 0-.047.021-.09.051-.13zm6.565-6.218c0-1.005.247-1.863.743-2.577.495-.71 1.17-1.25 2.04-1.615.796-.335 1.756-.575 2.912-.72.39-.046 1.033-.103 1.92-.174v-.37c0-.93-.105-1.558-.3-1.875-.302-.43-.78-.65-1.44-.65h-.182c-.48.046-.896.196-1.246.46-.35.27-.575.63-.675 1.096-.06.3-.206.465-.435.51l-2.52-.315c-.248-.06-.372-.18-.372-.39 0-.046.007-.09.022-.15.247-1.29.855-2.25 1.82-2.88.976-.616 2.1-.975 3.39-1.05h.54c1.65 0 2.957.434 3.888 1.29.135.15.27.3.405.48.12.165.224.314.283.45.075.134.15.33.195.57.06.254.105.42.135.51.03.104.062.3.076.615.01.313.02.493.02.553v5.28c0 .376.06.72.165 1.036.105.313.21.54.315.674l.51.674c.09.136.136.256.136.36 0 .12-.06.226-.18.314-1.2 1.05-1.86 1.62-1.963 1.71-.165.135-.375.15-.63.045a6.062 6.062 0 01-.526-.496l-.31-.347a9.391 9.391 0 01-.317-.42l-.3-.435c-.81.886-1.603 1.44-2.4 1.665-.494.15-1.093.227-1.83.227-1.11 0-2.04-.343-2.76-1.034-.72-.69-1.08-1.665-1.08-2.94l-.05-.076zm3.753-.438c0 .566.14 1.02.425 1.364.285.34.675.512 1.155.512.045 0 .106-.007.195-.02.09-.016.134-.023.166-.023.614-.16 1.08-.553 1.424-1.178.165-.28.285-.58.36-.91.09-.32.12-.59.135-.8.015-.195.015-.54.015-1.005v-.54c-.84 0-1.484.06-1.92.18-1.275.36-1.92 1.17-1.92 2.43l-.035-.02zm9.162 7.027c.03-.06.075-.11.132-.17.362-.243.714-.41 1.05-.5a8.094 8.094 0 011.612-.24c.14-.012.28 0 .41.03.65.06 1.05.168 1.172.33.063.09.099.228.099.39v.15c0 .51-.149 1.11-.424 1.8-.278.69-.664 1.248-1.156 1.68-.073.06-.14.09-.197.09-.03 0-.06 0-.09-.012-.09-.044-.107-.12-.064-.24.54-1.26.806-2.143.806-2.64 0-.15-.03-.27-.087-.344-.145-.166-.55-.257-1.224-.257-.243 0-.533.016-.87.046-.363.045-.7.09-1 .135-.09 0-.148-.014-.18-.044-.03-.03-.036-.047-.02-.077 0-.017.006-.03.02-.063v-.06z", "xai": "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z", "deepseek": "M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45", "qwen": "M23.919 14.545 20.817 9.17l1.47-2.544a.56.56 0 0 0 0-.566l-1.633-2.83a.57.57 0 0 0-.49-.283h-6.207L12.487.402a.57.57 0 0 0-.49-.284H8.732a.56.56 0 0 0-.49.284L5.139 5.775h-2.94a.56.56 0 0 0-.49.284L.077 8.887a.56.56 0 0 0 0 .567L3.18 14.83l-1.47 2.545a.56.56 0 0 0 0 .566l1.634 2.83a.57.57 0 0 0 .49.283h6.205l1.47 2.545a.57.57 0 0 0 .49.284h3.266a.57.57 0 0 0 .49-.284l3.104-5.375h2.94a.57.57 0 0 0 .49-.283l1.634-2.828a.55.55 0 0 0-.004-.568M8.733.686l1.634 2.828-1.634 2.828H21.8L20.164 9.17H7.425L5.63 6.06Zm1.306 19.801-6.205-.002 1.634-2.83h3.265L2.201 6.344h3.267q3.182 5.517 6.367 11.032zm10.124-5.66L18.53 12l-6.532 11.315-1.634-2.83c2.129-3.673 4.25-7.351 6.373-11.028h3.592l3.102 5.374z", "mistral": "M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z", "moonshot": "m1.053 16.91 9.538 2.55a21 20.981 0 0 0 .06 2.031l5.956 1.592a12 11.99 0 0 1-15.554-6.172m-1.02-5.79 11.352 3.035a21 20.981 0 0 0-.469 2.01l10.817 2.89a12 11.99 0 0 1-1.845 2.004L.658 15.918a12 11.99 0 0 1-.625-4.796m1.593-5.146L13.573 9.17a21 20.981 0 0 0-1.01 1.874l11.297 3.02a21 20.981 0 0 1-.67 2.362l-11.55-3.087L.125 10.26a12 11.99 0 0 1 1.499-4.285ZM6.067 1.58l11.285 3.016a21 20.981 0 0 0-1.688 1.719l7.824 2.091a21 20.981 0 0 1 .513 2.664L2.107 5.218a12 11.99 0 0 1 3.96-3.638M21.68 4.866 7.222 1.003A12 11.99 0 0 1 21.68 4.866", "minimax": "M11.43 3.92a.86.86 0 1 0-1.718 0v14.236a1.999 1.999 0 0 1-3.997 0V9.022a.86.86 0 1 0-1.718 0v3.87a1.999 1.999 0 0 1-3.997 0V11.49a.57.57 0 0 1 1.139 0v1.404a.86.86 0 0 0 1.719 0V9.022a1.999 1.999 0 0 1 3.997 0v9.134a.86.86 0 0 0 1.719 0V3.92a1.998 1.998 0 1 1 3.996 0v11.788a.57.57 0 1 1-1.139 0zm10.572 3.105a2 2 0 0 0-1.999 1.997v7.63a.86.86 0 0 1-1.718 0V3.923a1.999 1.999 0 0 0-3.997 0v16.16a.86.86 0 0 1-1.719 0V18.08a.57.57 0 1 0-1.138 0v2a1.998 1.998 0 0 0 3.996 0V3.92a.86.86 0 0 1 1.719 0v12.73a1.999 1.999 0 0 0 3.996 0V9.023a.86.86 0 1 1 1.72 0v6.686a.57.57 0 0 0 1.138 0V9.022a2 2 0 0 0-1.998-1.997", "apple": "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701", "nvidia": "M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z", "huawei": "M3.67 6.14S1.82 7.91 1.72 9.78v.35c.08 1.51 1.22 2.4 1.22 2.4 1.83 1.79 6.26 4.04 7.3 4.55 0 0 .06.03.1-.01l.02-.04v-.04C7.52 10.8 3.67 6.14 3.67 6.14zM9.65 18.6c-.02-.08-.1-.08-.1-.08l-7.38.26c.8 1.43 2.15 2.53 3.56 2.2.96-.25 3.16-1.78 3.88-2.3.06-.05.04-.09.04-.09zm.08-.78C6.49 15.63.21 12.28.21 12.28c-.15.46-.2.9-.21 1.3v.07c0 1.07.4 1.82.4 1.82.8 1.69 2.34 2.2 2.34 2.2.7.3 1.4.31 1.4.31.12.02 4.4 0 5.54 0 .05 0 .08-.05.08-.05v-.06c0-.03-.03-.05-.03-.05zM9.06 3.19a3.42 3.42 0 00-2.57 3.15v.41c.03.6.16 1.05.16 1.05.66 2.9 3.86 7.65 4.55 8.65.05.05.1.03.1.03a.1.1 0 00.06-.1c1.06-10.6-1.11-13.42-1.11-13.42-.32.02-1.19.23-1.19.23zm8.299 2.27s-.49-1.8-2.44-2.28c0 0-.57-.14-1.17-.22 0 0-2.18 2.81-1.12 13.43.01.07.06.08.06.08.07.03.1-.03.1-.03.72-1.03 3.9-5.76 4.55-8.64 0 0 .36-1.4.02-2.34zm-2.92 13.07s-.07 0-.09.05c0 0-.01.07.03.1.7.51 2.85 2 3.88 2.3 0 0 .16.05.43.06h.14c.69-.02 1.9-.37 3-2.26l-7.4-.25zm7.83-8.41c.14-2.06-1.94-3.97-1.94-3.98 0 0-3.85 4.66-6.67 10.8 0 0-.03.08.02.13l.04.01h.06c1.06-.53 5.46-2.77 7.28-4.54 0 0 1.15-.93 1.21-2.42zm1.52 2.14s-6.28 3.37-9.52 5.55c0 0-.05.04-.03.11 0 0 .03.06.07.06 1.16 0 5.56 0 5.67-.02 0 0 .57-.02 1.27-.29 0 0 1.56-.5 2.37-2.27 0 0 .73-1.45.17-3.14z", "alibaba": "M14.391 16.22c-.963.044-.865-.459-.302-1.234 1.32-1.768 3.82-4.236 3.906-5.982.151-2.283-2.143-3.026-4.501-3.004-1.645.022-3.344.492-4.501.906C5 8.315 2.489 10.576.909 13.076-.768 15.554-.216 17.923 3.322 18c2.716-.109 4.48-.862 6.32-1.802.01 0-5.086 1.453-6.958.383l-.008-.002c-.193-.11-.404-.264-.457-.683-.012-.885 1.46-1.802 2.283-2.097v-1.533a5.374 5.374 0 0 0 1.955.366 5.378 5.378 0 0 0 3.472-1.265c.037.13.056.278.044.447h.371c.048-.394-.172-.706-.172-.706-.333-.529-.915-.52-.915-.52s.315.137.529.466a4.953 4.953 0 0 1-4.665.932l1.21-1.2-.336-.874c2.435-.852 4.48-1.507 7.812-2.085l-.746-.624.389-.24c2.01.568 3.325.985 3.253 2.051a2.672 2.672 0 0 1-.202.611c-.584 1.158-2.326 3.09-3.029 3.898-.465.535-.92 1.06-1.245 1.562-.335.503-.54.971-.551 1.42.043 3.504 10.334-1.64 12.324-3.003-2.943 1.266-6.113 2.489-9.609 2.718Z", "bytedance": "M19.8772 1.4685L24 2.5326v18.9426l-4.1228 1.0563V1.4685zm-13.3481 9.428l4.115 1.0641v8.9786l-4.115 1.0642v-11.107zM0 2.572l4.115 1.0642v16.7354L0 21.428V2.572zm17.4553 5.6205v11.107l-4.1228-1.0642V9.2568l4.1228-1.0642z","zai":"M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"};
var LOGO_COLORS={"openai": "#000000", "anthropic": "#c15f3c", "google": "#4285f4", "meta": "#0082fb", "microsoft": "#00a4ef", "amazon": "#ff9900", "xai": "#000000", "deepseek": "#4d6bfe", "qwen": "#6c3ce9", "mistral": "#fa520f", "moonshot": "#111827", "minimax": "#e11d48", "apple": "#111111", "nvidia": "#76b900", "huawei": "#cf0a2c", "alibaba": "#ff6a00", "bytedance": "#111827"};
function logoMark(co){
  var d=LOGO_PATHS[co.id];
  if(d){
    var inner;
    if(co.id==='microsoft'){
      inner='<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><rect x="1" y="1" width="10.4" height="10.4" fill="#f25022"/><rect x="12.6" y="1" width="10.4" height="10.4" fill="#7fba00"/><rect x="1" y="12.6" width="10.4" height="10.4" fill="#00a4ef"/><rect x="12.6" y="12.6" width="10.4" height="10.4" fill="#ffb900"/></svg>';
    }else if(co.id==='zai'){
      inner='<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><rect width="24" height="24" rx="5.4" fill="#0A0A0A"/><g transform="translate(4.2 4.2) scale(0.65)"><path fill="#fff" fill-rule="evenodd" d="'+d+'"/></g></svg>';
    }else{
      inner='<svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="'+(LOGO_COLORS[co.id]||'#111')+'" d="'+d+'"/></svg>';
    }
    return '<span class="logo-mark keep-latin" dir="ltr" style="background:#ffffff;border:1px solid var(--line)" role="img" aria-label="'+esc(co.name)+' logo">'+inner+'</span>';
  }
  return '<span class="logo-mark keep-latin" dir="ltr" style="background:'+co.bg+';color:#fff" role="img" aria-label="'+esc(co.name)+' logo">'+co.mark+'</span>';
}
function renderAtlas(){
  if(!document.getElementById('companyGrid'))return;
  var ur=LANG==='ur';
  document.getElementById('atlasNote').innerHTML='<span><b>'+(P('Snapshot: December 2026.','اسنیپ شاٹ: دسمبر 2026ء۔',"झलक: दिसंबर 2026।"))+'</b> '
   +(P('Models, prices (per million tokens, in / out) and tiers checked 14–15 December 2026. This atlas updates with every launch — company claims, user feedback and the prospective are reviewed on the Launch Desk below.','ماڈلز، قیمتیں (فی دس لاکھ ٹوکن، اندر / باہر) اور درجے 14–15 دسمبر 2026ء کو جانچے گئے۔ ہر نئی لانچ پر یہ اٹلس تازہ ہوگا — کمپنی کے دعوے، صارفین کی رائے اور مستقبل کا جائزہ نیچے لانچ ڈیسک میں۔',"मॉडल, कीमतें (प्रति मिलियन टोकन, इन/आउट) और स्तरों की जांच 14-15 दिसंबर 2026 को की गई। यह एटलस हर लॉन्च के साथ अपडेट होता है - कंपनी के दावे, उपयोगकर्ता प्रतिक्रिया और संभावित की समीक्षा नीचे लॉन्च डेस्क पर की जाती है।"))
   +'</span><a href="https://www.masterthemesh.com/solo/blog/ai-models-december-2026/" target="_blank" rel="noopener">'+(P('Source: December 2026 model reference','ماخذ: دسمبر 2026ء ماڈل حوالہ',"स्रोत: दिसंबर 2026 मॉडल संदर्भ"))+'</a>';
  document.getElementById('companyGrid').innerHTML=AI_COMPANIES.map(function(co){
    return '<button class="company-btn'+(co.id===activeCompany?' active':'')+'" data-company="'+co.id+'" aria-pressed="'+(co.id===activeCompany)+'">'
     +logoMark(co)+'<span class="co-name keep-latin" dir="ltr">'+esc(co.name)+'</span>'
     +'<span class="co-meta">'+esc(L(co.country))+' · '+co.models.length+' '+P(co.models.length===1?'model':'models','ماڈل','मॉडल')+'</span></button>';
  }).join('');
  var co=AI_COMPANIES.filter(function(x){return x.id===activeCompany;})[0]||AI_COMPANIES[0];
  document.getElementById('companyDetail').innerHTML=
    '<div class="co-head">'+logoMark(co)+'<div><h3 class="keep-latin" dir="ltr">'+esc(co.name)+'</h3>'
   +'<p class="co-tag">'+esc(L(co.tag))+'</p></div>'
   +'<span class="co-count">'+co.models.length+' '+P(co.models.length===1?'current model':'current models','موجودہ ماڈل','वर्तमान मॉडल')+'</span></div>'
   +'<div class="model-grid">'+co.models.map(function(m){
      return '<article class="model-card"><h4 class="keep-latin" dir="ltr">'+esc(m.name)+'</h4>'
       +'<div class="model-meta"><span>'+esc(L(TIERS[m.tier]))+'</span><span dir="ltr">'+esc(LANG==='hi'&&HI_TEXT[m.meta]?HI_TEXT[m.meta]:(LANG==='ur'&&UR_META_TEXT[m.meta]?UR_META_TEXT[m.meta]:m.meta))+'</span></div>'
       +'<div><div class="lbl">'+(P('Real capabilities','اصل صلاحیتیں',"असली क्षमताएँ"))+'</div><p>'+esc(L(m.cap))+'</p></div>'
       +'<div><div class="lbl">'+(P('Real use-case solution','اصل استعمال / حل',"असली उपयोग का समाधान"))+'</div><p>'+esc(L(m.use))+'</p></div>'
       +(m.articleId?'<button class="grad-btn model-article-btn" data-open="'+m.articleId+'">'+(P('Full article on this model','اس ماڈل کا مکمل مضمون',"इस मॉडल पर पूरा लेख"))+' '+(ur?'←':'→')+'</button>':'')
       +'</article>';
    }).join('')+'</div>';
  var cols=[
   {h:P('1 · Company Claims','1 · کمپنی کے دعوے',"1 · कंपनी के दावे"),
    items:P(['Latest example: GPT-6.3 Astra (11 Dec 2026) — OpenAI’s new flagship at the previous Astra’s price.','The claim: native audio and video understanding, steadier on long agent work.','We quote the claim exactly and name the source — the company’s words, not our confirmation.'],['تازہ مثال: جی پی ٹی 6.3 آسٹرا (11 دسمبر 2026ء) — اوپن اے آئی کا نیا فلیگ شپ، قیمت پچھلے آسٹرا جیسی۔','دعویٰ: آڈیو اور ویڈیو سیدھا سمجھتا ہے، لمبے ایجنٹ کام میں زیادہ مستحکم ہے۔','ہم دعویٰ لفظ بہ لفظ لکھتے ہیں اور ماخذ دیتے ہیں — کمپنی کی زبان، ہماری تصدیق نہیں۔'],["नवीनतम उदाहरण: जीपीटी-6.3 एस्ट्रा (11 दिसंबर 2026) - पिछले एस्ट्रा की कीमत पर ओपनएआई का नया फ्लैगशिप।", "दावा: आवाज़ और वीडियो सीधे समझना, लंबे एजेंट के काम पर स्थिर।", "हम दावे को सटीक रूप से उद्धृत करते हैं और स्रोत का नाम देते हैं - कंपनी के शब्द, हमारी पुष्टि नहीं।"])},
   {h:P('2 · User Feedback','2 · صارفین کی رائے',"2 · उपयोगकर्ताओं की राय"),
    items:P(['Developers: holds a plan together better on long jobs, wanders off less.','The complaint: the price did not move — still flagship money for students and small shops.','We collect real user reports at 72 hours and again at 7 days, then update the review.'],['ڈویلپر: لمبے کام میں منصوبہ بہتر جوڑے رکھتا ہے، بھٹکنا کم ہوا۔','شکایت: قیمت نہیں گھٹی — طالب علم اور چھوٹی دکان کے لیے اب بھی فلیگ شپ پیسہ۔','ہم لانچ کے 72 گھنٹے اور پھر 7 دن بعد اصل صارف رپورٹیں جمع کر کے جائزہ تازہ کرتے ہیں۔'],["डेवलपर्स: लंबी नौकरियों पर योजना को बेहतर ढंग से बनाए रखता है, भटकता कम है।", "शिकायत: कीमत में कोई बढ़ोतरी नहीं हुई - अभी भी छात्रों और छोटी दुकानों के लिए प्रमुख पैसा है।", "हम 72 घंटों में और फिर 7 दिनों में वास्तविक उपयोगकर्ता रिपोर्ट एकत्र करते हैं, फिर समीक्षा को अपडेट करते हैं।"])},
   {h:P('3 · The Prospective','3 · مستقبل کا جائزہ',"3 · आगे का अनुमान"),
    items:P(['Claude Fable 5.2 still leads the index — expect an answer within weeks.','Native audio/video takes AI to people who do not type: the mechanic, the grandmother, the farmer.','Watch the price war and Urdu performance, not only benchmarks.'],['کلاڈ فیبل 5.2 اب بھی انڈیکس پر آگے ہے — ہفتوں میں جواب متوقع ہے۔','آڈیو/ویڈیو کی سمجھ اے آئی کو ان لوگوں تک لے جاتی ہے جو ٹائپ نہیں کرتے: مکینک، دادی، کسان۔','دیکھنے کی چیز: قیمت کی جنگ اور اردو کی کارکردگی، صرف بینچ مارک نہیں۔'],["क्लाउड फैबल 5.2 अभी भी सूचकांक में सबसे आगे है - कुछ हफ्तों के भीतर उत्तर की उम्मीद करें।", "मूल ऑडियो/वीडियो एआई को उन लोगों तक ले जाता है जो टाइप नहीं करते: मैकेनिक, दादी, किसान।", "केवल बेंचमार्क ही नहीं, कीमतों की जंग और उर्दू में प्रदर्शन भी देखें।"])}
  ];
  document.getElementById('launchDesk').innerHTML=
    '<h3>'+(P('Launch Desk — Every New Model, in Three Parts','لانچ ڈیسک — ہر نیا ماڈل، تین حصوں میں',"लॉन्च डेस्क — हर नया मॉडल, तीन भागों में"))+'</h3>'
   +'<p class="ld-sub">'+(P('Whenever a new model arrives, our coverage asks the same three questions. Not just the announcement, not just the excitement — the claim, the real use, and the road ahead.','جب بھی کوئی نیا ماڈل آئے، ہماری کوریج یہی تین سوال پوچھتی ہے۔ نہ صرف اعلان، نہ صرف جوش — دعویٰ، اصل استعمال، اور آگے کا راستہ۔',"जब भी कोई नया मॉडल आता है, हमारा कवरेज वही तीन प्रश्न पूछता है। सिर्फ घोषणा नहीं, सिर्फ उत्साह नहीं - दावा, वास्तविक उपयोग और आगे की राह।"))+'</p>'
   +'<div class="launch-grid">'+cols.map(function(c,i){
      return '<div class="launch-col"><div class="step">'+(i+1)+'</div><h4>'+esc(c.h)+'</h4><ul>'
       +c.items.map(function(x){return '<li><span>'+esc(x)+'</span></li>';}).join('')+'</ul></div>';
    }).join('')+'</div>'
   +'<div class="verdict-strip"><b>'+(P('Our verdict:','ہمارا فیصلہ:',"हमारा निर्णय:"))+'</b> '
   +(P('Astra is a genuine step, not a revolution. For most people the cheaper Sol remains the sensible default. Read the full article in the AI category above.','آسٹرا اصل قدم ہے، انقلاب نہیں۔ زیادہ تر لوگوں کے لیے سستا سول اب بھی سمجھدار ڈیفالٹ ہے۔ مکمل مضمون اوپر اے آئی زمرے میں پڑھیں۔',"एस्ट्रा एक वास्तविक कदम है, क्रांति नहीं। अधिकांश लोगों के लिए सस्ता सोल समझदारी भरा डिफॉल्ट बना हुआ है। उपरोक्त एआई श्रेणी में पूरा लेख पढ़ें।"))
   +' <button class="grad-btn" data-open="ai-astra-launch" style="margin-inline-start:10px">'+(P('Full launch article','مکمل لانچ مضمون',"पूरा लॉन्च लेख"))+' '+(ur?'←':'→')+'</button></div>';
}
function renderGiants(){
  if(!document.getElementById('giantsGrid'))return;
  var ur=LANG==='ur';
  document.getElementById('giantsGrid').innerHTML=GIANTS.map(function(g){
    return '<article class="giant-card"><div class="giant-head">'+logoMark(g)
     +'<div><h3 class="keep-latin" dir="ltr">'+esc(g.name)+'</h3><div class="founded">'+esc(L(g.founded))+'</div></div></div>'
     +'<div class="giant-row"><span class="gl">'+(P('How it started','آغاز کیسے ہوا',"शुरुआत कैसे हुई"))+'</span><p>'+esc(L(g.started))+'</p></div>'
     +'<div class="giant-row"><span class="gl">'+(P('What it achieved','کیا حاصل کیا',"क्या हासिल किया"))+'</span><p>'+esc(L(g.achieved))+'</p></div>'
     +'<div class="giant-row"><span class="gl">'+(P('In the pipeline now','پائپ لائن میں اب',"अब योजना में"))+'</span><p>'+esc(L(g.pipeline))+'</p></div></article>';
  }).join('');
  document.getElementById('racePanel').innerHTML=
    '<h3>'+(P('Global Competition: America vs China — Total, Simple Clarification','عالمی مقابلہ: امریکا بمقابلہ چین — مکمل، سادہ وضاحت',"वैश्विक प्रतिस्पर्धा: अमेरिका बनाम चीन - संपूर्ण, सरल स्पष्टीकरण"))+'</h3>'
   +'<p class="rp-sub">'+(P('There is no single winner. America leads where capital and chips matter; China leads where scale, power and manufacturing matter. The scorecard, input by input — December 2026.','کوئی ایک فاتح نہیں۔ امریکا وہاں آگے ہے جہاں سرمایہ اور چپس اہم ہیں؛ چین وہاں جہاں پیمانہ، بجلی اور تیاری اہم ہے۔ اسکور کارڈ، جز بہ جز — دسمبر 2026ء۔',"कोई एक विजेता नहीं है. जहां पूंजी और चिप्स मायने रखते हैं वहां अमेरिका अग्रणी है; जहां पैमाने, शक्ति और विनिर्माण मायने रखते हैं वहां चीन अग्रणी है। स्कोरकार्ड, इनपुट दर इनपुट - दिसंबर 2026।"))+'</p>'
   +'<div class="race-rows">'+RACE_ROWS.map(function(r){
      return '<div class="race-row"><span class="rr-area">'+esc(L(r.area))+'</span>'
       +'<span><span class="race-lead '+r.lead+'">'+esc(L(r.leadTxt))+'</span></span><p>'+esc(L(r.p))+'</p></div>';
    }).join('')+'</div>'
   +'<div class="race-verdict"><b>'+(P('Simple summary:','سادہ خلاصہ:',"सरल सार:"))+'</b> '
   +(P('America has chips waiting for power; China has power waiting for chips. For countries like Pakistan the real question is which model stack to build on — American closed, Chinese open, or a careful mixture.','امریکا کے پاس چپس ہیں جو بجلی کے منتظر ہیں؛ چین کے پاس بجلی ہے جو چپس کی منتظر ہے۔ پاکستان جیسے ممالک کے لیے اصل سوال یہ ہے کس ماڈل ڈھیر پر تعمیر ہو — امریکی بند، چینی کھلا، یا محتاط آمیزہ۔',"अमेरिका के पास चिप्स हैं जो बिजली की प्रतीक्षा कर रहे हैं; चीन के पास चिप्स के इंतजार में ताकत है. पाकिस्तान जैसे देशों के लिए असली सवाल यह है कि किस मॉडल स्टैक का निर्माण किया जाए - अमेरिकी बंद, चीनी खुला, या सावधानीपूर्वक मिश्रण।"))
   +' <a href="http://lightbridge.ai/research/state-of-the-ai-race-2026" target="_blank" rel="noopener" style="font-weight:900;text-decoration:underline">'+(P('Source: December 2026 scorecard','ماخذ: دسمبر 2026ء اسکور کارڈ',"स्रोत: दिसंबर 2026 स्कोरकार्ड"))+'</a>'
   +' <button class="grad-btn" data-open="giants-us-china" style="margin-inline-start:10px">'+(P('Full article','مکمل مضمون',"पूरा लेख"))+' '+(ur?'←':'→')+'</button></div>';
  document.getElementById('giantsBeats').innerHTML=GIANTS_BEATS.map(function(b){
    return '<article class="beat-card"><h4>'+esc(L(b.h))+'</h4><p>'+esc(L(b.p))+'</p></article>';
  }).join('');
}
function renderXDesk(){
  if(!document.getElementById('xDesk'))return;
  var ur=LANG==='ur';
  var statusTxt={confirmed:P('Confirmed','تصدیق شدہ',"पुष्टि हुई"),developing:P('Developing','جاری / غیر حتمی',"जारी / अंतिम नहीं")};
  document.getElementById('xDesk').innerHTML=
    '<div class="x-head"><span class="x-badge keep-latin" dir="ltr">𝕏</span>'
   +'<h3>'+(P('Trending on X — Global Viral Moments','ایکس پر رجحان — عالمی وائرل لمحات',"एक्स पर चर्चा में — दुनिया भर के वायरल पल"))+'</h3>'
   +'<p>'+(P('Snapshot: 15 December 2026. Every trend below opens our own full article — what actually happened, why it is trending, the background, and our analysis. Tap any card to read.','اسنیپ شاٹ: 15 دسمبر 2026ء۔ نیچے ہر رجحان ہمارا اپنا مکمل مضمون کھولتا ہے — اصل میں ہوا کیا، رجحان کیوں بنا، پس منظر کیا ہے، اور ہمارا تجزیہ۔ پڑھنے کے لیے کسی بھی کارڈ پر دبائیں۔',"झलक: 15 दिसंबर 2026। नीचे हर ट्रेंड हमारा अपना पूरा लेख खोलता है — असल में हुआ क्या, चर्चा क्यों बनी, पृष्ठभूमि क्या है, और हमारा विश्लेषण। पढ़ने के लिए किसी भी कार्ड को दबाइए।"))+'</p></div>'
   +'<div class="x-grid">'+X_TRENDS.map(function(x){
       var art=byId(x.articleId);
       return '<button class="x-card" data-open="'+x.articleId+'" aria-label="'+esc(L(x.title))+'"><span class="x-pic"><img src="'+x.img+'" alt="'+esc(L(x.alt))+'" loading="lazy">'
       +'<span class="x-top"><span class="x-niche">'+esc(catLabel(x.niche))+'</span>'
       +'<span class="x-status '+(x.status==='confirmed'?'confirmed':'')+'">'+esc(statusTxt[x.status])+'</span></span></span>'
       +'<div class="x-body"><h4>'+esc(L(x.title))+'</h4><p>'+esc(L(x.why))+'</p>'
        +'<div class="x-verify"><b>'+(P('Our verification:','ہماری تصدیق:',"हमारी जाँच:"))+'</b> '+esc(L(x.verify))+'</div>'
        +'<span class="x-read"><span>'+esc(P('Read the full story','مکمل مضمون پڑھیں',"पूरा लेख पढ़ें"))+' '+(ur?'←':'→')+'</span><span class="x-mins">'+(art?art.mins:5)+' '+esc(t('minRead'))+'</span></span></div></button>';
    }).join('')+'</div>'
   +'<div class="niche-watch"><h4>'+(P('What the Viral Desk Watches in Every Niche','ہر زمرے میں وائرل ڈیسک کیا دیکھتا ہے',"वायरल डेस्क हर विषय में क्या देखता है"))+'</h4>'
   +'<div class="niche-grid">'+NICHE_WATCH.map(function(n){
      return '<button class="niche-cell" data-cat-tile="'+n.cat+'"><b>'+esc(catLabel(n.cat))+'</b><span>'+esc(L(n.p))+'</span></button>';
    }).join('')+'</div></div>';
}

function renderTicker(){var t=document.querySelector('.ticker');if(t)t.remove();}
/* Most Read rotates every 30s (home sidebar + reader sidebar) so
   curiosity articles keep surfacing while the reader reads, even
   without scrolling. Pauses on hover/focus and when the tab hides. */
var MR_TOP=['meta-muse-video-2-image-2-launch','ai-models','hagia-sophia-underground-tunnels-network','conspiracy-bermuda','baghdad'];
var MR_MS=30000,mrOffset=0,mrTimer=null,mrStart=0,mrRemain=MR_MS,mrPauseReasons={};
function mrPool(excludeId){
  var seen={},pool=[];
  MR_TOP.forEach(function(id){var s=byId(id);if(s&&s.img&&s.id!==excludeId&&!seen[s.id]){seen[s.id]=1;pool.push(s);}});
  var byCat={};
  STORIES.forEach(function(s){
    if(!s.img||!s.title||seen[s.id]||s.id===excludeId)return;
    if(s.kind&&s.kind.en&&s.kind.en.indexOf('Model Guide')===0)return;
    (byCat[s.cat]=byCat[s.cat]||[]).push(s);
  });
  var cats=Object.keys(byCat),added=true;
  while(added){added=false;cats.forEach(function(c){if(byCat[c].length){pool.push(byCat[c].shift());added=true;}});}
  return pool;
}
function mrItem(s,i){
  return '<li style="animation-delay:'+(i*70)+'ms"><button data-open="'+s.id+'">'
    +'<span class="thumb"><img src="'+imgFor(s)+'" alt="" loading="lazy"><span class="num">'+(i+1)+'</span></span>'
    +'<span class="mr-meta"><span class="c">'+esc(catLabel(s.cat))+'</span><span class="t">'+esc(L(s.title))+'</span></span>'
    +'</button></li>';
}
function mrPaint(){
  [['ranked',null],['rankedReader',openStoryId]].forEach(function(pair){
    var el=document.getElementById(pair[0]);if(!el)return;
    var pool=mrPool(pair[1]);if(!pool.length)return;
    var items=[];
    for(var i=0;i<Math.min(5,pool.length);i++)items.push(pool[(mrOffset+i)%pool.length]);
    el.innerHTML=items.map(mrItem).join('');
  });
}
function mrProgress(ms){
  var from=Math.max(0,(1-ms/MR_MS)*100);
  document.querySelectorAll('.mr-progress span').forEach(function(sp){
    sp.style.transition='none';sp.style.width=from+'%';
    void sp.offsetWidth;
    sp.style.transition='width '+ms+'ms linear';sp.style.width='100%';
  });
}
function mrSchedule(ms){
  clearTimeout(mrTimer);mrRemain=ms;mrStart=Date.now();
  mrTimer=setTimeout(mrAdvance,ms);mrProgress(ms);
}
function mrAdvance(){
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lists=document.querySelectorAll('.ranked');
  lists.forEach(function(el){el.classList.add('mr-out');});
  setTimeout(function(){
    mrOffset+=5;mrPaint();
    lists.forEach(function(el){el.classList.remove('mr-out');});
  },reduced?0:420);
  mrSchedule(MR_MS);
}
function mrPause(reason){
  if(mrPauseReasons[reason])return;
  var first=!Object.keys(mrPauseReasons).length;
  mrPauseReasons[reason]=1;
  if(!first)return;
  clearTimeout(mrTimer);
  mrRemain=Math.max(800,mrRemain-(Date.now()-mrStart));
  document.querySelectorAll('.mr-progress span').forEach(function(sp){
    var w=getComputedStyle(sp).width;
    sp.style.transition='none';sp.style.width=w;
  });
}
function mrResume(reason){
  if(!mrPauseReasons[reason])return;
  delete mrPauseReasons[reason];
  if(!Object.keys(mrPauseReasons).length)mrSchedule(mrRemain);
}
document.querySelectorAll('.most-read-panel').forEach(function(p){
  p.addEventListener('mouseenter',function(){mrPause('hover');});
  p.addEventListener('mouseleave',function(){mrResume('hover');});
  p.addEventListener('focusin',function(){mrPause('focus');});
  p.addEventListener('focusout',function(){mrResume('focus');});
});
document.addEventListener('visibilitychange',function(){
  if(document.hidden)mrPause('hidden');else mrResume('hidden');
});
function renderRanked(){
  mrPaint();
  if(!Object.keys(mrPauseReasons).length)mrSchedule(MR_MS);
}
function vidCat(k){
  var m={ai:P('AI & New Models','اے آئی اور نئے ماڈلز','एआई और नए मॉडल'),
    history:P('History','تاریخ','इतिहास'),
    space:P('NASA & Space Discoveries','ناسا اور خلائی دریافتیں','नासा और अंतरिक्ष की खोजें'),
    wonder:P('Wonder','حیرت انگیز','अचरज')};
  return m[k]||catLabel(k);
}
/* YouTube section: only three videos across at a time; every 30s the
   row shuffles to the next three so all documentaries and Shorts take
   turns without the section taking a whole page. Pauses on hover,
   focus and when the tab is hidden. */
var VD_MS=30000,vdOffset=0,vdTimer=null,vdStart=0,vdRemain=VD_MS,vdPauseReasons={},vdPool=[];
function vdBuild(){
  var play='<span class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  var docs=[
    {id:'pompeii',img:'assets/img/img-047.webp',dur:'15:46',feat:true},
    {id:'ai',img:'assets/img/img-048.webp',dur:'20:18'},
    {id:'mars',img:'assets/img/img-049.webp',dur:'18:53'},
    {id:'baghdad',img:'assets/img/img-050.webp',dur:'7:35'},
    {id:'ufo',img:'assets/img/img-051.webp',dur:'12:52'},
    {id:'voyager',img:'assets/img/img-052.webp',dur:'6:23'},
    {cat:'wonder',img:'assets/img/img-053.webp',dur:'7:24',
     url:'https://www.youtube.com/watch?v=SAnnAdTJHwE',
     title:{en:'The World’s Longest Straight Sailing Line — 32,090 km From Pakistan to Russia',
            ur:'پاکستان سے روس تک سمندر کا سیدھا راستہ — 32,090 کلومیٹر، بغیر خشکی کو چھوئے',
            hi:'पाकिस्तान से रूस तक समुद्र का सीधा रास्ता — 32,090 किलोमीटर, बिना ज़मीन छुए'},
     alt:{en:'A straight sailing line across the ocean from Pakistan to Russia',
          ur:'پاکستان سے روس تک سمندر میں سیدھی لکیر',
          hi:'पाकिस्तान से रूस तक समुद्र में सीधी रेखा'}}
  ];
  var shorts=[
    {img:'assets/img/img-054.webp',dur:'0:48',url:'https://www.youtube.com/shorts/CcmYPl_3pOE',
     title:{en:'Baghdad Fell in Just 13 Days — A Trip Back to 1258',
            ur:'بغداد صرف 13 دن میں گر گیا — 1258ء کا سفر',
            hi:'बग़दाद सिर्फ़ 13 दिनों में गिर गया — 1258 की यात्रा'}},
    {img:'assets/img/img-055.webp',dur:'0:56',url:'https://www.youtube.com/shorts/qY994-2gBXQ',
     title:{en:'The Pentagon Opened 43 Secret UFO Files — A 70-Year Lock Breaks',
            ur:'پینٹاگون نے 43 خفیہ یو ایف او فائلیں کھول دیں — 70 سال کا تالا ٹوٹ گیا',
            hi:'पेंटागन ने 43 गुप्त यूएफ़ओ फ़ाइलें खोल दीं — 70 साल का ताला टूट गया'}},
    {img:'assets/img/img-056.webp',dur:'1:23',url:'https://www.youtube.com/shorts/zfuJ_DI8df0',
     title:{en:'OpenAI Agents Escaped the Sandbox — 1,200 Agents, 70,000 Messages',
            ur:'اوپن اے آئی کے ایجنٹ سینڈ باکس سے نکل بھاگے — 1,200 ایجنٹ، 70,000 پیغامات',
            hi:'ओपनएआई के एजेंट सैंडबॉक्स से निकल भागे — 1,200 एजेंट, 70,000 संदेश'}},
    {img:'assets/img/img-057.webp',dur:'2:59',url:'https://www.youtube.com/shorts/0xOeg2IM5ak',
     title:{en:'Which Planet Is the Biggest? All 8 Planets Beside Earth',
            ur:'سب سے بڑا سیارہ کون سا ہے؟ زمین کے ساتھ آٹھوں سیارے',
            hi:'सबसे बड़ा ग्रह कौन सा है? पृथ्वी के साथ आठों ग्रह'}},
    {img:'assets/img/img-058.webp',dur:'1:06',url:'https://www.youtube.com/shorts/Zk2y9Xqw9eM',
     title:{en:'Jupiter Saved Earth From a Comet — The 1994 Impact',
            ur:'مشتری نے زمین کو دم دار ستارے سے بچایا — 1994ء کا ٹکراؤ',
            hi:'बृहस्पति ने पृथ्वी को धूमकेतु से बचाया — 1994 की टक्कर'}}
  ];
  vdPool=docs.map(function(v){
    var st=v.id?byId(v.id):null;
    return {img:v.img,dur:v.dur,url:st?st.video:v.url,
      cat:vidCat(st?st.cat:v.cat)+' · '+P('YouTube','یوٹیوب','यूट्यूब'),
      title:st?L(st.title):L(v.title),alt:st?L(st.alt):L(v.alt),play:play};
  }).concat(shorts.map(function(v){
    return {img:v.img,dur:v.dur,url:v.url,cat:'Shorts · '+P('YouTube','یوٹیوب','यूट्यूब'),
      title:L(v.title),alt:L(v.title),play:play,short:true};
  }));
}
function vdCard(v,i){
  return '<a class="video-card" style="animation-delay:'+((i%3)*80)+'ms" href="'+v.url+'" target="_blank" rel="noopener">'
   +'<span class="thumb"><img src="'+v.img+'" alt="'+esc(v.alt)+'" loading="lazy">'
   +(v.short?'<span class="short-badge">'+esc(P('Shorts','شارٹس','शॉर्ट्स'))+'</span>':'')+v.play+'<span class="duration">'+v.dur+'</span></span>'
   +'<span class="vb"><span class="cat">'+esc(v.cat)+'</span><h3>'+esc(v.title)+'</h3></span></a>';
}
function vdPaint(){
  var grid=document.getElementById('videoGrid');if(!grid||!vdPool.length)return;
  var items=[];
  for(var i=0;i<Math.min(3,vdPool.length);i++)items.push(vdPool[(vdOffset+i)%vdPool.length]);
  grid.innerHTML=items.map(vdCard).join('');
}
/* Dedicated Videos page: the whole channel at once, no shuffle.
   The home section keeps its 30-second rotation and pauses while
   this page is open. */
function renderVideosPage(){
  var docs=vdPool.filter(function(v){return !v.short;});
  var shorts=vdPool.filter(function(v){return v.short;});
  document.getElementById('videosCount').textContent=
    docs.length+' '+P('documentaries','دستاویزی فلمیں','दस्तावेज़ी फ़िल्में')
    +' · '+shorts.length+' '+P('Shorts','شارٹس','शॉर्ट्स')
    +' — '+P('every video on the channel, all in one place.','چینل کی تمام ویڈیوز، ایک ہی جگہ۔','चैनल के सभी वीडियो, एक ही जगह।');
  document.getElementById('vpDocsTitle').textContent=P('Documentaries','دستاویزی فلمیں','दस्तावेज़ी फ़िल्में');
  document.getElementById('vpShortsTitle').textContent=P('Shorts','شارٹس','शॉर्ट्स');
  document.getElementById('videoGridAllDocs').innerHTML=docs.map(vdCard).join('');
  document.getElementById('videoGridAllShorts').innerHTML=shorts.map(vdCard).join('');
  document.getElementById('channelBtnAll').textContent=P('Visit Our YouTube Channel','ہمارا یوٹیوب چینل دیکھیں','हमारा यूट्यूब चैनल देखें');
}
function videosPageOpen(){return !document.getElementById('videosPage').hidden;}
function openVideosPage(){
  document.getElementById('home').hidden=true;
  document.getElementById('videosPage').hidden=false;
  vdPause('page');
  document.getElementById('videosPage').scrollIntoView({behavior:'smooth'});
}
function closeVideosPage(){
  if(!videosPageOpen())return;
  document.getElementById('videosPage').hidden=true;
  document.getElementById('home').hidden=false;
  vdResume('page');
}
function vdProgress(ms){
  var from=Math.max(0,(1-ms/VD_MS)*100);
  document.querySelectorAll('.vd-progress span').forEach(function(sp){
    sp.style.transition='none';sp.style.width=from+'%';
    void sp.offsetWidth;
    sp.style.transition='width '+ms+'ms linear';sp.style.width='100%';
  });
}
function vdSchedule(ms){
  clearTimeout(vdTimer);vdRemain=ms;vdStart=Date.now();
  vdTimer=setTimeout(vdAdvance,ms);vdProgress(ms);
}
function vdAdvance(){
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var grid=document.getElementById('videoGrid');
  if(grid)grid.classList.add('vd-out');
  setTimeout(function(){
    vdOffset+=3;vdPaint();
    if(grid)grid.classList.remove('vd-out');
  },reduced?0:420);
  vdSchedule(VD_MS);
}
function vdPause(reason){
  if(vdPauseReasons[reason])return;
  var first=!Object.keys(vdPauseReasons).length;
  vdPauseReasons[reason]=1;
  if(!first)return;
  clearTimeout(vdTimer);
  vdRemain=Math.max(800,vdRemain-(Date.now()-vdStart));
  document.querySelectorAll('.vd-progress span').forEach(function(sp){
    var w=getComputedStyle(sp).width;
    sp.style.transition='none';sp.style.width=w;
  });
}
function vdResume(reason){
  if(!vdPauseReasons[reason])return;
  delete vdPauseReasons[reason];
  if(!Object.keys(vdPauseReasons).length)vdSchedule(vdRemain);
}
(function(){
  var sec=document.getElementById('videos');if(!sec)return;
  sec.addEventListener('mouseenter',function(){vdPause('hover');});
  sec.addEventListener('mouseleave',function(){vdResume('hover');});
  sec.addEventListener('focusin',function(){vdPause('focus');});
  sec.addEventListener('focusout',function(){vdResume('focus');});
  document.addEventListener('visibilitychange',function(){
    if(document.hidden)vdPause('hidden');else vdResume('hidden');
  });
})();
function renderVideos(){
  document.getElementById('channelBtn').textContent=P('Visit Our YouTube Channel','ہمارا یوٹیوب چینل دیکھیں','हमारा यूट्यूब चैनल देखें');
  document.getElementById('allVideosBtn').textContent=P('All Videos','تمام ویڈیوز','सभी वीडियो');
  vdBuild();vdPaint();renderVideosPage();
  if(!Object.keys(vdPauseReasons).length)vdSchedule(VD_MS);
}
function renderUpdates(){
  if(!document.getElementById('timeline'))return;
  document.getElementById('timeline').innerHTML=UPDATES.map(function(u){
    var inner='<span class="dot"></span><span><span class="when">'+esc(catLabel(u.cat))+'</span><h4>'+esc(L(u.title))+'</h4><p>'+esc(L(u.text))+'</p></span>';
    return '<li>'+(u.id?'<button data-open="'+u.id+'" style="display:flex;gap:18px;background:none;border:0;color:inherit;text-align:start;width:100%;padding:0;font:inherit;cursor:pointer">'+inner+'</button>':'<span style="display:flex;gap:18px">'+inner+'</span>')+'</li>';
  }).join('');
  var tiles=['ai','finance','giants','viral'].map(function(k){
    var c=CATS.filter(function(x){return x.key===k;})[0];
    return '<button class="cat-tile" data-cat-tile="'+k+'"><img src="'+c.img+'" alt="'+esc(catLabel(k))+'" loading="lazy"><span class="cb"><h4>'+esc(catLabel(k))+'</h4><span>'+esc(L(c.desc))+'</span></span></button>';
  }).join('');
  document.getElementById('catGrid').innerHTML=tiles;
}
function renderPillars(){
  if(!document.getElementById('pillars'))return;
  document.getElementById('pillars').innerHTML=t('pillars').map(function(p){
    return '<div class="pillar"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>';}).join('');
}

/* ---------- Library ---------- */
function bookTitle(b){return LANG==='ur'?b.titleUr:(LANG==='hi'?(b.titleHi||b.titleEn):b.titleEn);}
function bookTranslator(b){return LANG==='hi'?(b.translatorHi||b.translator):b.translator;}
function bookYear(b){return LANG==='hi'?(b.yearHi||b.year):b.year;}
function bookBadge(b){return '<span class="type-badge '+b.type+'">'+(b.type==='pd'?'● ':'◐ ')+esc(t(b.type==='pd'?'pdBadge':'crBadge'))+'</span>';}
function renderBookFilters(){
  var f=[['all',t('allBooks')],['pd',t('pdOnly')],['cr',t('crOnly')],['urdu',t('urduBooks')],['english',t('englishBooks')]];
  document.getElementById('bookFilters').innerHTML=f.map(function(x){
    return '<button data-book-filter="'+x[0]+'" class="'+(bookFilter===x[0]?'active':'')+'">'+esc(x[1])+'</button>';}).join('');
}
function renderBooks(){
  if(!document.getElementById('bookGrid'))return;
  renderBookFilters();
  var list=BOOKS.filter(function(b){
    if(bookFilter==='all')return true;
    if(bookFilter==='pd'||bookFilter==='cr')return b.type===bookFilter;
    return b.bookLang===bookFilter;
  });
  document.getElementById('bookGrid').innerHTML=list.map(function(b){
    return '<button class="book-card" data-book="'+b.id+'">'
     +'<span class="book-cover" style="background:'+b.cover+'">'
     +'<span class="bc-cat">'+esc(catLabel(b.cat))+' · '+esc(t(b.bookLang==='urdu'?'urduEdition':'englishOriginal'))+'</span>'
     +'<span class="'+(LANG==='ur'?'bc-ur':'bc-en')+'" dir="'+(LANG==='ur'?'rtl':'ltr')+'">'+esc(bookTitle(b))+'</span>'
     +'<span class="bc-author">'+esc(L(b.author))+' · '+esc(bookYear(b))+'</span></span>'
     +'<span class="book-body">'+bookBadge(b)
     +'<p>'+esc(L(b.intro))+'</p>'
     +(b.translator?'<span class="translator">'+esc(t('translator'))+': '+esc(bookTranslator(b))+'</span>':'')
     +'<span class="book-cta"><span>'+esc(b.type==='pd'?t('openReader'):t('viewSummary'))+'</span><span class="go">'+(LANG==='ur'?'←':'→')+'</span></span>'
     +'</span></button>';
  }).join('');
}

/* ---------- language ---------- */
function setLang(lang,remember){
  lang=(lang==='ur')?'ur':'en'; /* ftc-en-ur-only-20261220 */
  LANG=lang;
  if(remember){try{window.localStorage.setItem('ftc-lang',lang);}catch(e){}}
  var html=document.documentElement;
  html.lang=lang;html.dir=lang==='ur'?'rtl':'ltr';
  document.querySelectorAll('[data-lang-btn]').forEach(function(b){b.classList.toggle('active',b.dataset.langBtn===lang);});
  document.querySelectorAll('[data-i18n]').forEach(function(el){var v=t(el.dataset.i18n);if(typeof v==='string')el.textContent=v;});
  document.getElementById('searchInput').placeholder=t('searchPh');
  document.getElementById('searchInput').setAttribute('aria-label',P('Search articles','مضامین تلاش کریں','लेख खोजें'));
  document.querySelectorAll('[data-theme-btn]').forEach(function(b){b.setAttribute('aria-label',P('Dark / light mode','گہرا / ہلکا انداز','गहरा / हल्का रूप'));});
  var navEl=document.querySelector('nav');if(navEl)navEl.setAttribute('aria-label',P('Categories','زمرے','श्रेणियाँ'));
  var sd=document.getElementById('scrollDownLabel');if(sd)sd.textContent=P('Scroll down','نیچے دیکھیں','नीचे देखें');
  document.getElementById('sloganText').innerHTML='<span class="slogan-brand">Follow the Curiosity</span><span class="slogan-dot" aria-hidden="true">·</span>'
    +P('<span class="slogan-tag" lang="en" dir="ltr">Where the Question Takes You</span>',
       '<span class="slogan-tag" lang="ur" dir="rtl">جہاں سوال لے جائے</span>',
       '<span class="slogan-tag" lang="hi" dir="ltr">जहाँ सवाल ले जाए</span>');
  var _bd=new Date(),_bm={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],ur:['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'],hi:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्तूबर','नवंबर','दिसंबर']};document.getElementById('demoBadge').textContent=P(_bd.getDate()+' '+_bm.en[_bd.getMonth()]+' '+_bd.getFullYear(),_bd.getDate()+' '+_bm.ur[_bd.getMonth()]+' '+_bd.getFullYear(),_bd.getDate()+' '+_bm.hi[_bd.getMonth()]+' '+_bd.getFullYear());
  var _ls=document.querySelector('.logo-sub .grad-line');if(_ls)_ls.textContent=P('Facts, Truth and Clarity','حقائق، سچ اور وضاحت');
  document.getElementById('footSlogan').textContent=P('Where the question takes you','جہاں سوال لے جائے','जहाँ सवाल ले जाए');
  var _fa=document.getElementById('footAbout'); if(_fa) _fa.textContent=P('Articles, analysis and stories in English and Urdu — technology, science, history and wonder.','انگریزی اور اردو میں مضامین، تجزیے اور کہانیاں — ٹیکنالوجی، سائنس، تاریخ اور حیرت۔','अंग्रेज़ी, उर्दू और हिंदी में लेख, विश्लेषण और कहानियाँ — तकनीक, वित्त, विज्ञान, इतिहास और आश्चर्य।');
  document.getElementById('footBrand').textContent=P('Follow the Curiosity','فالو دی کیوریوسٹی','फ़ॉलो द क्यूरियोसिटी');
  document.getElementById('footFacts').textContent=P('Facts · Truth · Clarity','حقائق · سچ · وضاحت','तथ्य · सच · स्पष्टता');
  document.getElementById('mascotHint').textContent=P('Read in Urdu?','انگریزی میں پڑھیں؟');
  document.querySelectorAll('.adslot').forEach(function(el){
    var sm=el.querySelector('small'),sp=el.querySelector('span');
    if(sm)sm.textContent=P('Advertisement','اشتہار','विज्ञापन');
    if(sp){if(!sp.dataset.en)sp.dataset.en=sp.textContent;
      sp.textContent=lang==='en'?sp.dataset.en:P('','ایڈسینس اشتہار کی جگہ','एडसेंस विज्ञापन का स्थान');}
  });
  paintDate();paintThemeLabels();
  renderHero();renderNav();renderToday();renderCards();renderTicker();renderRanked();renderVideos();renderSidebarShuffle();paintCompactLabels();
  if(openStoryId&&document.getElementById('reader').classList.contains('open'))openArticle(openStoryId,true);
  if(openBookId&&document.getElementById('modal').classList.contains('open'))openBook(openBookId);
  hideMascotBubble();
  document.documentElement.classList.remove('lang-pending');
}
document.querySelectorAll('[data-lang-btn]').forEach(function(b){
  b.addEventListener('click',function(){setLang(b.dataset.langBtn,true);mascotSeen=true;});
});

/* ---------- navigation / search ---------- */
function closeNavMenus(){document.querySelectorAll('.nav-item.open').forEach(function(x){
  x.classList.remove('open');
  var c=x.querySelector('[data-caret]');if(c)c.setAttribute('aria-expanded','false');
});}
/* Hover intent: resting on the nav text (not only the arrow) opens the
   categories smoothly; leaving starts a short delay instead of an
   instant vanish, and the menu's invisible bridge covers the gap, so
   moving down to pick a subcategory never loses it. */
var navCloseTimer=null;
function navHoverOpen(item){
  if(navCloseTimer){clearTimeout(navCloseTimer);navCloseTimer=null;}
  document.querySelectorAll('.nav-item.open').forEach(function(x){if(x!==item)x.classList.remove('open');});
  item.classList.add('open');
  var c=item.querySelector('[data-caret]');if(c)c.setAttribute('aria-expanded','true');
}
function navHoverClose(item){
  if(navCloseTimer)clearTimeout(navCloseTimer);
  navCloseTimer=setTimeout(function(){
    item.classList.remove('open');
    var c=item.querySelector('[data-caret]');if(c)c.setAttribute('aria-expanded','false');
  },380);
}
(function(){
  var nav=document.getElementById('navLinks');
  function hoverable(){return window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches;}
  nav.addEventListener('mouseover',function(e){
    if(!hoverable())return;
    var item=e.target.closest('.nav-item.has-sub');
    if(item)navHoverOpen(item);
  });
  nav.addEventListener('mouseout',function(e){
    if(!hoverable())return;
    var item=e.target.closest('.nav-item.has-sub');
    if(item&&!item.contains(e.relatedTarget))navHoverClose(item);
  });
})();
document.getElementById('navLinks').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-caret')){
    var item=b.closest('.nav-item'),was=item.classList.contains('open');
    closeNavMenus();if(!was){item.classList.add('open');b.setAttribute('aria-expanded','true');}
    return;
  }
  closeNavMenus();
  if(b.dataset.goto==='videos'){openVideosPage();return;}
  closeVideosPage();
  if(b.dataset.bookFilterNav){location.href='/library/?lang='+LANG;return;}
  if(b.dataset.cat){storiesExpanded=false;activeCat=b.dataset.cat;activeDesk=b.dataset.deskEn?{en:b.dataset.deskEn,ur:b.dataset.deskUr,hi:b.dataset.deskHi}:null;query=b.dataset.q||'';document.getElementById('searchInput').value=query;renderCards();document.getElementById('stories').scrollIntoView({behavior:'smooth'});return;}
  if(b.dataset.goto){gotoHome(b.dataset.goto);}
});
document.addEventListener('click',function(e){if(!e.target.closest('.nav-item'))closeNavMenus();});
document.getElementById('searchInput').addEventListener('input',function(e){query=e.target.value;storiesExpanded=false;closeVideosPage();renderCards();});
document.getElementById('videosBack').addEventListener('click',function(){closeVideosPage();document.getElementById('videos').scrollIntoView({behavior:'smooth'});});
var _bf=document.getElementById('bookFilters');
if(_bf)_bf.addEventListener('click',function(e){
  var b=e.target.closest('[data-book-filter]');if(!b)return;
  bookFilter=b.dataset.bookFilter;renderBooks();
});
document.addEventListener('click',function(e){
  var go=e.target.closest('[data-goto]');
  if(go&&!go.closest('#navLinks')){
    if(go.dataset.goto==='videos'){openVideosPage();return;}
    closeVideosPage();
    gotoHome(go.dataset.goto);
    return;
  }
  var anch=e.target.closest('a[href^="#"]');
  if(anch){
    var targetId=anch.getAttribute('href').slice(1);
    if(targetId==='videos'){e.preventDefault();openVideosPage();return;}
    if(videosPageOpen()&&document.getElementById(targetId)){
      e.preventDefault();closeVideosPage();
      document.getElementById(targetId).scrollIntoView({behavior:'smooth'});return;
    }
  }
  var comp=e.target.closest('[data-company]');
  if(comp){activeCompany=comp.dataset.company;renderAtlas();document.getElementById('companyDetail').scrollIntoView({behavior:'smooth',block:'nearest'});return;}
  var tile=e.target.closest('[data-cat-tile]');
  if(tile){storiesExpanded=false;activeCat=tile.dataset.catTile;activeDesk=tile.dataset.deskEn?{en:tile.dataset.deskEn,ur:tile.dataset.deskUr,hi:tile.dataset.deskHi}:null;query=tile.dataset.q||'';document.getElementById('searchInput').value=query;renderNav();renderCards();document.getElementById('stories').scrollIntoView({behavior:'smooth'});return;}
  var bk=e.target.closest('[data-book]');
  if(bk){location.href='/library/?lang='+(window.LANG||'en')+'#'+encodeURIComponent(bk.dataset.book);return;}
  var op=e.target.closest('[data-open]');
  if(op){openArticle(op.dataset.open);return;}
  var pg=e.target.closest('[data-page]');
  if(pg)openPage(pg.dataset.page);
});


/* ---------- Listen / Sunein: read the article aloud ----------
   Desktop Chrome stops long utterances after roughly fifteen seconds and
   can swallow speech queued in the same tick as cancel(), so the article
   is read in short sentence chunks, one after another, with a keep-alive
   resume while playing. Long articles therefore play to the end. */
var listenState={id:null,playing:false,paused:false,chunks:[],index:0,token:0,current:null,keepAlive:null,voice:null,lang:'en-GB',rate:0.96,pitch:1.02,speed:1,attempt:0,waiting:false,mode:'native',fallbacks:0};
function listenBtnLabel(){
  var b=document.getElementById('listenBtn');if(!b)return;
  if(listenState.id&&listenState.playing)
    b.innerHTML=P('⏸ Pause','⏸ روکیں','⏸ रोकें')+' · '+(listenState.index+1)+'/'+listenState.chunks.length;
  else if(listenState.id&&listenState.paused)
    b.innerHTML=P('▶ Resume','▶ جاری رکھیں','▶ फिर शुरू करें')+' · '+(listenState.index+1)+'/'+listenState.chunks.length;
  else b.innerHTML=P('▶ Listen','▶ سنیں','▶ सुनें');
}
function stopListen(){
  listenState.token++;
  if(listenState.keepAlive){clearInterval(listenState.keepAlive);listenState.keepAlive=null;}
  if(window.speechSynthesis)window.speechSynthesis.cancel();
  listenState.id=null;listenState.playing=false;listenState.paused=false;
  listenState.chunks=[];listenState.index=0;listenState.current=null;
  listenBtnLabel();
}
function speakableText(text){
  var t=String(text||'');
  /* Punctuation becomes breathing room instead of being read out. */
  t=t.replace(/\s*[—–]\s*/g,', ').replace(/;/g,',').replace(/:/g,',')
     .replace(/\.\.\.+/g,'.').replace(/\(([^)]*)\)/g,', $1,')
     .replace(/["“”«»]/g,'').replace(/\s+/g,' ').trim();
  if(LANG==='ur'){
    t=t.replace(/\$/g,' ڈالر ').replace(/%/g,' فیصد ')
       .replace(/\bAI\b/g,'اے آئی').replace(/\bNASA\b/g,'ناسا')
       .replace(/\bGPT\b/g,'جی پی ٹی').replace(/\bYouTube\b/g,'یوٹیوب')
       .replace(/\bkm\b/g,'کلومیٹر').replace(/&/g,' اور ')
       .replace(/([0-9])\.([0-9])/g,'$1 اعشاریہ $2')
       .replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];});
  }else if(LANG==='hi'){
    t=t.replace(/\$/g,' डॉलर ').replace(/%/g,' प्रतिशत ')
       .replace(/\bAI\b/g,'ए आई').replace(/\bNASA\b/g,'नासा')
       .replace(/\bGPT\b/g,'जी पी टी').replace(/\bYouTube\b/g,'यूट्यूब')
       .replace(/\bkm\b/g,'किलोमीटर').replace(/&/g,' और ')
       .replace(/([0-9])\.([0-9])/g,'$1 दशमलव $2')
       .replace(/[0-9]/g,function(d){return '०१२३४५६७८९'[+d];});
  }else{
    t=t.replace(/\be\.g\./gi,'for example').replace(/\bi\.e\./gi,'that is')
       .replace(/\betc\./gi,'et cetera').replace(/\bvs\.?(?=\s)/gi,'versus')
       .replace(/\bMr\./g,'Mister').replace(/\bMrs\./g,'Missus')
       .replace(/\bDr\./g,'Doctor').replace(/\bProf\./g,'Professor')
       .replace(/\bU\.S\./g,'U S').replace(/\bU\.K\./g,'U K')
       .replace(/\bAI\b/g,'A I').replace(/\bGPT\b/g,'G P T')
       .replace(/\$([0-9][0-9,]*(?:\.[0-9]+)?)/g,'$1 dollars')
       .replace(/([0-9])%/g,'$1 percent')
       .replace(/\bkm\b/g,'kilometres').replace(/&/g,' and ')
       .replace(/([0-9]),([0-9])/g,'$1$2')
       .replace(/([0-9])\s*[-–]\s*([0-9])/g,'$1 to $2')
       .replace(/([0-9])\.([0-9])/g,'$1 point $2');
  }
  return t.replace(/\s+/g,' ').replace(/,([.!?؟۔।])/g,'$1').replace(/,,+/g,',').replace(/\s+([,.!?؟۔।])/g,'$1').trim();
}
function listenChunks(parts){
  var chunks=[];
  parts.forEach(function(part,partIndex){
    var text=speakableText(part);
    if(!text)return;
    var sentences=text.match(/[^.!?؟۔।]+[.!?؟۔।]+["'”’)]*\s*|[^.!?؟۔।]+$/g)||[text];
    sentences.forEach(function(sentence,sentenceIndex){
      var rest=sentence.trim();
      var pieces=[];
      while(rest.length>170){
        var cut=rest.lastIndexOf(' ',170);
        if(cut<60)cut=170;
        pieces.push(rest.slice(0,cut).trim());
        rest=rest.slice(cut).trim();
      }
      if(rest)pieces.push(rest);
      pieces.forEach(function(piece,pieceIndex){
        var lastPiece=pieceIndex===pieces.length-1;
        var lastSentence=sentenceIndex===sentences.length-1;
        /* A natural pause after every sentence, a longer one after the
           title, excerpt and each paragraph. */
        var pause=!lastPiece?160:(lastSentence?620:380);
        if(partIndex===0&&lastSentence&&lastPiece)pause=700;
        chunks.push({text:piece,pause:pause});
      });
    });
  });
  return chunks;
}
/* Urdu audio must never stay silent just because the desktop browser has
   no Urdu voice installed. If there is no Urdu voice, the Urdu text is
   converted into a form a nearby voice can read: Devanagari for a Hindi
   voice (spoken Urdu and Hindi are close, so this sounds natural), plain
   Arabic letters for an Arabic/Persian voice, and Roman Urdu for any
   other voice. The article's own Urdu words are kept in every case. */
var URDU_WORDS_HI={'اے':'ए','واقعی':'वाक़ई','بہتر':'बेहतर','چند':'चंद','لانچ':'लॉन्च','ماڈل':'मॉडल','دعووں':'दावों','دعوے':'दावे','سادہ':'सादा','جانچ':'जाँच','تیار':'तैयार','ملتی':'मिलती','ملتا':'मिलता','ملتے':'मिलते','سستا':'सस्ता','سستی':'सस्ती','پوچھتا':'पूछता','پوچھتے':'पूछते','محبت':'मोहब्बत','پہلے':'पहले','کھولیں':'खोलें','تیز':'तेज़','ذہین':'ज़हीन','چلے':'चले','آتا':'आता','آتی':'आती','آتے':'आते','جاتا':'जाता','جاتی':'जाती','رہتا':'रहता','رہتی':'रहती','دیتا':'देता','دیتی':'देती','لیتا':'लेता','لیتی':'लेती','ہے':'है','ہیں':'हैं','میں':'में','نہیں':'नहीं','اور':'और','کا':'का','کی':'की','کے':'के','کو':'को','سے':'से','نے':'ने','پر':'पर','بھی':'भी','یہ':'यह','وہ':'वह','جو':'जो','تو':'तो','ہو':'हो','ہوتا':'होता','ہوتی':'होती','ہوتے':'होते','ہونا':'होना','تھا':'था','تھی':'थी','تھے':'थे','کر':'कर','کرنا':'करना','کرتا':'करता','کرتی':'करती','کرتے':'करते','کیا':'क्या','کب':'कब','کہاں':'कहाँ','کیوں':'क्यों','کیسے':'कैसे','کتنا':'कितना','کتنی':'कितनी','کتنے':'कितने','کون':'कौन','کس':'किस','کسی':'किसी','کوئی':'कोई','کچھ':'कुछ','سب':'सब','ایک':'एक','دو':'दो','تین':'तीन','چار':'चार','پانچ':'पाँच','چھ':'छह','سات':'सात','آٹھ':'आठ','نو':'नौ','دس':'दस','اس':'इस','ان':'इन','اب':'अब','اگر':'अगर','مگر':'मगर','لیکن':'लेकिन','کیونکہ':'क्योंकि','جب':'जब','تب':'तब','پھر':'फिर','بہت':'बहुत','زیادہ':'ज़्यादा','کم':'कम','بڑا':'बड़ा','بڑی':'बड़ी','بڑے':'बड़े','چھوٹا':'छोटा','چھوٹی':'छोटी','نیا':'नया','نئی':'नई','نئے':'नए','پرانا':'पुराना','اچھا':'अच्छा','اچھی':'अच्छी','ہر':'हर','دن':'दिन','سال':'साल','وقت':'वक़्त','دنیا':'दुनिया','انسان':'इंसान','لوگ':'लोग','بات':'बात','خبر':'ख़बर','سوال':'सवाल','جواب':'जवाब','کہانی':'कहानी','کتاب':'किताब','علم':'इल्म','سائنس':'साइंस','زمین':'ज़मीन','آسمان':'आसमान','سورج':'सूरज','چاند':'चाँद','ستارے':'सितारे','پانی':'पानी','شہر':'शहर','ملک':'मुल्क','پاکستان':'पाकिस्तान','اردو':'उर्दू','انگریزی':'अंग्रेज़ी','قیمت':'क़ीमत','پیسے':'पैसे','ڈالر':'डॉलर','فیصد':'फ़ीसद','لاکھ':'लाख','کروڑ':'करोड़','ارب':'अरब','ہزار':'हज़ार','لیے':'लिए','ساتھ':'साथ','بعد':'बाद','پہلے':'पहले','اندر':'अंदर','باہر':'बाहर','اوپر':'ऊपर','نیچے':'नीचे','سامنے':'सामने','پیچھے':'पीछे','درمیان':'दरमियान','بارے':'बारे','ذریعے':'ज़रिए','طور':'तौर','طرح':'तरह','مثال':'मिसाल','اصل':'असल','حقیقت':'हक़ीक़त','سچ':'सच','جھوٹ':'झूठ','غلط':'ग़लत','صحیح':'सही','مشکل':'मुश्किल','آسان':'आसान','ممکن':'मुमकिन','ضروری':'ज़रूरी','اہم':'अहम','خاص':'ख़ास','عام':'आम','دلچسپ':'दिलचस्प','حیران':'हैरान','معلوم':'मालूम','پتا':'पता','سمجھ':'समझ','دیکھ':'देख','دیکھیں':'देखें','سنیں':'सुनें','پڑھیں':'पढ़ें','جانیں':'जानें','آج':'आज','کل':'कल','رات':'रात','صبح':'सुबह','شام':'शाम','ہفتے':'हफ़्ते','مہینے':'महीने','کہ':'कि','کہا':'कहा','کہتے':'कहते','رہا':'रहा','رہی':'रही','رہے':'रहे','گیا':'गया','گئی':'गई','گئے':'गए','آيا':'आया','آیا':'आया','آئی':'आई','آئے':'आए','دیا':'दिया','لیا':'लिया','ہوا':'हुआ','ہوئی':'हुई','ہوئے':'हुए','چاہیے':'चाहिए','سکتا':'सकता','سکتی':'सकती','سکتے':'सकते','والا':'वाला','والی':'वाली','والے':'वाले','اپنا':'अपना','اپنی':'अपनी','اپنے':'अपने','میرا':'मेरा','ہماری':'हमारी','ہمارا':'हमारा','آپ':'आप','ہم':'हम','تم':'तुम','وہی':'वही','یہی':'यही','اسی':'इसी','اسی لیے':'इसी लिए','تاہم':'ताहम','بلکہ':'बल्कि','یعنی':'यानी','جیسے':'जैसे','ویسے':'वैसे','ایسے':'ऐसे','ویسا':'वैसा','ایسا':'ऐसा','ایسی':'ऐसी','جیسی':'जैसी','نئے ماڈل':'नए मॉडल'};
var URDU_CONS_HI={'ب':'ब','پ':'प','ت':'त','ٹ':'ट','ث':'स','ج':'ज','چ':'च','ح':'ह','خ':'ख़','د':'द','ڈ':'ड','ذ':'ज़','ر':'र','ڑ':'ड़','ز':'ज़','ژ':'ज़','س':'स','ش':'श','ص':'स','ض':'ज़','ط':'त','ظ':'ज़','غ':'ग़','ف':'फ़','ق':'क़','ک':'क','گ':'ग','ل':'ल','م':'म','ن':'न','ہ':'ह','ة':'ह','ؤ':'व'};
var URDU_ASPIRE_HI={'ब':'भ','प':'फ','त':'थ','ट':'ठ','ज':'झ','च':'छ','द':'ध','ड':'ढ','ड़':'ढ़','क':'ख','ग':'घ','र':'रह','ल':'लह','म':'मह','न':'नह','स':'सह','श':'शह'};
function urduWordToDevanagari(word){
  if(URDU_WORDS_HI[word])return URDU_WORDS_HI[word];
  var out='',i,ch;
  for(i=0;i<word.length;i++){
    ch=word[i];
    if('ًٌٍَُِّْٰٕٓٔ'.indexOf(ch)>=0)continue;
    if(ch==='ھ'){ /* aspiration: بھ -> भ, تھ -> थ ... */
      var done=false;
      for(var k in URDU_ASPIRE_HI){
        if(out.slice(-k.length)===k){out=out.slice(0,out.length-k.length)+URDU_ASPIRE_HI[k];done=true;break;}
      }
      if(!done)out+='ह';
      continue;
    }
    if(ch==='ا')out+=(i===0?'अ':'ा');
    else if(ch==='آ')out+=(i===0?'आ':'ा');
    else if(ch==='و')out+=(i===0?'व':'ो');
    else if(ch==='ی')out+=(i===0?'य':'ी');
    else if(ch==='ے')out+='े';
    else if(ch==='ئ')out+=(i===word.length-1?'ई':'य');
    else if(ch==='ى')out+='ी';
    else if(ch==='ع')out+=(i===0?'अ':(i===word.length-1?'अ':'ा'));
    else if(ch==='ء'||ch==='ؤ')out+=(ch==='ؤ'?'ो':'');
    else if(ch==='ں')out+='ं';
    else if(ch==='أ')out+='अ';
    else if(ch==='إ')out+='इ';
    else if(URDU_CONS_HI[ch])out+=URDU_CONS_HI[ch];
  }
  return out||word;
}
function urduToDevanagari(text){
  return String(text||'')
    .replace(/[۰-۹]/g,function(d){return '०१२३४५६७८९'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)];})
    .replace(/۔/g,'.').replace(/؟/g,'?').replace(/،/g,',').replace(/؛/g,';')
    .replace(/[؀-ۿ]+/g,function(w){return urduWordToDevanagari(w);});
}
var URDU_CONS_ROMAN={'ب':'b','پ':'p','ت':'t','ٹ':'t','ث':'s','ج':'j','چ':'ch','ح':'h','خ':'kh','د':'d','ڈ':'d','ذ':'z','ر':'r','ڑ':'r','ز':'z','ژ':'zh','س':'s','ش':'sh','ص':'s','ض':'z','ط':'t','ظ':'z','غ':'gh','ف':'f','ق':'q','ک':'k','گ':'g','ل':'l','م':'m','ن':'n','ہ':'h','ة':'h'};
function urduToRoman(text){
  return String(text||'')
    .replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);})
    .replace(/۔/g,'.').replace(/؟/g,'?').replace(/،/g,',').replace(/؛/g,';')
    .replace(/[؀-ۿ]+/g,function(word){
      var out='',i,ch;
      for(i=0;i<word.length;i++){
        ch=word[i];
        if('ًٌٍَُِّْٰٕٓٔ'.indexOf(ch)>=0)continue;
        if(ch==='ھ')out+='h';
        else if(ch==='ا')out+=(i===0?'a':'aa');
        else if(ch==='آ')out+='aa';
        else if(ch==='و')out+=(i===0?'w':'o');
        else if(ch==='ی')out+=(i===0?'y':'ee');
        else if(ch==='ے')out+='e';
        else if(ch==='ئ')out+='y';
        else if(ch==='ى')out+='ee';
        else if(ch==='ع')out+=(i===0?'a':'aa');
        else if(ch==='ء')out+='';
        else if(ch==='ں')out+='n';
        else if(URDU_CONS_ROMAN[ch])out+=URDU_CONS_ROMAN[ch];
      }
      return out||word;
    });
}
function urduToArabicScript(text){
  var map={'ٹ':'ت','ڈ':'د','ڑ':'ر','ے':'ي','ھ':'ه','ہ':'ه','چ':'تش','پ':'ب','گ':'ك','ژ':'ز','ڤ':'ف','ں':'ن','ئ':'ي','ؤ':'و','آ':'ا','ى':'ي'};
  return String(text||'').replace(/[ٹڈڑےھہچپگژڤںئؤآى]/g,function(ch){return map[ch]||ch;});
}
function listenTextForVoice(text){
  if(listenState.mode==='hi')return urduToDevanagari(text);
  if(listenState.mode==='ar')return urduToArabicScript(text);
  if(listenState.mode==='roman')return urduToRoman(text);
  return text;
}
function voiceQuality(v){
  var name=(v.name||'').toLowerCase();
  var sc=0;
  /* Prefer the natural, human-sounding voices over the robotic ones. */
  if(/natural|neural|online|premium|enhanced|wavenet|studio/.test(name))sc+=40;
  if(/google|microsoft|apple|siri/.test(name))sc+=18;
  if(/aria|jenny|sonia|zira|samantha|karen|moira|fiona|veena|lekha|uzma|gul|asif|swara|madhur|kalpana|hemant/.test(name))sc+=10;
  if(/espeak|festival|pico|compact|eloquence/.test(name))sc-=35;
  if(v.default)sc+=4;
  if(v.localService===false)sc+=6; /* network voices are usually smoother */
  return sc;
}
/* Pick a voice and, for Urdu, the readable form of the text that goes with
   it. Returns false only when the browser has not loaded its voice list
   yet, so the caller can wait for voiceschanged instead of guessing. */
function chooseListenVoice(skipModes){
  var voices=window.speechSynthesis.getVoices()||[];
  if(!voices.length)return false;
  var want=P('en','ur','hi');
  var plan;
  if(want==='ur')plan=[['ur','native','ur-PK'],['hi','hi','hi-IN'],['ar','ar',null],['fa','ar',null],['en','roman','en-US'],['','roman',null]];
  else if(want==='hi')plan=[['hi','native','hi-IN'],['','native',null]];
  else plan=[['en','native','en-GB'],['','native',null]];
  for(var p=0;p<plan.length;p++){
    var prefix=plan[p][0],mode=plan[p][1];
    if(skipModes&&skipModes.indexOf(mode)>=0&&prefix)continue;
    var best=null,bestScore=-999;
    voices.forEach(function(v){
      var lang=(v.lang||'').toLowerCase().replace('_','-');
      if(prefix&&lang.indexOf(prefix)!==0)return;
      var sc=voiceQuality(v);
      if(want==='en'&&(lang==='en-gb'||lang==='en-us'))sc+=12;
      if(lang==='ur-pk'||lang==='hi-in')sc+=14;
      if(sc>bestScore){bestScore=sc;best=v;}
    });
    if(best){
      listenState.voice=best;
      listenState.mode=mode;
      listenState.lang=plan[p][2]||best.lang||'en-US';
      return true;
    }
  }
  return false;
}
function speakListenChunk(token,attempt){
  if(token!==listenState.token||!listenState.id)return;
  if(attempt!==undefined&&attempt!==listenState.attempt)return;
  if(listenState.paused){listenState.waiting=true;return;}
  listenState.waiting=false;
  listenState.attempt++;
  if(listenState.index>=listenState.chunks.length){stopListen();return;}
  var chunk=listenState.chunks[listenState.index];
  if(!listenState.voice)chooseListenVoice();
  var u=new SpeechSynthesisUtterance(listenTextForVoice(chunk.text));
  u.lang=listenState.lang;
  if(listenState.voice)u.voice=listenState.voice;
  u.rate=Math.min(4,listenState.rate*listenState.speed);
  u.pitch=listenState.pitch;
  listenState.current=u; var myAttempt=listenState.attempt;
  var advanced=false;
  function next(){
    if(advanced||token!==listenState.token)return;
    advanced=true;
    listenState.index++;
    listenBtnLabel();
    var pause=Math.round((chunk.pause||300)/listenState.speed);
    var attempt=listenState.attempt;
    setTimeout(function(){speakListenChunk(token,attempt);},pause);
  }
  u.onend=next;
  u.onerror=function(e){
    if(e&&(e.error==='interrupted'||e.error==='canceled')){
      /* Mobile TTS sometimes cancels spuriously; retry same chunk once
         instead of stalling forever. Token/attempt guards stop loops
         after stop/speed-change cancels. */
      if(token===listenState.token&&listenState.playing&&!listenState.paused
         &&!advanced&&listenState.attempt===myAttempt){
        advanced=true;
        setTimeout(function(){speakListenChunk(token);},250);
      }
      return;
    }
    /* The chosen voice cannot speak this language (the usual desktop case:
       no Urdu voice). Do not go silent or skip the sentence: fall back to
       the next nearby voice, convert the Urdu text for it, and retry the
       same chunk. */
    if(LANG==='ur'&&listenState.fallbacks<3&&
       (!e||/language|voice|synthesis|network/.test(e.error||''))){
      var failedMode=listenState.mode;
      listenState.fallbacks++;
      var skip=[failedMode];
      if(failedMode==='native')skip=['native'];
      else if(failedMode==='hi')skip=['native','hi'];
      else if(failedMode==='ar')skip=['native','hi','ar'];
      if(chooseListenVoice(skip)){
        advanced=true; /* this utterance is done; retry same chunk */
        setTimeout(function(){speakListenChunk(token);},80);
        return;
      }
    }
    next();
  };
  var _ftcStarted=false;u.onstart=function(){_ftcStarted=true;listenState.startedAt=Date.now();};setTimeout(function(){if(_ftcStarted||advanced||token!==listenState.token||!listenState.playing||listenState.paused)return;advanced=true;try{window.speechSynthesis.cancel();}catch(e){}if(LANG==='ur'&&listenState.fallbacks<3){var fm=listenState.mode;listenState.fallbacks++;var sk=fm==='native'?['native']:fm==='hi'?['native','hi']:['native','hi','ar'];if(chooseListenVoice(sk)){setTimeout(function(){speakListenChunk(token);},90);return;}}next();},6000); /* ftc-audio-fix-2026-12-17 */
  var wd=setTimeout(function(){
    if(advanced||token!==listenState.token||myAttempt!==listenState.attempt
       ||listenState.paused||!listenState.playing)return;
    window.speechSynthesis.cancel();next();
  },Math.max(20000,(chunk.text.length*130)/(listenState.rate*listenState.speed)+10000));
  var _next=next;next=function(){clearTimeout(wd);_next();};
  u.onend=next;
  listenBtnLabel();
  if(window.speechSynthesis.paused)window.speechSynthesis.resume();
  window.speechSynthesis.speak(u);
}
function toggleListen(id){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
    var lb=document.getElementById('listenBtn');
    if(lb)lb.innerHTML=P('Audio not supported on this browser','اس براؤزر میں آڈیو نہیں چلتی','इस ब्राउज़र में ऑडियो नहीं चलता');
    return;
  }
  if(listenState.id===id&&listenState.playing){
    listenState.playing=false;listenState.paused=true;listenState.waiting=true;
    window.speechSynthesis.cancel();
    listenBtnLabel();
    return;
  }
  if(listenState.id===id&&listenState.paused){
    listenState.paused=false;listenState.playing=true;
    listenBtnLabel();
    speakListenChunk(listenState.token);return;
    if(listenState.waiting){speakListenChunk(listenState.token);return;}
    /* Chrome sometimes drops the paused utterance entirely; if nothing is
       speaking shortly after resume, restart the current chunk. */
    var token=listenState.token;
    setTimeout(function(){
      if(token===listenState.token&&listenState.playing&&
         !window.speechSynthesis.speaking&&!window.speechSynthesis.pending){
        window.speechSynthesis.cancel();
        setTimeout(function(){speakListenChunk(token);},60);
      }
    },450);
    return;
  }
  stopListen();
  var s=byId(id);if(!s)return;
  var parts=[L(s.title),L(s.excerpt)].concat(L(s.body).map(function(x){return x.indexOf('## ')===0?x.slice(3):x;}));
  listenState.id=id;listenState.playing=true;listenState.paused=false;
  listenState.chunks=listenChunks(parts);
  listenState.index=0;
  listenState.lang=P('en-GB','ur-PK','hi-IN');
  listenState.rate=P(0.96,0.90,0.94);
  listenState.pitch=P(1.02,1.0,1.0);
  listenState.voice=null;listenState.mode='native';listenState.fallbacks=0;
  listenBtnLabel();
  /* Keep-alive against Chrome's fifteen-second auto-pause on desktop. */
  listenState.keepAlive=setInterval(function(){
    if(listenState.playing&&!listenState.paused&&window.speechSynthesis.paused)
      window.speechSynthesis.resume();
  },5000);
  var token=listenState.token;
  var started=false;
  function startSpeaking(){
    if(started||token!==listenState.token)return;
    started=true;
    /* Speak synchronously inside the tap: mobile browsers block or drop
       speech started from a timer after the user gesture. */
    speakListenChunk(token);
  }
  chooseListenVoice();
  if(true){
    /* Start now even if the voice list is empty; pick a voice for later
       chunks when voiceschanged fires. Waiting 1.5s killed mobile audio. */
    if(window.speechSynthesis.addEventListener)
      window.speechSynthesis.addEventListener('voiceschanged',function(){
        if(!listenState.voice)chooseListenVoice();});
    startSpeaking();
  }else{
    /* Voice list not loaded yet (common on desktop Chrome): wait for it
       briefly so we know whether an Urdu voice exists before speaking,
       instead of firing Urdu text at a voice that cannot read it. */
    var waited=false;
    function onVoices(){
      if(waited)return;waited=true;
      if(window.speechSynthesis.removeEventListener)
        window.speechSynthesis.removeEventListener('voiceschanged',onVoices);
      chooseListenVoice();
      startSpeaking();
    }
    if(window.speechSynthesis.addEventListener)
      window.speechSynthesis.addEventListener('voiceschanged',onVoices);
    setTimeout(onVoices,1500);
  }
}
document.addEventListener('click',function(e){
  var lb=e.target.closest('#listenBtn');
  if(lb)toggleListen(lb.dataset.listen);
});
document.addEventListener('click',function(e){
  var sb=e.target.closest('[data-listen-speed]');
  if(!sb)return;
  listenState.speed=+sb.dataset.listenSpeed||1;
  var btns=document.querySelectorAll('[data-listen-speed]');
  for(var i=0;i<btns.length;i++){
    var on=+btns[i].dataset.listenSpeed===listenState.speed;
    btns[i].classList.toggle('active',on);
    btns[i].setAttribute('aria-pressed',on);
  }
  /* Apply the new speed at once by restarting the current sentence. */
  if(listenState.id&&listenState.playing&&window.speechSynthesis){
    var token=listenState.token;
    window.speechSynthesis.cancel();
    setTimeout(function(){speakListenChunk(token);},60);
  }
});


/* ---------- article reader ---------- */
var reader=document.getElementById('reader');
function openArticle(id,keepScroll){var s=byId(id);if(!s)return;location.href='/'+LANG+'/'+encodeURIComponent(id)+'/';return;
  stopListen();
  openStoryId=id;
  var related=STORIES.filter(function(x){return x.id!==s.id&&x.cat===s.cat;})
    .concat(STORIES.filter(function(x){return x.id!==s.id&&x.cat!==s.cat;})).slice(0,3);
  var paraCount=0,adCount=0,totalParas=L(s.body).filter(function(x){return x.indexOf('## ')!==0;}).length;
  var paras=L(s.body).map(function(p,i){
    if(p.indexOf('## ')===0)return '<h2>'+esc(p.slice(3))+'</h2>';
    paraCount++;
    var h='<p>'+esc(p)+'</p>';
    if(adCount<3&&paraCount<totalParas&&(paraCount===2||(paraCount>2&&(paraCount-2)%5===0))){
      adCount++;
      h+='<div class="adslot ad-inarticle" aria-hidden="true"><small>'+esc(P('Advertisement','اشتہار','विज्ञापन'))+'</small><span>'+esc(P('AdSense In-Article Slot — Responsive','ایڈسینس مضمون کے اندر کی جگہ','एडसेंस लेख के अंदर का स्थान'))+'</span></div>';
    }
    return h;
  }).join('');
  var verdictBox=s.verdict?'<div class="verdict-box"><div class="vb-label">'+esc(P('The verdict first, the evidence after','فیصلہ پہلے، دلیل بعد میں',"निर्णय पहले, प्रमाण बाद में"))+'</div><p>'+esc(L(s.verdict))+'</p></div>':'';
  var source='';
  if(s.bookId){
    var b=bookById(s.bookId);
    if(b){
      var bName=bookTitle(b);
      source='<div class="source-cta">'
       +'<div class="mini-cover" style="background:'+b.cover+'"><span class="'+(LANG==='ur'?'mc-ur':'mc-en')+'" dir="'+(LANG==='ur'?'rtl':'ltr')+'">'+esc(bookTitle(b))+'</span></div>'
       +'<div><span class="chip">'+esc(t('fromBook'))+' · '+esc(t('navBooks'))+'</span>'
       +'<h3 style="margin-top:10px">'+esc(t('sourceTitle')(bName))+'</h3>'
       +'<p>'+esc(t('sourceText'))+'<br><b>'+esc(L(b.author))+'</b> · '+esc(bookYear(b))+(b.translator?' · '+esc(t('translator'))+': '+esc(bookTranslator(b)):'')+'</p>'
       +'<button class="grad-btn" data-book="'+b.id+'">'+esc(t('sourceBtn'))+' '+(LANG==='ur'?'←':'→')+'</button></div></div>';
    }
  }
  document.getElementById('articleBody').innerHTML=
      '<div class="cat-line">'+(s.type?'<span class="type-chip">'+esc(L(s.type))+'</span>':'')+'<span class="chip">'+esc(catLabel(s.cat))+(s.bookId?' · '+esc(t('fromBook')):'')+'</span>'
    +'<span style="color:var(--ink2);font-weight:600;font-size:.88rem">'+s.mins+' '+esc(t('minRead'))+' · '+esc(P('Follow the Curiosity','فالو دی کیوریوسٹی','फ़ॉलो द क्यूरियोसिटी'))+'</span></div>'
    +'<h1>'+esc(L(s.title))+'</h1>'
    +'<div class="byline"><span class="desk-name">'+esc(s.kind?L(s.kind):t('bylineDesk'))+'</span><span>·</span><span>'+esc(catLabel(s.cat))+'</span><span>·</span><span>'+s.mins+' '+esc(t('minRead'))+'</span><span>·</span><span>'+esc(P('English','اردو','हिन्दी'))+'</span>'
    +(s.tags?'<span class="tag-row" aria-label="'+esc(t('tagsLabel'))+'">'+L(s.tags).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</span>':'')
    +'</div>'
    +'<div class="listen-bar"><button class="listen-btn" id="listenBtn" data-listen="'+s.id+'">'+(P('▶ Listen','▶ سنیں',"▶ सुनें"))+'</button>'
    +'<span class="listen-speed" role="group" aria-label="'+esc(P('Listening speed','سننے کی رفتار','सुनने की गति'))+'">'
    +[1,2,3].map(function(v){return '<button type="button" data-listen-speed="'+v+'" class="'+(listenState.speed===v?'active':'')+'" aria-pressed="'+(listenState.speed===v)+'">'+v+'x</button>';}).join('')
    +'</span>'
    +'<span class="listen-note">'+esc(P('Listen to this article read aloud in English — press again to pause or resume.','یہ مضمون اردو آواز میں سنیں — روکنے اور جاری رکھنے کے لیے یہی بٹن دبائیں۔',"यह लेख हिन्दी आवाज़ में सुनें — रोकने और फिर शुरू करने के लिए यही बटन दबाएँ।"))+'</span></div>'
    +'<figure><img src="'+imgFor(s)+'" alt="'+esc(L(s.alt))+'"><figcaption>'+esc(L(s.caption)===L(s.excerpt)?L(s.alt):L(s.caption))+'</figcaption></figure>'
    +'<div class="curiosity-box"><div class="cb-label">'+esc(P('The question this story opens','وہ سوال جو یہ کہانی کھولتی ہے',"वह सवाल जो यह कहानी खोलती है"))+'</div><p>'+esc(L(s.excerpt))+'</p></div>'
    +verdictBox
    +'<div class="body">'+paras+'</div>'
    +'<div class="facts"><h3>'+esc(t('keyFacts'))+'</h3><ul>'+L(s.facts).map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul></div>'
    +source
    +(s.video&&s.video.indexOf('youtube.com/watch?v=')>-1?'<div class="watch-cta"><h3>'+esc(t('watchTitle'))+'</h3><p>'+esc(t('watchText'))+'</p>'
    +'<a class="yt-btn" href="'+s.video+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/></svg>'+esc(t('watchBtn'))+'</a></div>':'')
    +'<div class="adslot ad-end" aria-hidden="true"><small>'+esc(P('Advertisement','اشتہار','विज्ञापन'))+'</small><span>'+esc(P('AdSense End-of-Article Slot — Responsive','ایڈسینس مضمون کے آخر کی جگہ','एडसेंस लेख के अंत का स्थान'))+'</span></div>'
    +'<div class="related"><h3>'+esc(t('nextStory'))+'</h3><div class="related-grid">'+related.map(cardHTML).join('')+'</div></div>';
  var wasOpen=reader.classList.contains('open');
  reader.classList.add('open');
  renderRanked();
  if(!keepScroll||!wasOpen)reader.scrollTop=0;
  document.body.style.overflow='hidden';
}
function closeArticle(){
  stopListen();
  reader.classList.remove('open');openStoryId=null;renderRanked();
  if(!document.getElementById('modal').classList.contains('open'))document.body.style.overflow='';
  document.getElementById('progress').style.width='0';
}
document.getElementById('readerBack').addEventListener('click',closeArticle);
reader.addEventListener('scroll',function(){
  var max=reader.scrollHeight-reader.clientHeight;
  document.getElementById('progress').style.width=(max>0?(reader.scrollTop/max*100):0)+'%';
});

/* ---------- book detail / pages modal ---------- */
var modal=document.getElementById('modal'),modalBox=document.getElementById('modalBox'),bookFont=1.05;
function openBook(id){
  var b=bookById(id);if(!b)return;
  openBookId=id;
  modalBox.className='modal-box book-modal';
  var head='<div class="book-modal-head" style="background:'+b.cover+'">'
    +'<div class="'+(LANG==='ur'?'bm-ur':'bm-en')+'" dir="'+(LANG==='ur'?'rtl':'ltr')+'">'+esc(bookTitle(b))+'</div>'
    +'<div class="bm-meta">'+esc(L(b.author))+' · '+esc(t('originalYear'))+': '+esc(bookYear(b))
    +' · '+esc(catLabel(b.cat))+' · '+esc(t(b.bookLang==='urdu'?'urduEdition':'englishOriginal'))
    +(b.translator?'<br>'+esc(t('translator'))+': '+esc(bookTranslator(b)):'')+'</div>'
    +bookBadge(b)+'</div>';
  var body='<div class="book-modal-body" tabindex="0" aria-label="'+esc(bookTitle(b))+'">'
    +'<h3>'+esc(t('intro'))+'</h3><p>'+esc(L(b.intro))+'</p>'
    +'<h3>'+esc(t('keyIdeas'))+'</h3><ul class="key-ideas">'+L(b.ideas).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  if(b.type==='pd'&&b.chapters){
    body+='<h3>'+esc(t('readHere'))+'</h3><div class="where-box free-box"><p>'+esc(t('freeReadNote'))+'</p>'
     +'<button class="grad-btn" id="freeReadBtn" type="button">'+esc(t('freeReadBtn'))+' '+(LANG==='ur'?'←':'→')+'</button></div>'
     +'<h3>'+esc(t('readHereChapters'))+'</h3><p>'+esc(t('readHereNote'))+'</p>'
     +'<div class="reader-tools"><span class="lbl">'+esc(t('fontSize'))+'</span>'
     +'<button id="fontMinus" aria-label="'+esc(P('Smaller text','چھوٹا متن','छोटा अक्षर'))+'">A−</button><button id="fontPlus" aria-label="'+esc(P('Larger text','بڑا متن','बड़ा अक्षर'))+'">A+</button>'
     +'<span class="lbl" style="margin-inline-start:auto">'+esc(t('readingProgress'))+'</span></div>'
     +'<div class="book-progress"><i id="bookProgressBar"></i></div>'
     +'<div class="book-text" id="bookText" tabindex="-1" style="font-size:'+bookFont+'rem">'
     +b.chapters.map(function(ch){return '<h4>'+esc(L(ch.h))+'</h4><p>'+esc(L(ch.p))+'</p>';}).join('')
     +'</div>';
  }else{
    body+='<h3>'+esc(t('whereTitle'))+'</h3><div class="where-box buy-box"><p>'+esc(t(b.bookLang==='urdu'?'whereUrdu':'whereEnglish'))+'</p>'
     +'<a class="grad-btn buy-btn" href="'+(b.link||'#books')+'"'+(b.link?' target="_blank" rel="noopener sponsored"':'')+' aria-label="'+esc(t('seeListing'))+': '+esc(bookTitle(b))+'">'+esc(t('seeListing'))+' '+(LANG==='ur'?'←':'→')+'</a>'
     +'<p class="affiliate-note">'+esc(t('affiliateNote'))+'</p>'
     +'</div>';
  }
  body+='</div>';
  document.getElementById('modalBody').innerHTML=head+body;
  modal.classList.add('open');
  document.body.style.overflow='hidden';
  var bt=document.getElementById('bookText');
  var frb=document.getElementById('freeReadBtn');
  var mb=modalBox.querySelector('.book-modal-body');
  if(mb){mb.scrollTop=0;mb.focus({preventScroll:true});}
  if(frb&&bt&&mb)frb.addEventListener('click',function(){
    mb.scrollTo({top:Math.max(0,bt.offsetTop-mb.offsetTop-64),behavior:'smooth'});
    bt.focus({preventScroll:true});
  });
  if(bt&&mb){
    mb.addEventListener('scroll',function(){
      var max=mb.scrollHeight-mb.clientHeight;
      var bar=document.getElementById('bookProgressBar');
      if(bar)bar.style.width=(max>0?(mb.scrollTop/max*100):0)+'%';
    });
    document.getElementById('fontMinus').addEventListener('click',function(){bookFont=Math.max(.9,bookFont-.08);bt.style.fontSize=bookFont+'rem';});
    document.getElementById('fontPlus').addEventListener('click',function(){bookFont=Math.min(1.45,bookFont+.08);bt.style.fontSize=bookFont+'rem';});
  }
}
function openPage(key){
  var p=PAGES[key];if(!p)return;
  openBookId=null;modalBox.className='modal-box';
  document.getElementById('modalBody').innerHTML='<h2>'+esc(L(p.title))+'</h2>'+L(p.body).map(function(x){return '<p>'+esc(x)+'</p>';}).join('');
  modal.classList.add('open');document.body.style.overflow='hidden';
}
function closeModal(){
  modal.classList.remove('open');openBookId=null;
  if(!reader.classList.contains('open'))document.body.style.overflow='';
}
document.getElementById('modalClose').addEventListener('click',closeModal);
modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();closeArticle();hideMascotBubble();if(videosPageOpen())closeVideosPage();}});

/* ---------- mascot: language invitation in the current language ---------- */
var mascotSeen=false,mascotTimer=null;
var bubble=document.getElementById('mascotBubble');
function showMascotBubble(){
  if(mascotSeen)return;
  mascotSeen=true;
  var others=[['en','English'],['ur','اردو']].filter(function(x){return x[0]!==LANG;});
  function themeLabel(){return currentTheme()==='dark'
    ?P('Light mode','لائٹ موڈ')
    :P('Dark mode','ڈارک موڈ');}
  bubble.innerHTML='<div class="mb-ur">'+esc(P('Read in your own language?','اپنی زبان میں پڑھیں؟'))+'</div>'
   +'<p>'+esc(P('This website is in English and Urdu — every article and story. One click, and the whole website is in your language. Your choice is remembered.',
                'یہ ویب سائٹ انگریزی اور اردو میں ہے — ہر مضمون اور کہانی۔ ایک کلک، اور پوری ویب سائٹ آپ کی زبان میں۔ آپ کا انتخاب یاد رکھا جائے گا۔')
                +' '+P('Dark mode is here too — at night the fox sleeps and the rabbit watches the stars through its telescope.','ڈارک موڈ بھی یہیں ہے — رات کو لومڑی سو جاتی ہے اور خرگوش دوربین سے ستارے دیکھتا ہے۔'))+'</p>'
   +'<div class="mb-actions">'
   +others.map(function(x){return '<button class="mb-switch" data-mascot-lang="'+x[0]+'">'+esc(x[1])+'</button>';}).join('')
   +'<button class="mb-later" id="mascotLater">'+esc(P('Stay in English','اردو ہی ٹھیک ہے'))+'</button></div>'
   +'<button class="mb-theme" id="mascotTheme" aria-label="'+esc(P('Dark / light mode','گہرا / ہلکا انداز'))+'">'
   +'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>'
   +'<span>'+esc(themeLabel())+'</span></button>';
  bubble.classList.add('show');
  bubble.querySelectorAll('[data-mascot-lang]').forEach(function(b){
    b.addEventListener('click',function(){hideMascotBubble();setLang(b.dataset.mascotLang,true);});
  });
  document.getElementById('mascotLater').addEventListener('click',hideMascotBubble);
  document.getElementById('mascotTheme').addEventListener('click',function(){
    document.documentElement.setAttribute('data-theme',currentTheme()==='dark'?'light':'dark');
    try{localStorage.setItem('ftc-theme',currentTheme());}catch(e){} /*ftc-light-persist-20261217*/
    paintThemeLabels();
    hideMascotBubble();
  });
  setTimeout(hideMascotBubble,5000); /* ftc-mascot-autoclose-2026-12-16 */
}
function hideMascotBubble(){bubble.classList.remove('show');bubble.innerHTML='';}
/* ftc-mascot-click-only-20261225: bubble sirf click par, content nahi dhakta */
document.getElementById('mascotBtn').addEventListener('click',function(){
  if(bubble.classList.contains('show'))hideMascotBubble();
  else{mascotSeen=false;showMascotBubble();}
});

/* ---------- reveal + init (Pakistan: Urdu, elsewhere: English;
   a remembered choice wins over location) ---------- */
setLang(LANG,window.__FTC_LANG_EXPLICIT__===true);
(function(){
  if(!('IntersectionObserver' in window)){
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
})();

;

/* Cover motion graphics, built fresh: the eight planets travel in sequence,
   each on its own complete orbit around the sun. The drawn orbit ellipses and
   the planet positions use the same centre, radii and tilt, so every planet
   stays exactly on its orbit line. */
(function(){
  var scene=document.getElementById('coverScene');
  if(!scene)return;
  var sun=document.getElementById('cvSun');
  var els=scene.querySelectorAll('.cv-planet');
  var SUNX=1176,SUNY=295,K=0.30,TILT=-5*Math.PI/180;
  var planets=[];
  for(var i=0;i<els.length;i++){
    planets.push({el:els[i],rx:+els[i].getAttribute('data-rx'),
      period:+els[i].getAttribute('data-period'),
      phase:+els[i].getAttribute('data-phase')*Math.PI/180,front:null});
  }
  function place(elapsed){
    for(var i=0;i<planets.length;i++){
      var p=planets[i];
      var th=p.phase+(elapsed/p.period)*Math.PI*2;
      var ex=p.rx*Math.cos(th),ey=K*p.rx*Math.sin(th);
      var gx=SUNX+ex*Math.cos(TILT)-ey*Math.sin(TILT);
      var gy=SUNY+ex*Math.sin(TILT)+ey*Math.cos(TILT);
      var depth=Math.sin(th);
      var scale=1+0.08*depth;
      p.el.setAttribute('transform','translate('+gx.toFixed(1)+' '+gy.toFixed(1)+') scale('+scale.toFixed(3)+')');
      var front=depth>0;
      if(p.front!==front&&sun&&sun.parentNode){
        p.front=front;
        if(front)sun.parentNode.appendChild(p.el);
        else sun.parentNode.insertBefore(p.el,sun);
      }
    }
  }
  place(0);
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var elapsed=0,last=null,visible=true,raf=null;
  function frame(ts){
    if(last!==null&&visible)elapsed+=(ts-last)/1000;
    last=ts;
    if(visible)place(elapsed);
    raf=requestAnimationFrame(frame);
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(en){visible=en[0].isIntersecting;}).observe(scene);
  }
  raf=requestAnimationFrame(frame);
})();

;

/* Build v45 (16 Dec 2026). Never show a stale copy: if the phone
   restores this page from its back-forward cache (the old version),
   reload once to fetch the new one; also drop any service worker or
   Cache Storage copy an older build may have left behind, so the
   next open always fetches the current build. */
window.addEventListener('pageshow',function(e){if(e.persisted)window.location.reload();});
try{
  if('serviceWorker' in navigator&&navigator.serviceWorker.getRegistrations){
    navigator.serviceWorker.getRegistrations().then(function(rs){
      rs.forEach(function(r){r.unregister();});
    }).catch(function(){});
  }
  if(window.caches&&caches.keys){
    caches.keys().then(function(ks){
      ks.forEach(function(k){caches.delete(k);});
    }).catch(function(){});
  }
}catch(e){}

;

(function(){function fix(){var imgs=document.querySelectorAll('img');imgs.forEach(function(im,i){im.decoding='async';if(i>2&&!im.hasAttribute('loading'))im.loading='lazy';});}
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
new MutationObserver(function(){fix();}).observe(document.documentElement,{childList:true,subtree:true});})();

;

(function(){function fix(){document.querySelectorAll('img[src*="assets/img/img-"]').forEach(function(im){
 if(im.dataset.srcsetDone)return;var m=im.getAttribute('src').match(/img-(\d+)\.webp/);if(!m)return;
 im.srcset='assets/img/img-'+m[1]+'-480.webp 480w, '+im.getAttribute('src')+' 1024w';
 im.sizes='(max-width:760px) 100vw, (max-width:1200px) 50vw, 640px';
 im.decoding='async';im.dataset.srcsetDone='1';});}
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});})();

;

(function(){
/* 1) Close subcategory menu after selection, despite :hover/:focus-within */
document.addEventListener('click',function(e){
  var btn=e.target.closest('.nav-menu button');if(!btn)return;
  var item=btn.closest('.nav-item');if(!item)return;
  item.classList.remove('open');item.classList.add('nav-suppress');
  var c=item.querySelector('[data-caret]');if(c)c.setAttribute('aria-expanded','false');
  if(document.activeElement&&item.contains(document.activeElement))document.activeElement.blur();
  var clear=function(){item.classList.remove('nav-suppress');
    item.removeEventListener('mouseleave',clear);item.removeEventListener('focusout',clear);};
  item.addEventListener('mouseleave',clear);item.addEventListener('focusout',clear);
  setTimeout(clear,4000);
},true);

/* 2) Live search suggestions moved to assets/search.js (ftc-search-rank-20261220) */
return;
var input=document.getElementById('searchInput');if(!input)return;
var box=document.createElement('div');box.className='search-suggest';box.hidden=true;
box.setAttribute('role','listbox');input.closest('.top-search').appendChild(box);
var items=[],active=-1,timer=null;
function norm(s){var v=window.ftcNorm?ftcNorm(s):(s||'').toString().toLowerCase().trim(); /* ftc-search-synonym */ return v.replace(/اے آئی/g,'ai').replace(/ویڈیو/g,'video').replace(/کلاڈ/g,'claude');}
function esc2(s){return (window.esc?esc(s):String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'));}
function titleOf(o){return window.L?L(o):(o&&(o.en||o.ur)||'');}
function buildIndex(){
  var idx=[];
  (window.STORIES||[]).filter(function(s){return ['finance','viral'].indexOf(s.cat)<0;}).forEach(function(s){
    idx.push({kind:'article',id:s.id,title:titleOf(s.title),
      hay:norm([s.title&&s.title.en,s.title&&s.title.ur,s.title&&s.title.hi,
        s.excerpt&&s.excerpt.en,s.excerpt&&s.excerpt.ur,s.cat,
        s.tags&&s.tags.en&&s.tags.en.join(' '),s.tags&&s.tags.ur&&s.tags.ur.join(' ')].join(' '))});
  });
  (window.BOOKS||[]).forEach(function(b){
    idx.push({kind:'book',id:b.id,title:(window.LANG==='ur'&&b.titleUr)?b.titleUr:(window.LANG==='hi'&&b.titleHi)?b.titleHi:(b.titleEn||b.titleUr||''),
      hay:norm(['book books kitab kitaab library',b.titleEn,b.titleUr,b.titleHi,
        b.author&&b.author.en,b.author&&b.author.ur,b.author&&b.author.hi,b.cat].join(' '))});
  });
  (window.DESK_GROUPS||[]).forEach(function(g){
    idx.push({kind:'category',cat:g.key,title:titleOf(g.title),hay:norm([g.title&&g.title.en,g.title&&g.title.ur,g.key].join(' '))});
    (g.desks||[]).forEach(function(d){
      idx.push({kind:'category',desk:d,title:titleOf(d.label),
        hay:norm([d.label&&d.label.en,d.label&&d.label.ur,d.q].join(' '))});
    });
  });
  [{"id": "pride-and-prejudice", "title": "Pride and Prejudice", "author": "Jane Austen", "category": "English Literature"}, {"id": "frankenstein", "title": "Frankenstein", "author": "Mary Shelley", "category": "Science & Tech"}, {"id": "alice-in-wonderland", "title": "Alice's Adventures in Wonderland", "author": "Lewis Carroll", "category": "Children & Family"}, {"id": "the-time-machine", "title": "The Time Machine", "author": "H. G. Wells", "category": "Science & Tech"}, {"id": "sherlock-holmes", "title": "The Adventures of Sherlock Holmes", "author": "Arthur Conan Doyle", "category": "English Literature"}, {"id": "tale-of-two-cities", "title": "A Tale of Two Cities", "author": "Charles Dickens", "category": "History"}, {"id": "treasure-island", "title": "Treasure Island", "author": "R. L. Stevenson", "category": "English Literature"}, {"id": "dracula", "title": "Dracula", "author": "Bram Stoker", "category": "English Literature"}, {"id": "dorian-gray", "title": "The Picture of Dorian Gray", "author": "Oscar Wilde", "category": "Philosophy"}, {"id": "art-of-war", "title": "The Art of War", "author": "Sun Tzu", "category": "History"}, {"id": "the-prince", "title": "The Prince", "author": "Niccolò Machiavelli", "category": "Philosophy"}, {"id": "the-republic", "title": "The Republic", "author": "Plato", "category": "Philosophy"}, {"id": "robinson-crusoe", "title": "Robinson Crusoe", "author": "Daniel Defoe", "category": "English Literature"}, {"id": "gullivers-travels", "title": "Gulliver's Travels", "author": "Jonathan Swift", "category": "English Literature"}, {"id": "jungle-book", "title": "The Jungle Book", "author": "Rudyard Kipling", "category": "Children & Family"}, {"id": "jekyll-hyde", "title": "Strange Case of Dr Jekyll and Mr Hyde", "author": "R. L. Stevenson", "category": "Science & Tech"}, {"id": "christmas-carol", "title": "A Christmas Carol", "author": "Charles Dickens", "category": "Children & Family"}, {"id": "great-expectations", "title": "Great Expectations", "author": "Charles Dickens", "category": "English Literature"}, {"id": "as-a-man-thinketh", "title": "As a Man Thinketh", "author": "James Allen", "category": "Self-Improvement"}, {"id": "meditations", "title": "Meditations", "author": "Marcus Aurelius", "category": "Philosophy"}, {"id": "bagh-o-bahar", "title": "Bagh-o-Bahar", "author": "Mir Amman Dehlavi", "category": "Urdu Dastan & Novel"}, {"id": "fasana-e-ajaib", "title": "Fasana-e-Ajaib", "author": "Rajab Ali Beg Suroor", "category": "Urdu Dastan & Novel"}, {"id": "gul-bakawali", "title": "Gul Bakawali (Mazhab-e-Ishq)", "author": "Munshi Nihal Chand Lahori", "category": "Urdu Dastan & Novel"}, {"id": "nau-tarz-e-murassa", "title": "Nau Tarz-e-Murassa", "author": "Mir Muhammad Husain Ata Khan Tehseen", "category": "Urdu Dastan & Novel"}, {"id": "nasr-e-benazir", "title": "Nasr-e-Benazir", "author": "Mir Bahadur Ali Hussaini", "category": "Urdu Dastan & Novel"}, {"id": "akhlaq-e-hindi", "title": "Akhlaq-e-Hindi", "author": "Mir Bahadur Ali Hussaini", "category": "Urdu Dastan & Novel"}, {"id": "shagufta-mohabbat", "title": "Shagufta-e-Mohabbat", "author": "Rajab Ali Beg Suroor", "category": "Urdu Dastan & Novel"}, {"id": "fasana-e-mubtala", "title": "Fasana-e-Mubtala", "author": "Deputy Nazir Ahmad", "category": "Urdu Dastan & Novel"}, {"id": "firdaus-e-barin", "title": "Firdaus-e-Barin", "author": "Abdul Halim Sharar", "category": "Urdu Dastan & Novel"}, {"id": "aatish-pare", "title": "Aatish Pare (stories)", "author": "Saadat Hasan Manto", "category": "Urdu Dastan & Novel"}, {"id": "diwan-e-ghalib-ghazals", "title": "Diwan-e-Ghalib — Ghazals", "author": "Mirza Asadullah Khan Ghalib", "category": "Urdu Poetry"}, {"id": "aab-e-hayat", "title": "Aab-e-Hayat", "author": "Muhammad Husain Azad", "category": "Urdu History & Biography"}, {"id": "bazm-e-aakhir", "title": "Bazm-e-Aakhir", "author": "Munshi Faizuddin Dehlavi", "category": "Urdu History & Biography"}, {"id": "delhi-ki-aakhri-shama", "title": "Delhi ki Aakhri Shama", "author": "Mirza Farhatullah Baig", "category": "Urdu History & Biography"}, {"id": "ilm-ul-iqtisad", "title": "Ilm-ul-Iqtisad", "author": "Allama Muhammad Iqbal", "category": "Urdu Essays & Travel"}, {"id": "ajaibat-e-farang", "title": "Ajaibat-e-Farang", "author": "Yusuf Khan Kambalposh", "category": "Urdu Essays & Travel"}, {"id": "sharar-ke-safarnamay", "title": "Sharar ke Safarnamay", "author": "Abdul Halim Sharar", "category": "Urdu Essays & Travel"}, {"id": "seer-e-iran", "title": "Seer-e-Iran", "author": "Muhammad Husain Azad", "category": "Urdu Essays & Travel"}, {"id": "marqa-e-zaban-e-delhi", "title": "Marqa-e-Zaban-o-Bayan-e-Delhi", "author": "Syed Ahmad Dehlavi", "category": "Urdu Language"}, {"id": "zaban-urdu-ki-taraqqi", "title": "Zaban-e-Urdu ki Taraqqi ka Masla", "author": "Syed Sulaiman Nadvi", "category": "Urdu Language"}, {"id": "iqbal-muntakhab-nazmein", "title": "Iqbal — Selected Poems", "author": "Allama Muhammad Iqbal", "category": "Urdu Poetry"}, {"id": "hali-muntakhab-nazmein", "title": "Hali — Selected Poems", "author": "Altaf Husain Hali", "category": "Urdu Poetry"}].forEach(function(b){idx.push({kind:'book',lib:true,id:b.id,title:b.title,hay:norm(['book books kitab kitaab library complete free read',b.title,b.author,b.category].join(' '))});});
  
/* ftc-urdu-books-2026-12-16 */
[{"id": "bagh-o-bahar", "title": "باغ و بہار — Bagh-o-Bahar", "author": "Mir Amman Dehlavi میر امن دہلوی", "category": "Urdu Dastan & Novel"}, {"id": "fasana-e-ajaib", "title": "فسانۂ عجائب — Fasana-e-Ajaib", "author": "Rajab Ali Beg Suroor رجب علی بیگ سرور", "category": "Urdu Dastan & Novel"}, {"id": "gul-bakawali", "title": "گل بکاؤلی — Gul Bakawali (Mazhab-e-Ishq)", "author": "Munshi Nihal Chand Lahori منشی نہال چند لاہوری", "category": "Urdu Dastan & Novel"}, {"id": "nau-tarz-e-murassa", "title": "نو طرز مرصع — Nau Tarz-e-Murassa", "author": "Mir Muhammad Husain Ata Khan Tehseen محمد حسین عطا خاں تحسین", "category": "Urdu Dastan & Novel"}, {"id": "nasr-e-benazir", "title": "نثر بے نظیر — Nasr-e-Benazir", "author": "Mir Bahadur Ali Hussaini میر بہادر علی حسینی", "category": "Urdu Dastan & Novel"}, {"id": "akhlaq-e-hindi", "title": "اخلاق ہندی — Akhlaq-e-Hindi", "author": "Mir Bahadur Ali Hussaini میر بہادر علی حسینی", "category": "Urdu Dastan & Novel"}, {"id": "shagufta-mohabbat", "title": "شگوفہ محبت — Shagufta-e-Mohabbat", "author": "Rajab Ali Beg Suroor رجب علی بیگ سرور", "category": "Urdu Dastan & Novel"}, {"id": "fasana-e-mubtala", "title": "فسانۂ مبتلا — Fasana-e-Mubtala", "author": "Deputy Nazir Ahmad ڈپٹی نذیر احمد", "category": "Urdu Dastan & Novel"}, {"id": "firdaus-e-barin", "title": "فردوس بریں — Firdaus-e-Barin", "author": "Abdul Halim Sharar عبد الحلیم شرر", "category": "Urdu Dastan & Novel"}, {"id": "aatish-pare", "title": "آتش پارے — Aatish Pare (stories)", "author": "Saadat Hasan Manto سعادت حسن منٹو", "category": "Urdu Dastan & Novel"}, {"id": "diwan-e-ghalib-ghazals", "title": "دیوان غالب — غزلیات — Diwan-e-Ghalib — Ghazals", "author": "Mirza Asadullah Khan Ghalib مرزا اسد اللہ خاں غالب", "category": "Urdu Poetry"}, {"id": "aab-e-hayat", "title": "آب حیات — Aab-e-Hayat", "author": "Muhammad Husain Azad محمد حسین آزاد", "category": "Urdu History & Biography"}, {"id": "bazm-e-aakhir", "title": "بزم آخر — Bazm-e-Aakhir", "author": "Munshi Faizuddin Dehlavi منشی فیض الدین دہلوی", "category": "Urdu History & Biography"}, {"id": "delhi-ki-aakhri-shama", "title": "دہلی کی آخری شمع — Delhi ki Aakhri Shama", "author": "Mirza Farhatullah Baig مرزا فرحت اللہ بیگ", "category": "Urdu History & Biography"}, {"id": "ilm-ul-iqtisad", "title": "علم الاقتصاد — Ilm-ul-Iqtisad", "author": "Allama Muhammad Iqbal علامہ محمد اقبال", "category": "Urdu Essays & Travel"}, {"id": "ajaibat-e-farang", "title": "عجائبات فرنگ — Ajaibat-e-Farang", "author": "Yusuf Khan Kambalposh یوسف خاں کمبل پوش", "category": "Urdu Essays & Travel"}, {"id": "sharar-ke-safarnamay", "title": "شرر کے سفرنامے — Sharar ke Safarnamay", "author": "Abdul Halim Sharar عبد الحلیم شرر", "category": "Urdu Essays & Travel"}, {"id": "seer-e-iran", "title": "سیر ایران — Seer-e-Iran", "author": "Muhammad Husain Azad محمد حسین آزاد", "category": "Urdu Essays & Travel"}, {"id": "marqa-e-zaban-e-delhi", "title": "مرقع زبان و بیان دہلی — Marqa-e-Zaban-o-Bayan-e-Delhi", "author": "Syed Ahmad Dehlavi سید احمد دہلوی", "category": "Urdu Language"}, {"id": "zaban-urdu-ki-taraqqi", "title": "زبان اردو کی ترقی کا مسئلہ — Zaban-e-Urdu ki Taraqqi ka Masla", "author": "Syed Sulaiman Nadvi سید سلیمان ندوی", "category": "Urdu Language"}, {"id": "iqbal-muntakhab-nazmein", "title": "اقبال — منتخب نظمیں — Iqbal — Selected Poems", "author": "Allama Muhammad Iqbal علامہ محمد اقبال", "category": "Urdu Poetry"}, {"id": "hali-muntakhab-nazmein", "title": "حالی — منتخب نظمیں — Hali — Selected Poems", "author": "Altaf Husain Hali الطاف حسین حالی", "category": "Urdu Poetry"}].forEach(function(b){idx.push({kind:'book',lib:true,id:b.id,title:b.title,hay:norm(['book books kitab kitaab library complete free read urdu کتاب اردو لائبریری',b.title,b.author,b.category].join(' '))});});
  idx.push({kind:'category',goto:'books',title:'Library / Books',
    hay:'library books book kitab kitaab لائبریری کتابیں किताबें पुस्तकालय'});
  return idx;
}
var INDEX=null;
function kindLabel(k){
  if(window.P)return k==='article'?P('Article','مضمون','लेख'):k==='book'?P('Book','کتاب','किताब'):P('Category','زمرہ','श्रेणी');
  return k;
}
function search(q){
  if(!INDEX)INDEX=buildIndex();
  var tokens=norm(q).split(/\s+/).filter(Boolean);if(!tokens.length)return [];
  var bookWords=['book','books','kitab','kitaab','library','کتاب','کتابیں','لائبریری','किताब','किताबें','पुस्तकालय'];
  var wantBooks=tokens.some(function(t){return bookWords.indexOf(t)>-1;});
  return INDEX.filter(function(it){return it.kind==='article';}).map(function(it){
    var score=0;
    tokens.forEach(function(t){
      if(it.hay.indexOf(t)>-1)score+=2;
      if(norm(it.title).indexOf(t)===0)score+=3;
      else if(norm(it.title).indexOf(t)>-1)score+=2;
    });
    if(wantBooks&&it.kind==='book')score+=5;
    if(wantBooks&&it.kind==='category'&&it.goto==='books')score+=4;
    return {it:it,score:score};
  }).filter(function(x){return tokens.every(function(t){return x.it.hay.indexOf(t)>-1;});})
    .sort(function(a,b){return b.score-a.score;}).slice(0,8)
    .map(function(x){return x.it;});
}
function render(){
  var q=input.value.trim();
  if(q.length<2){box.hidden=true;items=[];return;}
  items=search(q);active=-1;
  if(!items.length){
    box.innerHTML='<div class="ss-empty">'+esc2(window.P?P('No matches found','کوئی نتیجہ نہیں ملا','कोई परिणाम नहीं मिला'):'No matches')+'</div>';
  }else{
    box.innerHTML=items.map(function(it,i){
      /* ftc-search-book-page-2026-12-16: real link to the actual page -- article static page,
         book library page (reader / crux / free reading). */
      var href=it.kind==='article'?'/'+(window.LANG||'en')+'/'+encodeURIComponent(it.id)+'/'
        :it.kind==='book'?'/library/?lang='+(window.LANG||'en')+'#'+encodeURIComponent(it.id):null;
      var inner='<span class="ss-kind">'+esc2(kindLabel(it.kind))+'</span><span class="ss-title">'+esc2(it.title)+'</span>';
      return href?'<a role="option" data-ss="'+i+'" href="'+href+'">'+inner+'</a>'
        :'<button type="button" role="option" data-ss="'+i+'">'+inner+'</button>';
    }).join('');
  }
  box.hidden=false;
}
function choose(it){
  box.hidden=true;input.blur();
  if(!it)return;
  if(it.kind==='article'&&window.openArticle){openArticle(it.id);return;}
  if(it.kind==='book'){location.href='/library/?lang='+(window.LANG||'en')+'#'+encodeURIComponent(it.id);return;}
  if(it.goto==='books'){var el=document.getElementById('books');if(el)el.scrollIntoView({behavior:'smooth'});return;}
  if(it.desk&&window.renderCards){
    window.activeDesk={en:it.desk.label.en,ur:it.desk.label.ur,hi:it.desk.label.hi||it.desk.label.en};
    window.activeCat=it.desk.cat||(it.desk.goto==='ai-atlas'?'ai':it.desk.goto==='giants-deep'?'giants':'all');
    window.query=it.desk.q||'';input.value=window.query;window.storiesExpanded=false;renderCards();
    var st=document.getElementById('stories');if(st)st.scrollIntoView({behavior:'smooth'});return;
  }
  if(it.cat&&window.renderCards){
    window.activeCat=it.cat==='scitech'?'all':it.cat==='viralpublic'?'viral':it.cat;window.activeDesk=null;window.storiesExpanded=false;renderCards();
    var st2=document.getElementById('stories');if(st2)st2.scrollIntoView({behavior:'smooth'});
  }
}
input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(render,120);});
input.addEventListener('focus',function(){if(input.value.trim().length>=2)render();});
input.closest('.top-search').addEventListener('click',function(){input.focus();});
input.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&box.hidden){var st=document.getElementById('stories');if(st)st.scrollIntoView({behavior:'smooth'});return;}
  if(box.hidden)return;
  var btns=box.querySelectorAll('[data-ss]');
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();if(!btns.length)return;
    active=e.key==='ArrowDown'?Math.min(active+1,btns.length-1):Math.max(active-1,0);
    btns.forEach(function(b,i){b.classList.toggle('active',i===active);});
  }else if(e.key==='Enter'){e.preventDefault();if(active>=0&&items[active])choose(items[active]);
    else{box.hidden=true;var st=document.getElementById('stories');if(st)st.scrollIntoView({behavior:'smooth'});}}
  else if(e.key==='Escape'){box.hidden=true;}
});
box.addEventListener('mousedown',function(e){
  var b=e.target.closest('[data-ss]');if(!b)return;
  e.preventDefault();choose(items[+b.dataset.ss]);
});
document.addEventListener('click',function(e){
  if(!e.target.closest('.top-search'))box.hidden=true;
});
})();

;

(function(){var s=document.getElementById('books');if(!s||document.getElementById('libBanner'))return;
var d=document.createElement('div');d.id='libBanner';
d.style.cssText='margin:18px 0;padding:20px;border-radius:18px;background:linear-gradient(120deg,#2563eb,#9333ea,#ec4899);color:#fff';
d.innerHTML='<h3 style="margin:0 0 6px">42 Complete Free Books</h3>'
 +'<p style="margin:0 0 12px">Pride and Prejudice, Frankenstein, Sherlock Holmes, Dracula and more — read complete books free, by category, and resume where you left off.</p>'
 +'<a href="/library/" style="display:inline-block;background:#fff;color:#111;font-weight:800;padding:12px 20px;border-radius:999px;text-decoration:none">Open the Library \u2192</a>';
var head=s.querySelector('.sec-head');if(head&&head.nextSibling)s.insertBefore(d,head.nextSibling);else s.prepend(d);})();

;

(function(){
/* ftc-share-pass 2026-12-16 */
var BASE='https://followthecuriosity.com';
function lang(){return window.LANG==='ur'||window.LANG==='hi'?window.LANG:'en';}
function pp(en,ur,hi){return window.P?P(en,ur,hi):(lang()==='ur'?ur:lang()==='hi'?hi:en);}
function escS(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
  .replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var ICONS={
 facebook:'<path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z"/>',
 whatsapp:'<path d="M12 2.5a9.4 9.4 0 0 0-8 14.3L2.6 21.5l4.8-1.3A9.4 9.4 0 1 0 12 2.5zm5.2 13.4c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/>',
 instagram:'<path d="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zm6.9-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM12 4.2c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.3 3.9 3.9 0 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.3-3.9-3.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-2.6 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.8-.1M12 2.5c-2.6 0-2.9 0-3.9.1-3.4.2-5.2 2-5.4 5.4 0 1-.1 1.3-.1 4s0 3 .1 4c.2 3.4 2 5.2 5.4 5.4 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.4-.2 5.2-2 5.4-5.4.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.4-2-5.2-5.4-5.4-1-.1-1.3-.1-3.9-.1z"/>',
 tiktok:'<path d="M16.6 3c.4 2.2 1.8 3.6 4.1 3.8v3c-1.6 0-3-.5-4.1-1.3v6.3c0 3.4-2.4 5.7-5.6 5.7A5.4 5.4 0 0 1 5.5 15c0-3.1 2.6-5.5 5.9-5.3v3.1c-1.5-.3-2.8.7-2.8 2.2 0 1.3 1 2.3 2.3 2.3 1.5 0 2.6-1.1 2.6-2.9V3h3.1z"/>',
 x:'<path d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z"/>',
 telegram:'<path d="M21.9 4.6 18.7 19.3c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.9 13.3 2.3 11.9c-1-.3-1-1 .2-1.5l17.9-6.9c.8-.3 1.6.2 1.5 1.1z"/>',
 copy:'<path d="M10.6 13.4a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 1 0-6.4-6.4l-1.7 1.7 1.4 1.4 1.7-1.7a2.5 2.5 0 1 1 3.6 3.6l-3 3a2.5 2.5 0 0 1-3.6 0l-1.4 1.4zM13.4 10.6a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 1 0 6.4 6.4l1.7-1.7-1.4-1.4-1.7 1.7a2.5 2.5 0 1 1-3.6-3.6l3-3a2.5 2.5 0 0 1 3.6 0l1.4-1.4z"/>',
 more:'<path d="M18 16.1a3 3 0 0 0-2 .8L8.9 12.7a3.3 3.3 0 0 0 0-1.4l7-4.1a3 3 0 1 0-.9-1.7l-7 4.1a3 3 0 1 0 0 4.8l7.1 4.2a3 3 0 1 0 2.9-2.5z"/>',
 share:'<path d="M18 16.1a3 3 0 0 0-2 .8L8.9 12.7a3.3 3.3 0 0 0 0-1.4l7-4.1a3 3 0 1 0-.9-1.7l-7 4.1a3 3 0 1 0 0 4.8l7.1 4.2a3 3 0 1 0 2.9-2.5z"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+ICONS[n]+'</svg>';}
function shareHTML(kind,title,url,compact){
  var text=title+' \u2014 Follow the Curiosity';
  var eu=encodeURIComponent(url),et=encodeURIComponent(text),ett=encodeURIComponent(title);
  var items=[
   {k:'facebook',label:pp('Facebook','\u0641\u06cc\u0633 \u0628\u06a9','\u092b\u0947\u0938\u092c\u0941\u0915'),
    href:'https://www.facebook.com/sharer/sharer.php?u='+eu},
   {k:'whatsapp',label:pp('WhatsApp','\u0648\u0627\u0679\u0633 \u0627\u06cc\u067e','\u0935\u094d\u0939\u093e\u091f\u094d\u0938\u090f\u092a'),
    href:'https://wa.me/?text='+encodeURIComponent(text+'\n'+url)},
   {k:'instagram',label:pp('Instagram','\u0627\u0646\u0633\u0679\u0627\u06af\u0631\u0627\u0645','\u0907\u0902\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e'),copy:'instagram'},
   {k:'tiktok',label:pp('TikTok','\u0679\u06a9 \u0679\u0627\u06a9','\u091f\u093f\u0915\u091f\u0949\u0915'),copy:'tiktok'},
   {k:'x',label:pp('X','\u0627\u06cc\u06a9\u0633','\u090f\u0915\u094d\u0938'),
    href:'https://x.com/intent/post?text='+ett+'&url='+eu},
   {k:'telegram',label:pp('Telegram','\u0679\u06cc\u0644\u06cc \u06af\u0631\u0627\u0645','\u091f\u0947\u0932\u0940\u0917\u094d\u0930\u093e\u092e'),
    href:'https://t.me/share/url?url='+eu+'&text='+et},
   {k:'copy',label:pp('Copy Link','\u0644\u0646\u06a9 \u06a9\u0627\u067e\u06cc \u06a9\u0631\u06cc\u06ba','\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0915\u0930\u0947\u0902'),copy:'copy'}
  ];
  if(navigator.share)items.push({k:'more',
    label:pp('More','\u0645\u0632\u06cc\u062f','\u0914\u0930 \u0935\u093f\u0915\u0932\u094d\u092a'),native:true});
  var head=kind==='book'
    ?pp('Share this book','\u0627\u0633 \u06a9\u062a\u0627\u0628 \u06a9\u0648 \u0634\u06cc\u0626\u0631 \u06a9\u0631\u06cc\u06ba','\u0907\u0938 \u0915\u093f\u0924\u093e\u092c \u0915\u094b \u0938\u093e\u091d\u093e \u0915\u0930\u0947\u0902')
    :pp('Share this article','\u0627\u0633 \u0645\u0636\u0645\u0648\u0646 \u06a9\u0648 \u0634\u06cc\u0626\u0631 \u06a9\u0631\u06cc\u06ba','\u0907\u0938 \u0932\u0947\u0916 \u0915\u094b \u0938\u093e\u091d\u093e \u0915\u0930\u0947\u0902');
  function aria(it){
    if(it.copy==='copy')return it.label;
    if(it.native)return pp('More sharing options','\u0645\u0632\u06cc\u062f \u0634\u06cc\u0626\u0631 \u06a9\u06d2 \u0637\u0631\u06cc\u0642\u06d2','\u0914\u0930 \u0938\u093e\u091d\u093e \u0915\u0930\u0928\u0947 \u0915\u0947 \u0935\u093f\u0915\u0932\u094d\u092a');
    return lang()==='ur'?it.label+' \u067e\u0631 \u0634\u06cc\u0626\u0631 \u06a9\u0631\u06cc\u06ba'
      :lang()==='hi'?it.label+' \u092a\u0930 \u0938\u093e\u091d\u093e \u0915\u0930\u0947\u0902'
      :'Share on '+it.label;
  }
  return '<div class="ftc-share'+(compact?' ftc-share-compact':'')+'" data-share-kind="'+kind
    +'" data-share-title="'+escS(title)+'" data-share-url="'+escS(url)+'">'
    +'<span class="ftc-share-head">'+icon('share')+escS(head)+'</span>'
    +'<span class="ftc-share-btns">'+items.map(function(it){
      var inner=icon(it.k);
      var cls='ftc-share-btn ftc-share-'+it.k;
      if(it.href)return '<a class="'+cls+'" href="'+escS(it.href)
        +'" target="_blank" rel="noopener noreferrer" aria-label="'+escS(aria(it))+'" title="'+escS(it.label)+'">'+inner+'</a>';
      return '<button type="button" class="'+cls+'" aria-label="'+escS(aria(it))+'" title="'+escS(it.label)+'"'
        +(it.native?' data-share-native="1"':' data-share-copy="'+it.copy+'"')+'>'+inner+'</button>';
    }).join('')+'</span></div>';
}
window.__ftcShareHTML=shareHTML;
var toastEl=null,toastTimer=null;
function toast(msg){
  if(!toastEl){toastEl=document.createElement('div');toastEl.className='ftc-share-toast';
    toastEl.setAttribute('role','status');toastEl.setAttribute('aria-live','polite');
    document.body.appendChild(toastEl);}
  toastEl.textContent=msg;toastEl.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove('show');},3400);
}
function copyFallback(txt){
  return new Promise(function(resolve,reject){
    var ta=document.createElement('textarea');ta.value=txt;
    ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);
    ta.focus();ta.select();
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}
    ta.remove();ok?resolve():reject(new Error('copy failed'));
  });
}
function copyText(txt){
  if(navigator.clipboard&&window.isSecureContext)
    return navigator.clipboard.writeText(txt).catch(function(){return copyFallback(txt);});
  return copyFallback(txt);
}
document.addEventListener('click',function(e){
  var btn=e.target.closest?e.target.closest('[data-share-copy],[data-share-native]'):null;
  if(!btn)return;
  var bar=btn.closest('.ftc-share');if(!bar)return;
  var url=bar.getAttribute('data-share-url')||location.href;
  var title=bar.getAttribute('data-share-title')||document.title;
  if(btn.hasAttribute('data-share-native')){
    if(navigator.share)navigator.share({title:title,
      text:title+' \u2014 Follow the Curiosity',url:url}).catch(function(){});
    return;
  }
  var where=btn.getAttribute('data-share-copy'); /* ftc-mascot-topleft-share-brand-20261217 */
  if(where==='instagram')window.open('https://www.instagram.com/','_blank','noopener');
  else if(where==='tiktok')window.open('https://www.tiktok.com/upload','_blank','noopener');
  copyText(url).then(function(){
    if(where==='instagram')toast(pp('Link copied \u2014 paste it in Instagram',
      '\u0644\u0646\u06a9 \u06a9\u0627\u067e\u06cc \u06c1\u0648 \u06af\u06cc\u0627 \u2014 \u0627\u0646\u0633\u0679\u0627\u06af\u0631\u0627\u0645 \u067e\u0631 \u067e\u06cc\u0633\u0679 \u06a9\u0631\u06cc\u06ba',
      '\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0939\u094b \u0917\u092f\u093e \u2014 \u0907\u0902\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e \u092a\u0930 \u092a\u0947\u0938\u094d\u091f \u0915\u0930\u0947\u0902'));
    else if(where==='tiktok')toast(pp('Link copied \u2014 paste it in TikTok',
      '\u0644\u0646\u06a9 \u06a9\u0627\u067e\u06cc \u06c1\u0648 \u06af\u06cc\u0627 \u2014 \u0679\u06a9 \u0679\u0627\u06a9 \u067e\u0631 \u067e\u06cc\u0633\u0679 \u06a9\u0631\u06cc\u06ba',
      '\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0939\u094b \u0917\u092f\u093e \u2014 \u091f\u093f\u0915\u091f\u0949\u0915 \u092a\u0930 \u092a\u0947\u0938\u094d\u091f \u0915\u0930\u0947\u0902'));
    else toast(pp('Link copied!','\u0644\u0646\u06a9 \u06a9\u0627\u067e\u06cc \u06c1\u0648 \u06af\u06cc\u0627!','\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0939\u094b \u0917\u092f\u093e!'));
  }).catch(function(){
    toast(pp('Could not copy \u2014 copy the link from the address bar',
      '\u0644\u0646\u06a9 \u06a9\u0627\u067e\u06cc \u0646\u06c1\u06cc\u06ba \u06c1\u0648\u0627 \u2014 \u0627\u06cc\u0688\u0631\u06cc\u0633 \u0628\u0627\u0631 \u0633\u06d2 \u06a9\u0627\u067e\u06cc \u06a9\u0631\u06cc\u06ba',
      '\u0932\u093f\u0902\u0915 \u0915\u0949\u092a\u0940 \u0928\u0939\u0940\u0902 \u0939\u0941\u0906 \u2014 \u090f\u0921\u094d\u0930\u0947\u0938 \u092c\u093e\u0930 \u0938\u0947 \u0915\u0949\u092a\u0940 \u0915\u0930\u0947\u0902'));
  });
});
function setHash(h){try{history.replaceState(null,'',h);}catch(e){}}
function articleShare(){
  var body=document.getElementById('articleBody');
  if(!body||!window.openStoryId||body.querySelector('.ftc-share'))return;
  var s=null;(window.STORIES||[]).forEach(function(x){if(x.id===window.openStoryId)s=x;});
  if(!s)return;
  var title=window.L?L(s.title):(s.title&&s.title.en)||'';
  var url=BASE+'/'+lang()+'/'+encodeURIComponent(s.id)+'/';
  var listen=body.querySelector('.listen-bar');
  if(listen)listen.insertAdjacentHTML('afterend',shareHTML('article',title,url,true));
  var related=body.querySelector('.related');
  if(related)related.insertAdjacentHTML('beforebegin',shareHTML('article',title,url,false));
  else body.insertAdjacentHTML('beforeend',shareHTML('article',title,url,false));
  setHash('#article-'+s.id);
}
function bookShare(){
  var mb=document.getElementById('modalBody');
  if(!mb||!window.openBookId||mb.querySelector('.ftc-share'))return;
  var head=mb.querySelector('.book-modal-head');if(!head)return;
  var b=window.bookById?bookById(window.openBookId):null;if(!b)return;
  var title=window.bookTitle?bookTitle(b):(b.titleEn||'');
  var url=BASE+'/?lang='+lang()+'#book-'+encodeURIComponent(b.id);
  head.insertAdjacentHTML('afterend',shareHTML('book',title,url,true));
  var bodyEl=mb.querySelector('.book-modal-body');
  if(bodyEl)bodyEl.insertAdjacentHTML('beforeend',shareHTML('book',title,url,false));
  setHash('#book-'+b.id);
}
var ab=document.getElementById('articleBody'),mb2=document.getElementById('modalBody');
if(ab)new MutationObserver(articleShare).observe(ab,{childList:true,subtree:true});
if(mb2)new MutationObserver(bookShare).observe(mb2,{childList:true,subtree:true});
function syncHash(){
  var r=document.getElementById('reader'),m=document.getElementById('modal');
  var h=location.hash||'';
  if(h.indexOf('#book-')===0&&m&&!m.classList.contains('open')){
    if(r&&r.classList.contains('open')&&window.openStoryId)setHash('#article-'+window.openStoryId);
    else setHash(location.pathname+location.search);
  }else if(h.indexOf('#article-')===0&&r&&!r.classList.contains('open')
      &&!(m&&m.classList.contains('open'))){
    setHash(location.pathname+location.search);
  }
}
['reader','modal'].forEach(function(id){
  var el=document.getElementById(id);
  if(el)new MutationObserver(syncHash).observe(el,{attributes:true,attributeFilter:['class']});
});
function openFromHash(){
  var h=location.hash||'';
  var ma=h.match(/^#article-(.+)$/),mbk=h.match(/^#book-(.+)$/);
  try{
    if(ma&&window.openArticle)openArticle(decodeURIComponent(ma[1]));
    else if(mbk)location.href='/library/?lang='+(window.LANG||'en')+'#'+encodeURIComponent(decodeURIComponent(mbk[1]));
  }catch(e){}
  setTimeout(syncHash,0);
}
window.addEventListener('hashchange',openFromHash);
openFromHash();
})();

/* ftc-home-compact-2026-12-16: category routing + sidebar shuffle.
   Removed homepage sections live in menus: their old goto targets now
   open the matching filtered article view (or the Library / Videos
   page), so no menu item dead-ends. */
function gotoHome(target){
  closeVideosPage();
  function toStories(cat,desk,q){
    storiesExpanded=false;activeCat=cat;activeDesk=desk||null;query=q||'';
    var si=document.getElementById('searchInput');if(si)si.value=query;
    renderCards();
    document.getElementById('stories').scrollIntoView({behavior:'smooth'});
  }
  if(target==='home'){
    storiesExpanded=false;activeCat='all';activeDesk=null;query='';
    var si2=document.getElementById('searchInput');if(si2)si2.value='';
    renderCards();window.scrollTo({top:0,behavior:'smooth'});return;
  }
  if(target==='books'||target==='frombooks'){location.href='/library/?lang='+LANG;return;}
  if(target==='ai-atlas'){toStories('ai',null,'');return;}
  if(target==='giants-deep'){toStories('giants',null,'');return;}
  if(target==='viral'){toStories('viral',null,'');return;}
  if(target==='categories'){document.getElementById('today').scrollIntoView({behavior:'smooth'});return;}
  var el=document.getElementById(target);
  if(el)el.scrollIntoView({behavior:'smooth'});
}
function paintCompactLabels(){
  var lt=document.getElementById('lbTitle'),lx=document.getElementById('lbText'),
      lb=document.getElementById('lbBtn'),st=document.getElementById('shuffleTitle');
  if(lt)lt.textContent=P('Curiosity Library','کیوریوسٹی لائبریری','क्यूरियोसिटी पुस्तकालय');
  if(lx)lx.textContent=P('42 complete free books — 20 English and 22 Urdu, by category — read chapter by chapter and resume exactly where you left off.',
    '42 مکمل مفت کتابیں — 20 انگریزی اور 22 اردو، زمرے کے حساب سے — باب بہ باب پڑھیں اور وہیں سے جاری رکھیں جہاں چھوڑا تھا۔',
    '42 पूरी मुफ़्त किताबें — 20 अंग्रेज़ी और 22 उर्दू, श्रेणी के हिसाब से — अध्याय-दर-अध्याय पढ़ें और वहीं से जारी रखें जहाँ छोड़ा था।');
  if(lb){lb.textContent=P('Open the Library','لائبریری کھولیں','पुस्तकालय खोलें')+' '+(LANG==='ur'?'←':'→');
    lb.href='/library/?lang='+LANG;}
  if(st)st.textContent=P('More to Explore','مزید دیکھیں','और देखें');
}
/* Sidebar shuffle preview: article / book / video / category / question
   previews rotate in one bounded panel (10s), pausing on hover, focus,
   hidden tab and reduced-motion. Prev/next + dots for manual control. */
var SP_MS=10000,spIndex=0,spTimer=null,spStart=0,spRemain=SP_MS,spPauseReasons={};
function spItems(){
  var items=[],seen={};
  ['meta-muse-video-2-image-2-launch','hagia-sophia-underground-tunnels-network','conspiracy-bermuda','ai-open-vs-closed','space-ocean-glint','science-quantum','erra-epic-ai-recovered-120-lost-lines','colosseum-ghost-inscription-domitian'].forEach(function(id){
    for(var i=0;i<STORIES.length;i++)if(STORIES[i].id===id&&STORIES[i].img&&!seen[id]){seen[id]=1;items.push({kind:'article',story:STORIES[i]});break;}
  });
  return items;
}
function spKindLabel(k){
  return k==='article'?P('Article','مضمون','लेख')
    :k==='book'?P('Library Book','لائبریری کی کتاب','पुस्तकालय की किताब')
    :k==='video'?P('YouTube Video','یوٹیوب ویڈیو','यूट्यूब वीडियो')
    :k==='category'?P('Category','زمرہ','श्रेणी')
    :P('Question of the Day','آج کا سوال','आज का सवाल');
}
function spHTML(it){
  var kind='<span class="sp-kind">'+esc(spKindLabel(it.kind))+'</span>';
  if(it.kind==='article'){var s=it.story;
    return '<button type="button" class="sp-card" data-open="'+s.id+'">'
      +'<span class="sp-img"><img src="'+imgFor(s)+'" alt="" loading="lazy">'+kind+'</span>'
      +'<h4>'+esc(L(s.title))+'</h4><p>'+esc(catLabel(s.cat))+' · '+s.mins+' '+esc(t('minRead'))+'</p></button>';}
  if(it.kind==='book'){var b=it.book;
    return '<button type="button" class="sp-card" data-book="'+b.id+'">'
      +'<span class="sp-img" style="background:'+b.cover+'">'+kind+'</span>'
      +'<h4>'+esc(bookTitle(b))+'</h4><p>'+esc(L(b.author))+' · '+esc(catLabel(b.cat))+'</p></button>';}
  if(it.kind==='video'){var v=it.video;
    return '<a class="sp-card" href="'+v.url+'" target="_blank" rel="noopener">'
      +'<span class="sp-img"><img src="'+v.img+'" alt="" loading="lazy">'+kind+'</span>'
      +'<h4>'+esc(v.title)+'</h4><p>'+esc(v.cat)+' · '+esc(v.dur)+'</p></a>';}
  if(it.kind==='category'){var d=it.desk;
    return '<button type="button" class="sp-card" data-cat-tile="'+d.cat+'"'
      +' data-desk-en="'+esc(d.label.en)+'" data-desk-ur="'+esc(d.label.ur)+'"'
      +' data-desk-hi="'+esc(d.label.hi||d.label.en)+'"'+(d.q?' data-q="'+esc(d.q)+'"':'')+'>'
      +'<span class="sp-img"><img src="'+d.img+'" alt="" loading="lazy">'+kind+'</span>'
      +'<h4>'+esc(L(d.label))+'</h4><p>'+esc(L(d.desc))+'</p></button>';}
  return '<button type="button" class="sp-card" data-open="voyager">'
    +'<span class="sp-img"><img src="assets/img/img-013.webp" alt="" loading="lazy">'+kind+'</span>'
    +'<h4>'+esc(t('qText'))+'</h4><p>'+esc(t('qAns'))+'</p></button>';
}
function spPaint(){
  /* helpers are appended after the initial setLang() call, so the
     var initialisers above may not have run yet on first paint */
  if(typeof spIndex!=='number'||isNaN(spIndex))spIndex=0;
  if(typeof SP_MS!=='number')SP_MS=10000;
  if(!spPauseReasons)spPauseReasons={};
  var box=document.getElementById('shufflePreview');if(!box)return;
  var items=spItems();if(!items.length)return;
  spIndex=((spIndex%items.length)+items.length)%items.length;
  box.innerHTML=spHTML(items[spIndex]);
  var dots=document.getElementById('shuffleDots');
  if(dots){var n=Math.min(items.length,8),html='';
    for(var i=0;i<n;i++)html+='<i class="'+(i===spIndex%n?'on':'')+'"></i>';
    dots.innerHTML=html;}
}
function spProgress(ms){
  var sp=document.querySelector('.shuffle-progress span');if(!sp)return;
  var from=Math.max(0,(1-ms/SP_MS)*100);
  sp.style.transition='none';sp.style.width=from+'%';void sp.offsetWidth;
  sp.style.transition='width '+ms+'ms linear';sp.style.width='100%';
}
function spSchedule(ms){
  clearTimeout(spTimer);spRemain=ms;spStart=Date.now();
  spTimer=setTimeout(function(){spStep(1);},ms);spProgress(ms);
}
function spStep(dir){
  var box=document.getElementById('shufflePreview');
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(box&&!reduced){
    box.classList.add('sp-out');
    setTimeout(function(){spIndex+=dir;spPaint();box.classList.remove('sp-out');},380);
  }else{spIndex+=dir;spPaint();}
  if(!Object.keys(spPauseReasons).length&&!reduced)spSchedule(SP_MS);
}
function spPause(r){
  if(spPauseReasons[r])return;
  var first=!Object.keys(spPauseReasons).length;spPauseReasons[r]=1;
  if(!first)return;
  clearTimeout(spTimer);
  spRemain=Math.max(800,spRemain-(Date.now()-spStart));
  var sp=document.querySelector('.shuffle-progress span');
  if(sp){var w=getComputedStyle(sp).width;sp.style.transition='none';sp.style.width=w;}
}
function spResume(r){
  if(!spPauseReasons[r])return;
  delete spPauseReasons[r];
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!Object.keys(spPauseReasons).length&&!reduced)spSchedule(spRemain);
}
function renderSidebarShuffle(){
  var panel=document.getElementById('shufflePanel');if(!panel)return;
  spPaint();
  if(!panel.dataset.spBound){
    panel.dataset.spBound='1';
    panel.addEventListener('mouseenter',function(){spPause('hover');});
    panel.addEventListener('mouseleave',function(){spResume('hover');});
    panel.addEventListener('focusin',function(){spPause('focus');});
    panel.addEventListener('focusout',function(){spResume('focus');});
    document.addEventListener('visibilitychange',function(){
      if(document.hidden)spPause('hidden');else spResume('hidden');});
    var pv=document.getElementById('shufflePrev'),nx=document.getElementById('shuffleNext');
    if(pv)pv.addEventListener('click',function(){spStep(-1);});
    if(nx)nx.addEventListener('click',function(){spStep(1);});
  }
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!Object.keys(spPauseReasons).length&&!reduced)spSchedule(SP_MS);
}


/* ftc-home-bottom-shuffle-2026-12-16 */
(function(){
  var section=document.querySelector('.ftc-home-bottom');
  if(!section)return;
  /* Keep all three blocks in memory; only the selected language
     remains in the DOM, so languages can never overlap on the page. */
  var blocks={};
  section.querySelectorAll('.hb-lang').forEach(function(b){
    blocks[b.getAttribute('data-hb-lang')]=b;
  });
  function showCount(){return window.innerWidth<=760?4:6;}
  function paint(grid){
    var n=showCount();
    [].slice.call(grid.children).forEach(function(c,i){
      c.classList.toggle('hb-hidden',i>=n);
    });
  }
  function applyLang(){
    var lang=document.documentElement.lang;
    if(!blocks[lang])lang='en';
    Object.keys(blocks).forEach(function(k){
      var b=blocks[k];
      if(k===lang){
        b.removeAttribute('hidden');b.removeAttribute('aria-hidden');
        if(b.parentNode!==section)section.appendChild(b);
        var g=b.querySelector('[data-hb-grid]');if(g)paint(g);
      }else{
        b.setAttribute('hidden','');b.setAttribute('aria-hidden','true');
        if(b.parentNode)b.parentNode.removeChild(b);
      }
    });
  }
  applyLang();
  new MutationObserver(applyLang).observe(document.documentElement,
    {attributes:true,attributeFilter:['lang']});
  var rsz=null;
  window.addEventListener('resize',function(){
    clearTimeout(rsz);rsz=setTimeout(applyLang,150);
  });
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var paused=false;
  document.addEventListener('visibilitychange',function(){paused=document.hidden;});
  section.addEventListener('mouseenter',function(){paused=true;});
  section.addEventListener('mouseleave',function(){paused=false;});
  section.addEventListener('focusin',function(){paused=true;});
  section.addEventListener('focusout',function(){paused=false;});
  setInterval(function(){
    if(paused)return;
    var grid=section.querySelector('[data-hb-grid]');
    if(!grid||grid.offsetParent===null)return;
    var n=showCount();
    if(grid.children.length<=n)return;
    [].slice.call(grid.children).slice(0,n).forEach(function(c){
      c.classList.add('hb-fade');
    });
    setTimeout(function(){
      var step=Math.max(1,Math.floor(n/2));
      for(var i=0;i<step;i++)grid.appendChild(grid.children[0]);
      paint(grid);
      [].slice.call(grid.children).forEach(function(c){
        c.classList.remove('hb-fade');
      });
    },420);
  },12000);
})();
/* /ftc-home-bottom-shuffle-2026-12-16 */
