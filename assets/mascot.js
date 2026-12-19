/* ftc-mascot-every-page-2026-12-16
   Language + dark/light suggestion mascot, active on EVERY page.
   Homepage already ships its own mascot markup (#mascotWrap) — there we
   only add remembered theme. Every other page (article en/ur/hi,
   listings, library + book reader, trust, 404) gets the same rabbit,
   same bubble, same choices. Language choice = ftc-lang, theme choice
   = ftc-theme, both remembered on the device. */
(function(){
'use strict';
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function currentTheme(){
  var t=document.documentElement.getAttribute('data-theme');
  if(t==='dark'||t==='light')return t;
  var s=store('ftc-theme');if(s==='dark'||s==='light')return s;
  /* pages render dark by default; guessing from the phone's system
     theme made the first tap set dark again (no visible change) */
  return 'dark';
}
function applyTheme(t,remember,syncLibrary){
  document.documentElement.setAttribute('data-theme',t);
  if(remember)store('ftc-theme',t);
  /* library reader has its own page theme — keep it in step */
  if(syncLibrary&&document.body&&document.body.dataset&&document.getElementById('themeBtn')){
    document.body.dataset.readTheme=t;store('ftc-library-theme',t);
    var tb=document.getElementById('themeBtn');
    var lang=pageLang();
    tb.textContent=t==='dark'
      ?(lang==='ur'?'روشن صفحہ':lang==='hi'?'हल्का पृष्ठ':'Light page')
      :(lang==='ur'?'تاریک صفحہ':lang==='hi'?'गहरा पृष्ठ':'Dark page');
    tb.setAttribute('aria-pressed',t==='dark'?'true':'false');
  }
  paintThemeLabels();
}
/* remembered theme wins on every page, homepage included */
var savedTheme=store('ftc-theme');
if(savedTheme==='dark'||savedTheme==='light')applyTheme(savedTheme,false,true);
/* ftc-light-persist-20261217: pre-paint script already set the theme; never force dark over a remembered light */
else if(!document.documentElement.getAttribute('data-theme'))document.documentElement.setAttribute('data-theme','dark');
/* no saved choice: library reader keeps its own light/sepia default, untouched */

function pageLang(){
  /* ftc-lang-theme-20261220: the open page decides. Path first, then the
     live html lang (homepage switch) — never a stale ?lang= or saved choice,
     so an English page never shows Urdu words and vice versa. */
  var m=location.pathname.match(/^\/(en|ur|hi)(\/|$)/);if(m)return m[1];
  var h=(document.documentElement.lang||'').slice(0,2);
  if(h==='ur'||h==='hi'||h==='en')return h;
  var q=location.search.match(/[?&]lang=(ur|hi|en)\b/);if(q)return q[1];
  var s=store('ftc-lang');return s==='ur'||s==='hi'?s:'en';
}
function paintThemeLabels(){
  var lang=pageLang(),t=currentTheme();
  document.querySelectorAll('[data-theme-label]').forEach(function(el){
    el.textContent=t==='dark'
      ?(lang==='ur'?'ہلکا':lang==='hi'?'हल्का':'Light')
      :(lang==='ur'?'گہرا':lang==='hi'?'गहरा':'Dark');
  });
  document.querySelectorAll('[data-theme-btn]').forEach(function(b){
    b.setAttribute('aria-label',lang==='ur'?'گہرا / ہلکا انداز':lang==='hi'?'गहरा / हल्का रूप':'Dark / light mode');
  });
}
new MutationObserver(paintThemeLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function P(lang,en,ur,hi){return lang==='ur'?ur:lang==='hi'?hi:en;}

/* homepage: mascot already there — just persist its theme toggles */
if(document.getElementById('mascotWrap')){
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('[data-theme-btn],#mascotTheme')){
      setTimeout(function(){store('ftc-theme',currentTheme());},0);
    }
  });
  return;
}

var LANG=pageLang();
var css=''
/* ftc-mascot-topleft-share-brand-20261217 */
+'.ftc-mascot-wrap{position:fixed;left:max(8px,env(safe-area-inset-left,0px));right:auto;'
+'top:max(8px,env(safe-area-inset-top,0px));bottom:auto;z-index:9990;'
+'display:flex;flex-direction:column;align-items:flex-start;gap:8px;pointer-events:none;'
+'font-family:Archivo,system-ui,sans-serif}'
+'.ftc-mascot-bubble{visibility:hidden;width:min(330px,calc(100vw - 32px));background:#fff;color:#0c1222;'
+'border:2px solid #a97ef0;border-radius:20px;border-top-left-radius:6px;padding:18px 20px;order:2;'
+'box-shadow:0 22px 50px rgba(5,8,25,.35);opacity:0;transform:translateY(14px) scale(.96);'
+'pointer-events:none;transform:translateY(-8px) scale(.96);transition:opacity .4s,transform .4s}'
+'html[data-theme="dark"] .ftc-mascot-bubble{background:#0e1528;color:#eef2fa}'
+'.ftc-mascot-bubble.show{opacity:1;transform:none;pointer-events:auto;visibility:visible}'
+'.ftc-mascot-bubble .mb-title{font-size:1.15rem;font-weight:900;line-height:1.5;'
+'background:linear-gradient(92deg,#0284c7,#6366f1 40%,#9333ea 70%,#db2777);'
+'-webkit-background-clip:text;background-clip:text;color:transparent}'
+'.ftc-mascot-bubble[lang="ur"] .mb-title{font-family:"Noto Nastaliq Urdu",serif;line-height:2.1;font-size:1.25rem}'
+'.ftc-mascot-bubble[lang="hi"] .mb-title{font-family:"Noto Sans Devanagari",sans-serif;line-height:1.7}'
+'.ftc-mascot-bubble p{font-size:.9rem;margin:6px 0 14px;line-height:1.7;opacity:.85}'
+'.ftc-mascot-bubble[lang="ur"] p{font-family:"Noto Nastaliq Urdu",serif;line-height:2.1}'
+'.ftc-mascot-bubble[lang="hi"] p{font-family:"Noto Sans Devanagari",sans-serif;line-height:1.8}'
+'.ftc-mascot-bubble .mb-actions{display:flex;gap:10px;flex-wrap:wrap}'
+'.ftc-mascot-bubble .mb-switch{background:linear-gradient(92deg,#25b8f5,#7d8ff5 35%,#b983f0 65%,#fb7185);'
+'color:#fff;border:0;font-weight:900;padding:10px 20px;border-radius:999px;min-height:46px;'
+'font:inherit;font-size:1rem;cursor:pointer;box-shadow:0 8px 20px rgba(169,126,240,.4)}'
+'.ftc-mascot-bubble .mb-switch[lang="ur"]{font-family:"Noto Nastaliq Urdu",serif;line-height:1.9}'
+'.ftc-mascot-bubble .mb-switch[lang="hi"]{font-family:"Noto Sans Devanagari",sans-serif}'
+'.ftc-mascot-bubble .mb-later{background:rgba(127,140,180,.16);color:inherit;'
+'border:1.5px solid rgba(127,140,180,.45);font-weight:800;padding:10px 18px;'
+'border-radius:999px;min-height:46px;font:inherit;cursor:pointer}'
+'.ftc-mascot-bubble[lang="ur"] .mb-later{font-family:"Noto Nastaliq Urdu",serif;line-height:1.9}'
+'.ftc-mascot-bubble[lang="hi"] .mb-later{font-family:"Noto Sans Devanagari",sans-serif}'
+'.ftc-mascot-bubble .mb-theme{display:inline-flex;align-items:center;gap:8px;margin-top:12px;'
+'background:transparent;border:1.5px solid rgba(127,140,180,.45);color:inherit;font-weight:800;'
+'padding:9px 16px;border-radius:999px;min-height:44px;font:inherit;cursor:pointer}'
+'.ftc-mascot-bubble[lang="ur"] .mb-theme{font-family:"Noto Nastaliq Urdu",serif;line-height:1.9}'
+'.ftc-mascot-bubble[lang="hi"] .mb-theme{font-family:"Noto Sans Devanagari",sans-serif}'
+'.ftc-mascot-bubble .mb-theme svg{width:17px;height:17px;fill:none;stroke:#f59e0b;stroke-width:2.2;stroke-linecap:round}'
+'.ftc-mascot-btn{pointer-events:auto;width:44px;height:44px;border-radius:50%;order:1;border:1.5px solid #a97ef0;background:rgba(255,255,255,.92);'
+'padding:0;position:relative;cursor:pointer;'
+'box-shadow:0 6px 16px rgba(90,60,200,.35);animation:none}'
+'html[data-theme="dark"] .ftc-mascot-btn{background:rgba(14,21,40,.92)}'
+'@keyframes ftcMascotFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}'
+'.ftc-mascot-btn svg{width:100%;height:100%;display:block;overflow:visible}'
+'.ftc-mascot-eye{transform-origin:center;animation:ftcBlink 4.6s infinite}'
+'@keyframes ftcBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.12)}}'
+'.ftc-mascot-arm{transform-origin:88% 62%;animation:ftcWave 2.2s ease-in-out infinite}'
+'@keyframes ftcWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}'
+'.ftc-mascot-hint{position:absolute;left:50px;right:auto;top:12px;bottom:auto;white-space:nowrap;background:#0a0f24;'
+'color:#fff;font-size:.78rem;font-weight:800;padding:7px 13px;border-radius:999px;opacity:0;'
+'transition:opacity .3s;pointer-events:none}'
+'.ftc-mascot-hint[lang="ur"]{font-family:"Noto Nastaliq Urdu",serif;line-height:1.9}'
+'.ftc-mascot-hint[lang="hi"]{font-family:"Noto Sans Devanagari",sans-serif}'
+'.ftc-mascot-wrap:hover .ftc-mascot-hint{opacity:1}'
+'@media(max-width:640px){.ftc-mascot-btn{width:40px;height:40px}.ftc-mascot-hint{display:none}}'
+'@media(prefers-reduced-motion:reduce){.ftc-mascot-btn,.ftc-mascot-eye,.ftc-mascot-arm{animation:none}}'
/* trust pages + 404 follow the remembered theme too */
+'html[data-theme="dark"] body.ftc-plain{background:#070b18!important;color:#eef2fa!important}'
+'html[data-theme="dark"] body.ftc-plain a{color:#c4b5fd}'
+'html[data-theme="light"] body.ftc-darkpage{background:#f5f7fa!important;color:#0c1222!important}'
+'html[data-theme="light"] body.ftc-darkpage .card{background:#fff;border-color:#dde4ee}';
/* ftc-mascot-home-original-article-topleft-20261217: default (listings/library/trust) back to original
   bottom-left; article reading page gets top-left lane class */
css+='.ftc-mascot-wrap{top:auto;bottom:max(14px,calc(env(safe-area-inset-bottom,0px) + 10px));left:max(10px,env(safe-area-inset-left,0px));right:auto}'
+'.ftc-mascot-bubble{order:1;border-radius:20px;border-bottom-left-radius:6px;border-top-left-radius:20px;transform:translateY(14px) scale(.96)}'
+'.ftc-mascot-bubble.show{transform:none}'
+'.ftc-mascot-btn{order:2;width:58px;height:58px;border:0;background:transparent;box-shadow:none;filter:drop-shadow(0 10px 20px rgba(90,60,200,.45));animation:ftcMascotFloat 3.2s ease-in-out infinite}'
+'html[data-theme="dark"] .ftc-mascot-btn{background:transparent}'
+'.ftc-mascot-hint{left:66px;right:auto;top:auto;bottom:16px}'
+'@media(max-width:640px){.ftc-mascot-btn{width:50px;height:50px}}'
/* article reading page ONLY: top-left of the reading page, own
   reserved lane below header, above heading, not on cover */
+'.ftc-mascot-wrap.ftc-mascot-article{position:absolute;top:8px;bottom:auto;left:18px;right:auto;z-index:5}'
+'.ftc-mascot-article .ftc-mascot-btn{order:1;width:44px;height:44px;border:1.5px solid #a97ef0;background:rgba(255,255,255,.92);box-shadow:0 6px 16px rgba(90,60,200,.35);filter:none;animation:none}'
+'html[data-theme="dark"] .ftc-mascot-article .ftc-mascot-btn{background:rgba(14,21,40,.92)}'
+'.ftc-mascot-article .ftc-mascot-bubble{order:2;position:absolute;top:52px;bottom:auto;left:0;right:auto;border-radius:20px;border-top-left-radius:6px;border-bottom-left-radius:20px;transform:translateY(-8px) scale(.96)}'
+'.ftc-mascot-article .ftc-mascot-bubble.show{transform:none}'
+'.ftc-mascot-article .ftc-mascot-hint{left:50px;right:auto;top:12px;bottom:auto}'
+'@media(max-width:760px){.ftc-mascot-wrap.ftc-mascot-article{left:15px;top:8px}.ftc-mascot-article .ftc-mascot-btn{width:40px;height:40px}.ftc-mascot-article .ftc-mascot-bubble{top:48px}}'
+'@media(prefers-reduced-motion:reduce){.ftc-mascot-btn{animation:none}}';
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
/* fonts for the bubble scripts, only if the page lacks them */
if(!document.querySelector('link[href*="Noto+Nastaliq"]')){
  var f=document.createElement('link');f.rel='stylesheet';
  f.href='https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&display=swap';
  document.head.appendChild(f);
}
if(/^\/(about|privacy|contact)/.test(location.pathname))document.body.classList.add('ftc-plain');

var rabbit='<svg viewBox="0 0 120 120" aria-hidden="true"><defs>'
+'<linearGradient id="ftcRabbitGrad" x1="0" y1="0" x2="0" y2="1">'
+'<stop offset="0" stop-color="#f7f3ff"/><stop offset=".55" stop-color="#e7defc"/>'
+'<stop offset="1" stop-color="#cfc0f2"/></linearGradient></defs>'
+'<g class="ftc-mascot-arm"><path d="M94 82 C106 76 111 64 108 52" fill="none" stroke="#cfc0f2" stroke-width="11" stroke-linecap="round"/>'
+'<circle cx="108" cy="50" r="8.5" fill="#ffffff" stroke="#a78bfa" stroke-width="2"/>'
+'<circle cx="108" cy="52" r="3" fill="#f9a8c9"/><circle cx="103.5" cy="46.5" r="1.7" fill="#f9a8c9"/>'
+'<circle cx="108" cy="45" r="1.7" fill="#f9a8c9"/><circle cx="112.5" cy="46.5" r="1.7" fill="#f9a8c9"/></g>'
+'<g><ellipse cx="39" cy="27" rx="11.5" ry="26" transform="rotate(-11 39 27)" fill="url(#ftcRabbitGrad)" stroke="#a78bfa" stroke-width="2.4"/>'
+'<ellipse cx="39" cy="29" rx="5.5" ry="18" transform="rotate(-11 39 29)" fill="#f9a8c9"/></g>'
+'<g><ellipse cx="81" cy="27" rx="11.5" ry="26" transform="rotate(11 81 27)" fill="url(#ftcRabbitGrad)" stroke="#a78bfa" stroke-width="2.4"/>'
+'<ellipse cx="81" cy="29" rx="5.5" ry="18" transform="rotate(11 81 29)" fill="#f9a8c9"/></g>'
+'<ellipse cx="60" cy="78" rx="38" ry="34" fill="url(#ftcRabbitGrad)" stroke="#a78bfa" stroke-width="2.4"/>'
+'<ellipse cx="60" cy="94" rx="20" ry="14" fill="#ffffff"/>'
+'<path d="M50 48 Q56 38 61 46 Q66 38 71 48 Q64 44 60 50 Q56 44 50 48 Z" fill="#b7a6e8"/>'
+'<g class="ftc-mascot-eye"><ellipse cx="45" cy="74" rx="6" ry="8" fill="#2e1065"/><circle cx="47.5" cy="71" r="2.2" fill="#ffffff"/></g>'
+'<g class="ftc-mascot-eye"><ellipse cx="75" cy="74" rx="6" ry="8" fill="#2e1065"/><circle cx="77.5" cy="71" r="2.2" fill="#ffffff"/></g>'
+'<ellipse cx="33" cy="88" rx="6.5" ry="4" fill="#fb7185" opacity=".55"/>'
+'<ellipse cx="87" cy="88" rx="6.5" ry="4" fill="#fb7185" opacity=".55"/>'
+'<path d="M28 90 L14 87 M29 96 L16 98 M92 90 L106 87 M91 96 L104 98" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round"/>'
+'<path d="M55 88 Q60 85 65 88 Q63 93 60 94 Q57 93 55 88 Z" fill="#ec4899"/>'
+'<path d="M60 94 Q60 98 54 99 M60 94 Q60 98 66 99" fill="none" stroke="#9d4edd" stroke-width="2.2" stroke-linecap="round"/>'
+'<rect x="55" y="99" width="10" height="9" rx="2" fill="#ffffff" stroke="#c4b5e8" stroke-width="1.6"/>'
+'<path d="M60 99 L60 108" stroke="#c4b5e8" stroke-width="1.6"/></svg>';

var wrap=document.createElement('div');
wrap.className='ftc-mascot-wrap';wrap.id='ftcMascotWrap';
wrap.innerHTML='<div class="ftc-mascot-bubble" id="ftcMascotBubble" role="dialog"></div>'
+'<span class="ftc-mascot-hint" lang="'+LANG+'" dir="'+(LANG==='ur'?'rtl':'ltr')+'">'
+P(LANG,'Read in Urdu?','انگریزی میں پڑھیں؟','उर्दू या अंग्रेज़ी में पढ़ें?')+'</span>'
+'<button type="button" class="ftc-mascot-btn" id="ftcMascotBtn" aria-haspopup="dialog" aria-expanded="false" '
+'aria-label="'+P(LANG,'Rabbit mascot — switch language or dark / light mode','خرگوش — زبان یا گہرا / ہلکا انداز بدلیں','खरगोश — भाषा या गहरा / हल्का रूप बदलें')+'">'
+rabbit+'</button>';
/* ftc-mascot-home-original-article-topleft-20261217: article reading page -> mascot inside main.wrap
   top-left lane; every other page -> body, bottom-left */
var ftcMain=document.querySelector('main.wrap');
var ftcIsArticle=/^\/(en|ur|hi)\/[^\/]+\/$/.test(location.pathname)
  &&ftcMain&&ftcMain.querySelector(':scope > article');
if(ftcIsArticle){wrap.classList.add('ftc-mascot-article');ftcMain.appendChild(wrap);}
else document.body.appendChild(wrap);
var bubble=document.getElementById('ftcMascotBubble');
var btn=document.getElementById('ftcMascotBtn');
var seen=false,hideTimer=null;

function langURL(target){
  var path=location.pathname;
  if(/^\/(en|ur|hi)(\/|$)/.test(path))
    return path.replace(/^\/(en|ur|hi)/,'/'+target)+location.search+location.hash;
  var q=new URLSearchParams(location.search);q.set('lang',target);
  return path+'?'+q.toString()+location.hash;
}
function themeLabel(){
  return currentTheme()==='dark'
    ?P(LANG,'Light mode','لائٹ موڈ','लाइट मोड')
    :P(LANG,'Dark mode','ڈارک موڈ','डार्क मोड');
}
function showBubble(){
  seen=true;
  var others=[['en','English'],['ur','اردو']]
    .filter(function(x){return x[0]!==LANG;});
  bubble.setAttribute('lang',LANG);
  bubble.dir=LANG==='ur'?'rtl':'ltr';
  bubble.setAttribute('aria-label',P(LANG,'Language suggestion','زبان کی تجویز','भाषा सुझाव'));
  bubble.innerHTML='<div class="mb-title">'
   +P(LANG,'Read in your own language?','اپنی زبان میں پڑھیں؟','अपनी भाषा में पढ़ें?')+'</div>'
   +'<p>'+P(LANG,
     'This website is in English and Urdu — every article and story. One click, and this page is in your language. Your choice is remembered. Dark mode is here too.',
     'یہ ویب سائٹ انگریزی اور اردو میں ہے — ہر مضمون اور کہانی۔ ایک کلک، اور یہی صفحہ آپ کی زبان میں۔ آپ کا انتخاب یاد رکھا جائے گا۔ ڈارک موڈ بھی یہیں ہے۔',
     'यह वेबसाइट अंग्रेज़ी, उर्दू और हिन्दी में पूरी है — हर लेख, विश्लेषण और किताब। एक क्लिक, और यही पृष्ठ आपकी भाषा में। आपकी पसंद याद रखी जाएगी। डार्क मोड भी यहीं है।')+'</p>'
   +'<div class="mb-actions">'
   +others.map(function(x){
      return '<button type="button" class="mb-switch" lang="'+x[0]+'" dir="'+(x[0]==='ur'?'rtl':'ltr')
        +'" data-ftc-mascot-lang="'+x[0]+'">'+x[1]+'</button>';}).join('')
   +'<button type="button" class="mb-later" id="ftcMascotLater">'
   +P(LANG,'Stay in English','اردو ہی ٹھیک ہے','हिन्दी ही ठीक है')+'</button></div>'
   +'<button type="button" class="mb-theme" id="ftcMascotTheme" aria-label="'
   +P(LANG,'Dark / light mode','گہرا / ہلکا انداز','गहरा / हल्का रूप')+'">'
   +'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>'
   +'<span>'+themeLabel()+'</span></button>';
  bubble.classList.add('show');
  btn.setAttribute('aria-expanded','true');
  bubble.querySelectorAll('[data-ftc-mascot-lang]').forEach(function(b){
    b.addEventListener('click',function(){
      store('ftc-lang',b.dataset.ftcMascotLang);
      hideBubble();
      location.href=langURL(b.dataset.ftcMascotLang);
    });
  });
  document.getElementById('ftcMascotLater').addEventListener('click',function(){
    store('ftc-lang',LANG);hideBubble();
  });
  document.getElementById('ftcMascotTheme').addEventListener('click',function(){
    applyTheme(currentTheme()==='dark'?'light':'dark',true,true);
    hideBubble();
  });
  clearTimeout(hideTimer);hideTimer=setTimeout(hideBubble,5000); /* ftc-mascot-autoclose-2026-12-16 */
}
function hideBubble(){
  bubble.classList.remove('show');bubble.innerHTML='';
  btn.setAttribute('aria-expanded','false');clearTimeout(hideTimer);
}
btn.addEventListener('click',function(){
  if(bubble.classList.contains('show'))hideBubble();else showBubble();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')hideBubble();});
document.addEventListener('click',function(e){
  if(bubble.classList.contains('show')&&!wrap.contains(e.target))hideBubble();
});
})();
