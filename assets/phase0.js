
/* ftc-phase0-2026-12-19 */
(function(){
 function run(){
  document.querySelectorAll('[data-lang-btn="hi"]').forEach(function(b){b.remove();});
  document.querySelectorAll('.adslot,#books,#videos,.library-banner-sec').forEach(function(e){e.remove();});
  document.querySelectorAll('a[href*="/library"],a[href="#books"],a[href="#videos"]').forEach(function(a){var li=a.closest('li');(li||a).remove();});
  var nav=document.getElementById('navLinks');
  if(nav){nav.innerHTML='<a class="nav-link" href="/">Home</a><a class="nav-link" href="/ai-tech/">AI &amp; Tech</a><a class="nav-link" href="/history-science/">History &amp; Science</a><a class="nav-link" href="/claim-vs-evidence/">Claim vs Evidence</a><a class="nav-link" href="/about.html">About</a><a class="nav-link" href="https://www.youtube.com/@followthecuriosity" target="_blank" rel="noopener">YouTube</a>';}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,50);});else setTimeout(run,50);
 setTimeout(run,800);
})();
