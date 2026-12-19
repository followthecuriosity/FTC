
/* ftc-phase0-2026-12-19 urdu-menu */
(function(){
 var L={en:['Home','AI & Tech','History & Science','Claim vs Evidence','About','YouTube'],
        ur:['\u06c1\u0648\u0645','\u0627\u06d2 \u0622\u0626\u06cc \u0627\u0648\u0631 \u0679\u06cc\u06a9','\u062a\u0627\u0631\u06cc\u062e \u0627\u0648\u0631 \u0633\u0627\u0626\u0646\u0633','\u062f\u0639\u0648\u06cc\u0670 \u0628\u0645\u0642\u0627\u0628\u0644\u06c1 \u062b\u0628\u0648\u062a','\u06c1\u0645\u0627\u0631\u06d2 \u0628\u0627\u0631\u06d2 \u0645\u06cc\u06ba','\u06cc\u0648\u0679\u06cc\u0648\u0628']};
 var H=['/','/ai-tech/','/history-science/','/claim-vs-evidence/','/about.html','https://www.youtube.com/@followthecuriosity'];
 function lang(){var l=document.documentElement.lang;if(l==='ur'||l==='en')return l;
  if(location.pathname.indexOf('/ur/')===0)return 'ur';
  try{var s=localStorage.getItem('ftc-lang');if(s==='ur')return 'ur';}catch(e){} return 'en';}
 function style(){if(document.getElementById('p0navcss'))return;var s=document.createElement('style');s.id='p0navcss';
  s.textContent='.nav-links{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;gap:2px;align-items:center}.nav-links::-webkit-scrollbar{display:none}.nav-links .nav-link{white-space:nowrap;flex:0 0 auto;text-decoration:none;color:var(--ink);font-weight:700;font-size:.9rem;padding:9px 10px;border-radius:999px;line-height:1.9}html[lang="ur"] .nav-links .nav-link{font-family:"Noto Nastaliq Urdu",serif;font-size:.95rem;padding:4px 10px}';
  document.head.appendChild(s);}
 function run(){style();
  document.querySelectorAll('[data-lang-btn="hi"]').forEach(function(b){b.remove();});
  document.querySelectorAll('.adslot,#books,#videos,.library-banner-sec').forEach(function(e){e.remove();});
  document.querySelectorAll('a[href*="/library"],a[href="#books"],a[href="#videos"]').forEach(function(a){var li=a.closest('li');(li||a).remove();});
  var nav=document.getElementById('navLinks');if(!nav)return;var t=L[lang()];
  nav.innerHTML=H.map(function(h,i){return '<a class="nav-link" href="'+h+'"'+(i===5?' target="_blank" rel="noopener"':'')+'>'+t[i]+'</a>';}).join('');}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,50);});else setTimeout(run,50);
 setTimeout(run,800);
 new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lang-btn]'))setTimeout(run,60);});
})();
