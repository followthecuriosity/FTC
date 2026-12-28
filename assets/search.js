/* ftc-search-rank-20261220: relevant search options on every page, en/ur.
   Focus/click shows popular options immediately; typing ranks title first,
   partial + synonym (Urdu/English/Roman Urdu) + near-spelling matches. */
(function(){
 if(/^\/(hi|library)\//.test(location.pathname))return;
 var VER='search-rank-20261220';
 function lang(){
   var l=document.documentElement.lang;
   if(l==='ur'||l==='en')return l;
   if(location.pathname.indexOf('/ur/')===0)return 'ur';
   if(window.LANG==='ur'||window.LANG==='en')return window.LANG;
   try{if(localStorage.getItem('ftc-lang')==='ur')return 'ur';}catch(e){}
   return 'en';
 }
 var TXT={
  en:{ph:'Search articles…',popular:'Popular right now',none:'No match — try a shorter word',article:'Article'},
  ur:{ph:'مضامین تلاش کریں…',popular:'ابھی مقبول',none:'کوئی نتیجہ نہیں — چھوٹا لفظ لکھ کر دیکھیں',article:'مضمون'}
 };
 var CATS={ai:['AI & Tech','اے آئی اور ٹیک'],tech:['Tech','ٹیکنالوجی'],giants:['Tech Giants','ٹیک کمپنیاں'],
  science:['Science','سائنس'],space:['Space','خلا'],history:['History','تاریخ'],wonder:['Wonder','حیرت'],
  claim:['Claim vs Evidence','دعویٰ بمقابلہ ثبوت'],conspiracy:['Claim vs Evidence','دعویٰ بمقابلہ ثبوت'],public:['Public Topics','عوامی موضوعات']};
 var POPULAR=['whatsapp-fake-video-30-second-check','meta-muse-video-2-image-2-launch',
  'anthropic-claude-conjectures-biology-grants-100-million','hagia-sophia-underground-tunnels-network',
  'conspiracy-bermuda','voyager','mars','science-quantum'];
 var SYN={'اے آئی':'ai','ویڈیو':'video','کلاڈ':'claude','واٹس ایپ':'whatsapp','چیٹ جی پی ٹی':'chatgpt',
  'میوز':'muse','میٹا':'meta','گوگل':'google','ایپل':'apple','مریخ':'mars','چاند':'moon','زمین':'earth',
  'تاریخ':'history','سائنس':'science','خلا':'space','کوانٹم':'quantum','فون':'phone','موبائل':'phone mobile',
  'نوکری':'job jobs','روزگار':'job jobs','پیسہ':'money','سونا':'gold','بٹ کوائن':'bitcoin','اہرام':'pyramids',
  'ٹائٹینک':'titanic','برمودا':'bermuda','آیا صوفیہ':'hagia sophia','روبوٹ':'robot','خواب':'dreams',
  'سمندر':'sea ocean','وائرس':'virus','کینسر':'cancer','جعلی':'fake','کہانی':'story history',
  'tareekh':'history تاریخ','chand':'moon چاند','zameen':'earth زمین','khala':'space خلا',
  'naukri':'job نوکری','paisa':'money پیسہ','sona':'gold سونا','jali':'fake جعلی','kahani':'story کہانی',
  'mobile':'phone موبائل','video':'ویڈیو','fake':'جعلی','job':'نوکری','jobs':'نوکری'};
 function norm(s){
   var v=(s||'').toString().toLowerCase()
     .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
     .replace(/\u064A/g,'\u06CC').replace(/\u0643/g,'\u06A9').replace(/\u0629/g,'\u06C1')
     .replace(/\u06BE/g,'\u06C1').replace(/\u0647/g,'\u06C1')
     .replace(/[\u0622\u0623\u0625]/g,'\u0627').replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u06CC')
     .replace(/[\u200C\u200D]/g,' ');
   Object.keys(SYN).forEach(function(k){ if(v.indexOf(k)>-1) v=v.split(k).join(k+' '+SYN[k]); });
   return v.replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 }
 function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 function near(a,b){ /* edit distance <=1, english words only */
   if(Math.abs(a.length-b.length)>1||a.length<5)return false;
   var i=0,j=0,d=0;
   while(i<a.length&&j<b.length){ if(a[i]===b[j]){i++;j++;} else { d++; if(d>1)return false;
     if(a.length>b.length)i++; else if(b.length>a.length)j++; else {i++;j++;} } }
   return d+(a.length-i)+(b.length-j)<=1;
 }
 var INDEX=null,loading=false,waiters=[];
 function loadIndex(cb){
   if(INDEX)return cb();
   waiters.push(cb); if(loading)return; loading=true;
   var s=document.createElement('script'); s.src='/assets/search-index.js?v='+VER;
   s.onload=function(){ INDEX=(window.FTC_SEARCH_INDEX||[]).filter(function(it){return !(it.id==='claude-urdu-voice-sonnet-5-6-free'&&lang()!=='ur');});
     INDEX.forEach(function(it){
       it.tEn=norm(it.en); it.tUr=norm(it.ur);
       it.hay=norm(it.id.replace(/-/g,' ')+' '+it.en+' '+it.ur+' '+it.ke+' '+it.ku+' '+it.cat);
       it.words=it.hay.split(' ');
     });
     var w=waiters; waiters=[]; w.forEach(function(f){f();}); };
   s.onerror=function(){ INDEX=[]; var w=waiters; waiters=[]; w.forEach(function(f){f();}); };
   document.head.appendChild(s);
 }
 function search(q){
   var tokens=norm(q).split(' ').filter(Boolean);
   if(!tokens.length||!INDEX)return [];
   var scored=INDEX.map(function(it){
     var score=0,matched=0;
     tokens.forEach(function(t){
       var best=0;
       if(it.tEn.indexOf(t)===0||it.tUr.indexOf(t)===0)best=10;
       else if(it.tEn.split(' ').concat(it.tUr.split(' ')).some(function(w){return w===t||(t.length>=5&&w.indexOf(t)===0);}))best=7;
       else if(it.words.some(function(w){return w===t;}))best=4;
       else if(t.length>=5&&it.words.some(function(w){return w.indexOf(t)===0;}))best=3;
       else if(it.words.some(function(w){return near(t,w);}))best=2;
       if(best)matched++;
       score+=best;
     });
     return {it:it,score:score,matched:matched};
   }).filter(function(x){return x.matched>0;});
   var full=scored.filter(function(x){return x.matched===tokens.length;});
   var pool=full.length>=3?full:scored;
   return pool.sort(function(a,b){return b.matched-a.matched||b.score-a.score;})
     .slice(0,8).map(function(x){return x.it;});
 }
 /* styles (self-contained so no css cache issue) */
 var style=document.createElement('style');
 style.textContent=
  '.ftc-search-wrap{position:relative;display:flex;align-items:center;gap:8px}'
 +'.ftc-search-wrap input{min-width:0}'
 +'.ftc-search-box{position:absolute;top:calc(100% + 8px);inset-inline-start:0;z-index:9999;'
 +'min-width:min(360px,88vw);max-width:88vw;max-height:min(70dvh,520px);overflow-y:auto;'
 +'background:#0d1430;color:#eef1f8;border:1px solid rgba(255,255,255,.22);border-radius:16px;'
 +'box-shadow:0 18px 44px rgba(0,0,0,.5);text-align:start;padding:6px}'
 +'html[data-theme=light] .ftc-search-box{background:#fff;color:#1c2742;border-color:#dde4ee}'
 +'.ftc-search-box[hidden]{display:none!important}'
 +'.ftc-search-head{font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.7;padding:8px 12px 4px}'
 +'.ftc-search-box a{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:10px;'
 +'color:inherit;text-decoration:none;border-bottom:1px solid rgba(127,127,180,.18)}'
 +'.ftc-search-box a:last-child{border-bottom:0}'
 +'.ftc-search-box a:hover,.ftc-search-box a.active{background:rgba(139,92,246,.2)}'
 +'.ftc-search-kind{font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.75}'
 +'.ftc-search-title{font-size:.94rem;font-weight:700;line-height:1.5;overflow-wrap:anywhere}'
 +'.ftc-search-box[dir=rtl] .ftc-search-title,.ftc-search-box[dir=rtl] .ftc-search-kind,.ftc-search-box[dir=rtl] .ftc-search-head{'
 +'font-family:"Noto Nastaliq Urdu",serif;letter-spacing:normal;line-height:2}'
 +'.ftc-search-empty{padding:12px;font-size:.92rem;opacity:.85}'
 +'.ftc-search-injected{flex:1 1 180px;max-width:320px;background:rgba(255,255,255,.08);'
 +'border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:0 14px;min-height:38px}'
 +'html[data-theme=light] .ftc-search-injected{background:rgba(20,30,70,.06);border-color:#c9d4ea}'
 +'.ftc-search-injected input{flex:1;background:none;border:0;outline:0;color:inherit;font:inherit;padding:8px 2px}'
 +'.ftc-search-injected input::placeholder{opacity:.65}'
 +'.ftc-search-injected[dir=rtl] input{font-family:"Noto Nastaliq Urdu",serif;line-height:2;text-align:right}'
 +'@media(max-width:640px){.ftc-search-injected{flex:1 1 100%;max-width:none;order:9}}';
 document.head.appendChild(style);

 function attach(input,wrap){
   if(input.dataset.ftcSearch)return; input.dataset.ftcSearch='1';
   wrap.classList.add('ftc-search-wrap');
   var box=document.createElement('div');
   box.className='ftc-search-box'; box.hidden=true; box.setAttribute('role','listbox');
   wrap.appendChild(box);
   var items=[],active=-1,timer=null;
   function paint(){
     var l=lang(),t=TXT[l];
     input.placeholder=t.ph; input.setAttribute('aria-label',t.ph);
     box.dir=l==='ur'?'rtl':'ltr';
     if(wrap.classList.contains('ftc-search-injected'))wrap.dir=box.dir;
   }
   function render(list,head){
     var l=lang(),t=TXT[l]; items=list; active=-1; paint();
     if(!list.length){
       box.innerHTML='<div class="ftc-search-empty">'+esc(t.none)+'</div>';
     }else{
       box.innerHTML=(head?'<div class="ftc-search-head">'+esc(head)+'</div>':'')
        +list.map(function(it,i){
           var cat=(CATS[it.cat]||[t.article,t.article])[l==='ur'?1:0];
           return '<a role="option" data-ftc-ss="'+i+'" href="/'+l+'/'+encodeURIComponent(it.id)+'/">'
             +'<span class="ftc-search-kind">'+esc(cat)+'</span>'
             +'<span class="ftc-search-title">'+esc(l==='ur'?(it.ur||it.en):(it.en||it.ur))+'</span></a>';
         }).join('');
     }
     box.hidden=false;
   }
   function show(){
     loadIndex(function(){
       var q=input.value.trim();
       if(!q){
         var pop=POPULAR.map(function(id){return INDEX.filter(function(x){return x.id===id;})[0];}).filter(Boolean);
         render(pop,TXT[lang()].popular);
       }else render(search(q),'');
     });
   }
   input.addEventListener('focus',show);
   input.addEventListener('click',function(){ if(box.hidden)show(); });
   input.addEventListener('input',function(){ clearTimeout(timer); timer=setTimeout(show,90); });
   input.addEventListener('keydown',function(e){
     if(e.key==='Escape'){box.hidden=true;return;}
     if(box.hidden)return;
     var links=box.querySelectorAll('[data-ftc-ss]');
     if(e.key==='ArrowDown'||e.key==='ArrowUp'){
       e.preventDefault(); if(!links.length)return;
       active=e.key==='ArrowDown'?Math.min(active+1,links.length-1):Math.max(active-1,0);
       links.forEach(function(a,i){a.classList.toggle('active',i===active);});
     }else if(e.key==='Enter'){
       if(active>=0&&items[active]){e.preventDefault();location.href='/'+lang()+'/'+encodeURIComponent(items[active].id)+'/';}
       else if(input.value.trim()&&items.length&&!document.getElementById('stories')){
         e.preventDefault();location.href='/'+lang()+'/'+encodeURIComponent(items[0].id)+'/';
       }else box.hidden=true;
     }
   });
   box.addEventListener('mousedown',function(e){
     var a=e.target.closest('[data-ftc-ss]'); if(!a)return;
     e.preventDefault(); location.href=a.getAttribute('href');
   });
   document.addEventListener('click',function(e){ if(!wrap.contains(e.target))box.hidden=true; });
   new MutationObserver(function(){ paint(); if(!box.hidden)show(); })
     .observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
   paint();
 }
 function init(){
   var existing=document.getElementById('searchInput');
   if(existing){ attach(existing,existing.closest('.top-search')||existing.parentElement); return; }
   var host=document.querySelector('header.top .top-in')||document.querySelector('header .top-in')
     ||document.querySelector('body > nav')||document.querySelector('nav');
   if(!host)return;
   var wrap=document.createElement('label');
   wrap.className='ftc-search-injected';
   wrap.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
     +'<input id="searchInput" type="search" autocomplete="off">';
   host.appendChild(wrap);
   attach(wrap.querySelector('input'),wrap);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
