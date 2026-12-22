/* ftc-phase0-2026-12-19 qc-fix old pill menu */
(function(){
 var L={en:['Home','AI & Tech','History & Science','Claim vs Evidence','About','YouTube'],
        ur:['ہوم','اے آئی اور ٹیک','تاریخ اور سائنس','دعویٰ بمقابلہ ثبوت','ہمارے بارے میں','یوٹیوب']};
 var H=['/','/ai-tech/','/history-science/','/claim-vs-evidence/','/about.html','https://www.youtube.com/@followthecuriosity'];
 function lang(){var l=document.documentElement.lang;if(l==='ur'||l==='en')return l;
  if(location.pathname.indexOf('/ur/')===0)return 'ur';
  try{var s=localStorage.getItem('ftc-lang');if(s==='ur')return 'ur';}catch(e){} return 'en';}
 function headings(l){
  var map=l==='ur'?{'More to Explore':'مزید دیکھیں','Latest Articles':'تازہ مضامین','Most Read':'سب سے زیادہ پڑھے گئے',"Today’s Coverage Desk":'آج کی کوریج ڈیسک','Today\'s Coverage Desk':'آج کی کوریج ڈیسک'}
                  :{'مزید دیکھیں':'More to Explore','تازہ مضامین':'Latest Articles','سب سے زیادہ پڑھے گئے':'Most Read','آج کی کوریج ڈیسک':'Today’s Coverage Desk'};
  document.querySelectorAll('h2,h3').forEach(function(e){var t=e.textContent.trim();if(map[t])e.textContent=map[t];});
 }
 function run(){
  document.querySelectorAll('[data-lang-btn="hi"]').forEach(function(b){b.remove();});
  document.querySelectorAll('.ticker,.adslot,#books,#videos,.library-banner-sec').forEach(function(e){e.remove();});
  document.querySelectorAll('a[href*="/library"],a[href="#books"],a[href="#videos"]').forEach(function(a){var li=a.closest('li');(li||a).remove();});
  var nav=document.getElementById('navLinks');if(!nav)return;
  var l=lang(),t=L[l];
  if(nav.dataset.p0lang!==l){
   nav.dataset.p0lang=l;
   nav.innerHTML=H.map(function(h,i){
     var cls='nav-main'+(i===0?' nav-home':'');
     return '<span class="nav-item"><a class="'+cls+'" href="'+h+'"'+(i===5?' target="_blank" rel="noopener"':'')+'>'+t[i]+'</a></span>';
   }).join('');
  }
  headings(l);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,50);});else setTimeout(run,50);
 setTimeout(run,800);setTimeout(run,2000);
 new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lang-btn]'))setTimeout(run,80);});
})();

/* ftc-search-rank-20261220: load relevant search everywhere */
(function(){if(/^\/(hi|library)\//.test(location.pathname))return;var s=document.createElement('script');s.src='/assets/search.js?v=search-rank-20261220';s.defer=true;document.head.appendChild(s);})();
