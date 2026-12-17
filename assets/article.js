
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
 var app=b.getAttribute('data-copy'); /* ftc-mascot-topleft-share-brand-20261217 */
 if(app==='instagram')window.open('https://www.instagram.com/','_blank','noopener');
 else if(app==='tiktok')window.open('https://www.tiktok.com/upload','_blank','noopener');
 copyText(url).then(function(){
  toast(app?b.getAttribute('data-copied-in'):b.getAttribute('data-copied'));
 }).catch(function(){toast(url);});});
/* ftc-audio-fix-2026-12-17 */
/* Listen / Sunein — robust article audio, mobile + desktop, en/ur/hi.
   Voice plan: native voice first. Urdu without an Urdu voice falls back
   to a Hindi voice reading Devanagari transliteration, then Arabic/
   Persian, then Roman Urdu on an English/any voice — never silence.
   Short chunks + keep-alive beat desktop Chrome's ~15s auto-pause;
   a no-start watchdog and spurious-cancel retry beat mobile TTS stalls. */
var btn=document.getElementById('listenBtn'),spd=document.getElementById('speedBtn');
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
function ftcListenText(text,mode){
 if(lang!=='ur')return text;
 if(mode==='hi')return urduToDevanagari(text);
 if(mode==='ar')return urduToArabicScript(text);
 if(mode==='roman')return urduToRoman(text);
 return text;}
if(btn&&'speechSynthesis' in window&&window.SpeechSynthesisUtterance){
 var paras=[];
 var h1=document.querySelector('h1');
 if(h1&&h1.textContent.trim())paras.push(h1.textContent.trim());
 [].forEach.call(document.querySelectorAll('#articleText p,#articleText h2'),
  function(el){var t=el.textContent.trim();if(t)paras.push(t);});
 var chunks=[];
 paras.forEach(function(p){
  var text=p.replace(/^##\s*/,'').replace(/https?:\/\/\S+/g,'')
            .replace(/\s+/g,' ').trim();
  if(!text)return;
  var sentences=text.match(/[^.!?؟۔।]+[.!?؟۔।]+["'”’)]*\s*|[^.!?؟۔।]+$/g)||[text];
  sentences.forEach(function(s){
   var rest=s.trim();
   while(rest.length>160){
    var cut=rest.lastIndexOf(' ',160);
    var comma=rest.lastIndexOf(',',160);
    if(comma>90)cut=comma+1;
    if(cut<60)cut=160;
    chunks.push(rest.slice(0,cut).trim());
    rest=rest.slice(cut).trim();}
   if(rest)chunks.push(rest);});});
 var idx=0,playing=false,paused=false,speed=1,token=0,retries=0,fallbacks=0;
 var voice=null,mode='native',keepAlive=null;
 var baseRate=lang==='ur'?0.92:lang==='hi'?0.95:0.98;
 var langTag=lang==='ur'?'ur-PK':lang==='hi'?'hi-IN':'en-US';
 var L={en:['Listen','Pause','Resume','Audio is not available on this device'],
        ur:['سنیں','روکیں','دوبارہ سنیں','اس آلے پر آڈیو دستیاب نہیں'],
        hi:['सुनें','रोकें','फिर सुनें','इस डिवाइस पर ऑडियो उपलब्ध नहीं']}[lang]
       ||['Listen','Pause','Resume','Audio is not available on this device'];
 function label(){
  if(playing)btn.textContent='⏸ '+L[1]+' · '+Math.min(idx+1,chunks.length)+'/'+chunks.length;
  else if(paused)btn.textContent='▶ '+L[2]+' · '+(idx+1)+'/'+chunks.length;
  else btn.textContent='▶ '+L[0];}
 function voiceScore(v){
  var n=(v.name||'').toLowerCase(),sc=0;
  if(/natural|neural|online|premium|enhanced|wavenet|studio/.test(n))sc+=40;
  if(/google|microsoft|apple|siri/.test(n))sc+=18;
  if(/espeak|festival|pico|compact|eloquence/.test(n))sc-=35;
  if(v.default)sc+=4;
  if(v.localService===false)sc+=6;
  return sc;}
 function chooseVoice(skipModes){
  var voices=[];
  try{voices=speechSynthesis.getVoices()||[];}catch(e){}
  if(!voices.length)return false;
  var plan=lang==='ur'
   ?[['ur','native','ur-PK'],['hi','hi','hi-IN'],['ar','ar',null],
     ['fa','ar',null],['en','roman','en-US'],['','roman',null]]
   :lang==='hi'?[['hi','native','hi-IN'],['','native',null]]
   :[['en','native','en-US'],['','native',null]];
  for(var p=0;p<plan.length;p++){
   var prefix=plan[p][0],m=plan[p][1];
   if(skipModes&&skipModes.indexOf(m)>=0&&prefix)continue;
   var best=null,bestScore=-999;
   voices.forEach(function(v){
    var vl=(v.lang||'').toLowerCase().replace('_','-');
    if(prefix&&vl.indexOf(prefix)!==0)return;
    var sc=voiceScore(v);
    if(vl==='ur-pk'||vl==='hi-in'||vl==='en-us'||vl==='en-gb')sc+=14;
    if(sc>bestScore){bestScore=sc;best=v;}});
   if(best){voice=best;mode=m;langTag=plan[p][2]||best.lang||langTag;
    return true;}}
  return false;}
 function stopKeepAlive(){
  if(keepAlive){clearInterval(keepAlive);keepAlive=null;}}
 function fail(){
  playing=false;paused=false;stopKeepAlive();
  btn.textContent='▶ '+L[3];}
 function fallbackRetry(my){
  /* Next voice/mode in the chain, same chunk — do not skip or go silent. */
  if(fallbacks>=4)return false;
  var skip=mode==='native'?['native']
          :mode==='hi'?['native','hi']
          :mode==='ar'?['native','hi','ar']:['native','hi','ar','roman'];
  fallbacks++;
  if(chooseVoice(skip)){
   setTimeout(function(){if(my===token&&playing)speak();},90);
   return true;}
  return false;}
 function speak(){
  if(!playing)return;
  if(idx>=chunks.length){
   idx=0;playing=false;paused=false;stopKeepAlive();label();return;}
  if(!voice)chooseVoice();
  var my=++token,started=false,advanced=false;
  var u=new SpeechSynthesisUtterance(ftcListenText(chunks[idx],mode));
  u.lang=langTag;u.rate=Math.min(3.5,baseRate*speed);u.pitch=1;
  if(voice)u.voice=voice;
  function advance(){
   if(advanced||my!==token||!playing)return;
   advanced=true;idx++;retries=0;label();
   setTimeout(function(){if(my===token&&playing)speak();},220);}
  u.onstart=function(){started=true;};
  u.onend=advance;
  u.onerror=function(e){
   if(advanced||my!==token||!playing)return;
   var err=(e&&e.error)||'';
   if((err==='canceled'||err==='interrupted')&&retries<1){
    advanced=true;retries++;
    setTimeout(function(){if(my===token&&playing)speak();},260);return;}
   advanced=true;
   if(fallbackRetry(my))return;
   if(retries<1){retries++;
    setTimeout(function(){if(my===token&&playing)speak();},260);return;}
   fail();};
  /* No-start watchdog: mobile/desktop TTS sometimes accepts the
     utterance and never speaks (missing voice). Fall back instead. */
  setTimeout(function(){
   if(advanced||started||my!==token||!playing)return;
   advanced=true;
   try{speechSynthesis.cancel();}catch(e){}
   if(fallbackRetry(my))return;
   if(retries<1){retries++;
    setTimeout(function(){if(my===token&&playing)speak();},260);return;}
   fail();},6000);
  /* Stall watchdog: started but never ended (desktop Chrome pause bug
     that keep-alive did not cure) — move on rather than hang forever. */
  setTimeout(function(){
   if(advanced||!started||my!==token||!playing)return;
   try{speechSynthesis.cancel();}catch(e){}
   advance();},
   Math.max(30000,(chunks[idx].length*150)/(baseRate*speed)+15000));
  label();
  try{
   if(speechSynthesis.paused)speechSynthesis.resume();
   speechSynthesis.speak(u);
  }catch(e){if(!fallbackRetry(my))fail();}}
 btn.addEventListener('click',function(){
  if(!chunks.length){fail();return;}
  if(playing){
   playing=false;paused=true;token++;stopKeepAlive();
   try{speechSynthesis.cancel();}catch(e){}
   label();return;}
  var resuming=paused;
  playing=true;paused=false;retries=0;
  if(idx>=chunks.length)idx=0;
  label();
  stopKeepAlive();
  keepAlive=setInterval(function(){
   if(playing&&speechSynthesis.paused){
    try{speechSynthesis.resume();}catch(e){}}},4000);
  chooseVoice();
  /* First tap speaks synchronously inside the gesture (mobile rule);
     resume waits a beat so cancel() does not swallow the utterance. */
  if(resuming)setTimeout(function(){if(playing)speak();},90);
  else speak();});
 if(spd)spd.addEventListener('click',function(){
  speed=speed>=3?1:speed+1;spd.textContent=speed+'x';
  if(playing){
   token++;
   try{speechSynthesis.cancel();}catch(e){}
   setTimeout(function(){if(playing)speak();},90);}});
 if(speechSynthesis.addEventListener)
  speechSynthesis.addEventListener('voiceschanged',function(){
   if(!voice)chooseVoice();});
 try{speechSynthesis.getVoices();}catch(e){}
 window.addEventListener('pagehide',function(){
  token++;playing=false;stopKeepAlive();
  try{speechSynthesis.cancel();}catch(e){}});
 label();
}else if(btn){
 btn.textContent='▶ '+(lang==='ur'?'اس براؤزر میں آڈیو نہیں چلتی'
  :lang==='hi'?'इस ब्राउज़र में ऑडियो नहीं चलता'
  :'Audio not supported on this browser');}
})();

/* ftc-broad-overview-engage-20261217: like + light comments (device-local, static site) */
(function(){
 var box=document.querySelector('.engage');if(!box)return;
 var lang=document.documentElement.lang||'en';
 var slug=(location.pathname.replace(/\/+$/,'').split('/').pop()||'home');
 var likeKey='ftc-like-'+lang+'-'+slug, comKey='ftc-comments-'+lang+'-'+slug;
 function read(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
 function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
 var likeBtn=box.querySelector('.like-btn');
 function paintLike(){var on=!!read(likeKey,false);
  likeBtn.setAttribute('aria-pressed',on?'true':'false');
  likeBtn.querySelector('.heart').textContent=on?'\u2764':'\u2661';
  var ll=on?likeBtn.getAttribute('data-liked'):likeBtn.getAttribute('data-like');likeBtn.setAttribute('aria-label',ll);likeBtn.title=ll;}
 likeBtn.addEventListener('click',function(){write(likeKey,!read(likeKey,false));paintLike();});
 paintLike();
 var list=box.querySelector('.comment-list'),empty=box.querySelector('.comment-empty');
 var form=box.querySelector('.comment-form');
 function render(){
  var items=read(comKey,[]);list.innerHTML='';
  if(empty)empty.style.display=items.length?'none':'';
  items.slice().reverse().forEach(function(it){
   var d=document.createElement('div');d.className='comment-item';
   var head=document.createElement('div');
   var nm=document.createElement('span');nm.className='c-name';nm.textContent=it.name||box.getAttribute('data-anon');
   var wh=document.createElement('span');wh.className='c-when';
   try{wh.textContent=new Date(it.when).toLocaleDateString(lang==='ur'?'ur-PK':lang==='hi'?'hi-IN':'en-GB');}catch(e){}
   head.appendChild(nm);head.appendChild(wh);
   var tx=document.createElement('p');tx.className='c-text';tx.textContent=it.text;
   var del=document.createElement('button');del.type='button';del.className='c-del';
   del.textContent=box.getAttribute('data-delete');
   del.addEventListener('click',function(){
    write(comKey,read(comKey,[]).filter(function(x){return x.id!==it.id;}));render();});
   d.appendChild(head);d.appendChild(tx);d.appendChild(del);list.appendChild(d);});}
 form.addEventListener('submit',function(e){e.preventDefault();
  var name=form.querySelector('[name=cname]').value.trim().slice(0,60);
  var text=form.querySelector('[name=ctext]').value.trim().slice(0,1000);
  if(!text)return;
  var items=read(comKey,[]);
  items.push({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),name:name,text:text,when:Date.now()});
  write(comKey,items.slice(-50));form.reset();render();});
 render();
})();
