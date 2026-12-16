
(function(){
var lang=document.documentElement.lang;
var toastEl=null,timer=null;
function toast(msg){if(!toastEl){toastEl=document.createElement('div');toastEl.className='toast';
 toastEl.setAttribute('role','status');document.body.appendChild(toastEl);}
 toastEl.textContent=msg;toastEl.classList.add('show');
 clearTimeout(timer);timer=setTimeout(function(){toastEl.classList.remove('show');},3400);}
function copyText(t){
 function fb(){return new Promise(function(res,rej){var ta=document.createElement('textarea');
  ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);
  ta.focus();ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}
  ta.remove();ok?res():rej(new Error('copy'));});}
 if(navigator.clipboard&&window.isSecureContext)
  return navigator.clipboard.writeText(t).catch(fb);return fb();}
document.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('[data-copy],[data-native]'):null;if(!b)return;
 var url=location.href,title=document.title;
 if(b.hasAttribute('data-native')){if(navigator.share)
  navigator.share({title:title,url:url}).catch(function(){});return;}
 var app=b.getAttribute('data-copy');
 copyText(url).then(function(){
  toast(app?b.getAttribute('data-copied-in'):b.getAttribute('data-copied'));
 }).catch(function(){toast(url);});});
/* Listen: speak synchronously inside the tap (mobile gesture rule),
   pause = cancel + remember chunk, resume = re-speak that chunk. */
var btn=document.getElementById('listenBtn'),spd=document.getElementById('speedBtn');
if(btn&&'speechSynthesis' in window){
 var paras=[].map.call(document.querySelectorAll('#articleText p,#articleText h2'),
  function(el){return el.textContent.trim();}).filter(Boolean);
 var chunks=[],cur='';
 paras.forEach(function(p){p.split(/(?<=[.!?؟۔])\s+/).forEach(function(s){
  if((cur+' '+s).length>220){if(cur)chunks.push(cur);cur=s;}else cur=cur?cur+' '+s:s;});});
 if(cur)chunks.push(cur);
 var idx=0,playing=false,rate=1,token=0;
 var L={en:['Listen','Pause','Resume'],ur:['\u0633\u0646\u06cc\u06ba','\u0631\u0648\u06a9\u06cc\u06ba','\u062f\u0648\u0628\u0627\u0631\u06c1 \u0633\u0646\u06cc\u06ba'],
        hi:['\u0938\u0941\u0928\u0947\u0902','\u0930\u094b\u0915\u0947\u0902','\u092b\u093f\u0930 \u0938\u0941\u0928\u0947\u0902']}[lang]||['Listen','Pause','Resume'];
 function speak(){
  if(idx>=chunks.length){idx=0;playing=false;btn.textContent='\u25b6 '+L[0];return;}
  var my=++token;
  var u=new SpeechSynthesisUtterance(chunks[idx]);
  u.lang=lang==='ur'?'ur-PK':lang==='hi'?'hi-IN':'en-US';u.rate=rate;
  var vs=speechSynthesis.getVoices().filter(function(v){
   return v.lang&&v.lang.toLowerCase().indexOf(lang)==0;});
  if(vs.length)u.voice=vs[0];
  u.onend=function(){if(my===token&&playing){idx++;speak();}};
  u.onerror=function(e){if(my===token&&playing&&e.error!=='canceled'&&e.error!=='interrupted')
   {idx++;speak();}};
  speechSynthesis.speak(u);}
 btn.addEventListener('click',function(){
  if(playing){playing=false;token++;speechSynthesis.cancel();
   btn.textContent='\u25b6 '+L[2];return;}
  playing=true;btn.textContent='\u23f8 '+L[1];speak();});
 if(spd)spd.addEventListener('click',function(){
  rate=rate>=3?1:rate+1;spd.textContent=rate+'x';
  if(playing){token++;speechSynthesis.cancel();speak();}});
 window.addEventListener('pagehide',function(){speechSynthesis.cancel();});
}else if(btn){btn.disabled=true;}
})();
