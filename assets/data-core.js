
var YT='https://www.youtube.com/@followthecuriosity';
var LANG=(window.__FTC_INITIAL_LANG__==='ur'||window.__FTC_INITIAL_LANG__==='hi')?window.__FTC_INITIAL_LANG__:'en';
var CATS=[
 {key:'all',en:'All',ur:'سب'},
 {key:'ai',en:'AI & New Models',ur:'اے آئی اور نئے ماڈلز',img:'assets/img/img-004.webp',
  desc:{en:'New model launches, AI agents and what actually changed',ur:'نئے ماڈلز کی لانچ، اے آئی ایجنٹس اور اصل تبدیلی'}},
 {key:'tech',en:'Phones, Chips & Future Tech',ur:'فون، چپس اور مستقبل کی ٹیکنالوجی',img:'assets/img/img-005.webp',
  desc:{en:'Phones, chips, drones, robots, apps and the technology coming next',ur:'فون، چپس، ڈرون، روبوٹ، ایپس اور آنے والی ٹیکنالوجی'}},
 {key:'finance',en:'Finance & Markets',ur:'فنانس اور مارکیٹ',img:'assets/img/img-006.webp',
  desc:{en:'Gold, dollar, stock market, crypto and inflation — your money in simple words',ur:'سونا، ڈالر، اسٹاک مارکیٹ، کرپٹو اور مہنگائی — آپ کا پیسہ آسان لفظوں میں'}},
 {key:'giants',en:'Tech Giants',ur:'ٹیک جائنٹس',img:'assets/img/img-007.webp',
  desc:{en:'Google, Apple, Microsoft, Meta, Amazon, Nvidia, OpenAI and SpaceX',ur:'گوگل، ایپل، مائیکروسافٹ، میٹا، ایمازون، اینویڈیا، اوپن اے آئی اور اسپیس ایکس'}},
 {key:'viral',en:'Viral Moments',ur:'وائرل لمحات',img:'assets/img/img-008.webp',
  desc:{en:'What is viral, why it spread, and what is actually true',ur:'کیا وائرل ہے، کیوں پھیلا، اور سچ کیا ہے'}},
 {key:'public',en:'Public Topics',ur:'عوامی موضوعات',img:'assets/img/img-009.webp',
  desc:{en:'The questions everyone is asking — answered daily',ur:'وہ سوال جو سب پوچھ رہے ہیں — روزانہ جواب'}},
 {key:'space',en:'NASA & Space Discoveries',ur:'ناسا اور خلائی دریافتیں',img:'assets/img/img-010.webp',
  desc:{en:'NASA, rockets, planets and stars — and what was just discovered out there',ur:'ناسا، راکٹ، سیارے اور ستارے — اور وہاں ابھی کیا دریافت ہوا'}},
 {key:'history',en:'History & Mysteries',ur:'حیران کن تاریخ',hi:'इतिहास के अनसुलझे रहस्य',img:'assets/img/img-011.webp',
  desc:{en:'Lost cities, erased names and the mysteries the past left behind',ur:'گمشدہ شہر، مٹے نام اور ماضی کے چھوڑے ہوئے راز',hi:'खोए शहर, मिटाए नाम और बीते कल के अनसुलझे रहस्य'}},
 {key:'science',en:'Science Discoveries',ur:'سائنس کی دریافتیں',img:'assets/img/img-012.webp',
  desc:{en:'New research, health, climate, inventions and answers science just found',ur:'نئی تحقیق، صحت، موسم، ایجادات اور وہ جواب جو سائنس نے حال ہی میں تلاش کیے'}},
 {key:'wonder',en:'Wonder',ur:'حیرت انگیز',img:'assets/img/img-013.webp',
  desc:{en:'Mysteries and questions that refuse to die',ur:'وہ راز اور سوال جو ختم نہیں ہوتے'}}
];

/* Subcategories: five desks inside every main section, named in words a
   common reader understands at first glance (NASA & Space Discoveries,
   not cosmology; Gold & Dollar, not macro-economics). */
var DESK_GROUPS=[
 {key:'scitech',title:{en:'Science & Tech',ur:'سائنس اور ٹیکنالوجی'},
  intro:{en:'AI first, then NASA, the giants, drones and robots, and what science just discovered.',
         ur:'پہلے اے آئی، پھر ناسا، بڑی کمپنیاں، ڈرون اور روبوٹ، اور سائنس کی تازہ دریافتیں۔'},
  desks:[
   {label:{en:'AI & New Models',ur:'اے آئی اور نئے ماڈلز'},goto:'ai-atlas',img:'assets/img/img-004.webp',
    desc:{en:'Which new model launched, what it can really do, and what it costs',ur:'کون سا نیا ماڈل آیا، اصل میں کیا کر سکتا ہے، اور قیمت کیا ہے'}},
   {count:true,label:{en:'NASA & Space Discoveries',ur:'ناسا اور خلائی دریافتیں'},cat:'space',img:'assets/img/img-010.webp',
    desc:{en:'NASA missions, rockets, planets and stars — and what was just found out there',ur:'ناسا کے مشن، راکٹ، سیارے اور ستارے — اور وہاں ابھی کیا دریافت ہوا'}},
   {label:{en:'Tech Giants',ur:'ٹیک جائنٹس'},goto:'giants-deep',img:'assets/img/img-007.webp',
    desc:{en:'Google, Apple, Microsoft, Meta, Amazon, Nvidia, OpenAI and SpaceX',ur:'گوگل، ایپل، مائیکروسافٹ، میٹا، ایمازون، اینویڈیا، اوپن اے آئی اور اسپیس ایکس'}},
   {label:{en:'Drones, Robots & Future Tech',ur:'ڈرون، روبوٹ اور مستقبل کی ٹیکنالوجی'},cat:'tech',q:'drone',img:'assets/img/img-014.webp',
    desc:{en:'Drones, robots, self-driving cars, chips and the best new technology',ur:'ڈرون، روبوٹ، خود چلنے والی گاڑیاں، چپس اور دنیا کی بہترین نئی ٹیکنالوجی'}},
   {count:true,label:{en:'Science Discoveries',ur:'سائنس کی دریافتیں'},cat:'science',img:'assets/img/img-012.webp',
    desc:{en:'Health, climate, inventions and the answers science just found',ur:'صحت، موسم، ایجادات اور وہ جواب جو سائنس نے حال ہی میں تلاش کیے'}}
  ]},
 {key:'finance',title:{en:'Finance',ur:'فنانس'},
  intro:{en:'Gold, the stock market and crypto — the money questions everyone is asking, in simple words.',
         ur:'سونا، اسٹاک مارکیٹ اور کرپٹو — پیسے کے وہ سوال جو سب پوچھ رہے ہیں، آسان لفظوں میں۔'},
  desks:[
   {label:{en:'Gold & Dollar',ur:'سونا اور ڈالر'},cat:'all',q:'gold',img:'assets/img/img-006.webp',
    desc:{en:'Why gold rises, where the dollar is heading, and what it means at home',ur:'سونا کیوں مہنگا ہوتا ہے، ڈالر کدھر جا رہا ہے، اور گھر پر اس کا اثر کیا ہے'}},
   {label:{en:'Stock Market',ur:'اسٹاک مارکیٹ'},cat:'all',q:'stock',img:'assets/img/img-015.webp',
    desc:{en:'Pakistan and world markets — why shares jump and fall, explained simply',ur:'پاکستان اور دنیا کی مارکیٹ — شیئر کیوں اوپر نیچے ہوتے ہیں، آسان وضاحت میں'}},
   {label:{en:'Crypto & Bitcoin',ur:'کرپٹو اور بٹ کوائن'},cat:'finance',q:'crypto',img:'assets/img/img-016.webp',
    desc:{en:'Bitcoin and crypto — what is real, what is hype, and where the risk is',ur:'بٹ کوائن اور کرپٹو — اصل کیا ہے، شور کیا ہے، اور خطرہ کہاں ہے'}},
   {label:{en:'Companies & Business',ur:'کمپنیاں اور کاروبار'},cat:'all',q:'companies',img:'assets/img/img-017.webp',
    desc:{en:'Big companies, earnings, jobs and the business moves behind the headlines',ur:'بڑی کمپنیاں، کمائی، نوکریاں اور خبروں کے پیچھے کاروباری حرکتیں'}},
   {label:{en:'Inflation & Your Money',ur:'مہنگائی اور آپ کا پیسہ'},cat:'all',q:'inflation',img:'assets/img/img-016.webp',
    desc:{en:'Inflation, prices, salaries and savings — the economy at your table',ur:'مہنگائی، قیمتیں، تنخواہ اور بچت — معیشت کا اثر آپ کے گھر تک کیسے پہنچتا ہے'}}
  ]},
 {key:'viralpublic',title:{en:'Viral & Public',ur:'وائرل اور عوامی'},
  intro:{en:'What everyone is sharing and asking — verified first, and the old mysteries checked against evidence.',
         ur:'جو سب شیئر کر رہے ہیں اور پوچھ رہے ہیں — پہلے تصدیق، اور پرانے راز ثبوت کے ساتھ پرکھے ہوئے۔'},
  desks:[
   {count:true,label:{en:'Viral Moments',ur:'وائرل لمحات'},cat:'viral',img:'assets/img/img-008.webp',
    desc:{en:'What is viral, why it spread, and what is actually true',ur:'کیا وائرل ہے، کیوں پھیلا، اور سچ کیا ہے'}},
   {count:true,label:{en:'Public Topics',ur:'عوامی موضوعات'},cat:'public',img:'assets/img/img-009.webp',
    desc:{en:'The questions everyone is asking — answered every day',ur:'وہ سوال جو سب پوچھ رہے ہیں — ہر روز جواب'}},
   {label:{en:'Conspiracy Claims — Checked',ur:'سازشی دعووں کی تحقیق'},cat:'all',q:'conspiracy',img:'assets/img/img-018.webp',
    desc:{en:'Big claims checked against evidence — curiosity first, verdict last',ur:'بڑے دعوے ثبوت کے ساتھ پرکھے ہوئے — پہلے تجسس، آخر میں فیصلہ'}},
   {count:true,label:{en:'History & Mysteries',ur:'حیران کن تاریخ',hi:'इतिहास के अनसुलझे रहस्य'},cat:'history',img:'assets/img/img-011.webp',
    desc:{en:'Lost cities, erased names and tunnels under famous walls',ur:'گمشدہ شہر، مٹے ہوئے نام اور مشہور دیواروں کے نیچے کی سرنگیں',hi:'खोए शहर, मिटाए गए नाम और पुरानी इमारतों के नीचे के रास्ते'}},
   {count:true,label:{en:'Wonder & Unsolved Mysteries',ur:'حیرت انگیز راز'},cat:'wonder',img:'assets/img/img-013.webp',
    desc:{en:'Mysteries and questions that refuse to die',ur:'وہ راز اور سوال جو ختم ہونے کا نام نہیں لیتے'}}
  ]}
];
var LIBRARY_DESKS=[
 {label:{en:'Urdu Translations',ur:'اردو تراجم'},book:'urdu',
  desc:{en:'World books in Urdu translation',ur:'دنیا کی کتابیں اردو ترجمے میں'}},
 {label:{en:'English Books',ur:'انگریزی کتابیں'},book:'english',
  desc:{en:'The original English editions',ur:'اصل انگریزی ایڈیشن'}},
 {label:{en:'Free Classics',ur:'مفت کلاسک کتابیں'},book:'pd',
  desc:{en:'Public-domain classics, read free right here',ur:'کلاسک کتابیں، یہیں مفت پڑھیں'}},
 {label:{en:'Stories From the Books',ur:'کتابوں سے کہانیاں'},goto:'frombooks',
  desc:{en:'Curiosity articles drawn from the great books',ur:'بڑی کتابوں سے نکلی تجسس بھری کہانیاں'}}
];

function catLabel(k){for(var i=0;i<CATS.length;i++)if(CATS[i].key===k)return CATS[i][LANG]||CATS[i].en;return k;}

var T={
en:{watchYt:'Watch on YouTube',searchPh:'Search stories…',latest:'Latest',mastTag:'Where the Question Takes You',mastHint:'Documentaries & Stories in English, Urdu and Hindi',
stories:'Latest Stories',storiesOf:function(c){return c+' Stories';},storiesIntro:'Every documentary as a full article to read alongside the video. Pick a category or search, then tap any card to read the complete story.',
mostRead:'Most Read',qToday:'Question of the Day',qText:'If the Sun suddenly went out, when would we find out?',
qAns:'Sunlight takes about 8 minutes to reach Earth — so for 8 minutes, we would notice nothing at all. Answers to questions like this, every day.',
qBtn:'Read a Story of the Cosmos',subTitle:'Every New Story, First',subText:'Subscribe to the YouTube channel — every new documentary and story reaches you before anyone else.',subBtn:'Subscribe',
soonTitle:'Membership — coming soon.',soonText:'For now, everything on this website is completely free to read.',
videosTitle:'Watch the Documentaries',videosIntro:'Documentaries that are published on the Follow the Curiosity YouTube channel, with the same story as an article right here.',
booksTitle:'Library',booksIntro:'Great informative books of the world — Urdu translations and English originals — across history, science, space, technology and philosophy. Public-domain classics can be read right here, chapter by chapter. For modern copyrighted books you will find an introduction, the key ideas, and where to read or buy them.',
booksNoteTitle:'How reading works here:',booksNote:'books marked “Public Domain” open in our scrollable reader. Books marked “Copyrighted” show a summary and where to get the book — their full text belongs to their authors and publishers.',
soonTitle2:'Membership coming soon',soonText2:'reading is free for everyone right now.',
fromBooksTitle:'Stories From the Books',fromBooksIntro:'Curiosity articles drawn from the great books in our Library. At the end of each article you will find the source book — and a door straight into it.',
updatesTitle:'Daily Updates',updatesIntro:'Short but fascinating news from technology, science and history — daily, brief and in simple language.',
catsTitle:'Categories',catsTitle2:'Categories',aboutTitle:'Behind Every Question There Is a Story',
aboutP1:'Follow the Curiosity tells documentaries and stories in English, Urdu and Hindi — the secrets of the cosmos, the lost pages of history, the wonders of science and the questions of technology. Not just information, but information as a story, so every question leads you to the next.',
aboutP2:'This website is the second home of that journey: an article for every video, daily updates, a Library of great books in Urdu translation and English, and stories that are as fascinating to read as they are to watch.',
visitChannel:'Visit the Channel',websiteTitle:'Website',aboutUs:'About Us',contact:'Contact',privacy:'Privacy Policy',terms:'Terms of Use',followTitle:'Follow',
navVideos2:'Documentaries',navBooks2:'Library',navStories2:'Latest Stories',rights:'All rights reserved.',back:'Back',
navVideos:'Videos',navBooks:'Library',navUpdates:'Daily Updates',minRead:'min read',readFull:'Read full article',featured:'Featured Documentary',videoWord:'Video',urduDoc:'Documentary',
noStory:'No story found',noStorySub:'Try another word, or change the category.',keyFacts:'Key Facts',watchTitle:'Watch This Story on Video',
watchText:'Watch the full documentary with narration on our YouTube channel.',watchBtn:'Watch on YouTube',nextStory:'Next Story',
fromBook:'From the Book',sourceTitle:function(b){return 'This article is drawn from “'+b+'”';},
sourceText:'Want to go deeper? This story comes from a great book in our Library — open it here and keep reading.',
sourceBtn:'Read the Book in the Library',dark:'Dark',light:'Light',
allBooks:'All Books',pdOnly:'Read Here · Public Domain',crOnly:'Copyrighted · Summary',urduBooks:'Urdu Books',englishBooks:'English Books',
pdBadge:'Public-Domain Classic · Read here',crBadge:'Copyrighted · Summary + where to get it',
urduEdition:'Urdu translation',englishOriginal:'English original',translator:'Urdu translator',originalYear:'First published',
openReader:'Open the reader',viewSummary:'Introduction & key ideas',intro:'Introduction',keyIdeas:'Key Ideas',
readHere:'Read This Book Free Here',freeReadBtn:'Read Free — Start Now',freeReadNote:'This is a copyright-free classic, so you can read it here free of charge. No payment, no sign-up.',readHereChapters:'Selected Chapters',readHereNote:'The original work is public domain. Below is our own scrollable reading edition of selected chapters — summarised faithfully in simple language, with short famous passages — not the text of any modern Urdu translation. The named Urdu translation is credited so you can find the full book.',
whereTitle:'Buy This Book Here',whereUrdu:'The Urdu edition is available from major Urdu bookstores and online booksellers in Pakistan. Tap the button below to see the current price and order it.',
whereEnglish:'This book is available in English from major bookstores in Pakistan. Tap the button below to see the current price and order it.',
seeListing:'Buy This Book',affiliateNote:'Disclosure: this is an affiliate link. If you buy the book through it, the seller pays Follow the Curiosity a small commission. The price you pay stays exactly the same — not a rupee more.',fontSize:'Text size',readingProgress:'Reading progress',
pillars:[['Facts','Every story built on research and sources — not guesswork.'],['Truth','The truth as it is — neither exaggerated nor hidden.'],['Clarity','Hard questions in simple language — clear for every age.'],['Curiosity','Where the question takes you — that is where the story begins.']]},
ur:{watchYt:'یوٹیوب پر دیکھیں',searchPh:'کہانی تلاش کریں…',latest:'تازہ',mastTag:'Where the Question Takes You',mastHint:'Documentaries & Stories in English, Urdu and Hindi',
stories:'تازہ کہانیاں',storiesOf:function(c){return c+' کی کہانیاں';},storiesIntro:'ہر دستاویزی فلم کا مکمل مضمون — ویڈیو کے ساتھ پڑھنے کے لیے بھی۔ زمرہ چنیں یا تلاش کریں، اور کسی بھی کارڈ پر کلک کر کے پوری کہانی پڑھیں۔',
mostRead:'سب سے زیادہ پڑ‍ھی گئی',qToday:'آج کا سوال',qText:'اگر سورج اچانک بجھ جائے تو ہمیں پتا کب چلے گا؟',
qAns:'روشنی کو سورج سے زمین تک پہنچنے میں تقریباً 8 منٹ لگتے ہیں — یعنی 8 منٹ تک ہمیں کچھ پتا ہی نہیں چلے گا۔ کائنات کے ایسے ہی سوالوں کے جواب، ہر روز۔',
qBtn:'کائنات کی کہانی پڑھیں',subTitle:'ہر نئی کہانی، سب سے پہلے',subText:'یوٹیوب چینل سبسکرائب کریں — ہر نئی دستاویزی فلم اور کہانی کی خبر سب سے پہلے آپ تک پہنچے گی۔',subBtn:'سبسکرائب کریں',
soonTitle:'رکنیت — جلد آ رہی ہے۔',soonText:'فی الحال اس ویب سائٹ پر سب کچھ بالکل مفت پڑھا جا سکتا ہے۔',
videosTitle:'دستاویزی فلمیں دیکھیں',videosIntro:'وہ دستاویزی فلمیں جو فالو دی کیوریوسٹی کے یوٹیوب چینل پر شائع ہو چکی ہیں، اور وہی کہانی مضمون کی صورت میں یہیں۔',
booksTitle:'لائبریری',booksIntro:'دنیا کی عظیم معلوماتی کتابیں — اردو تراجم اور انگریزی اصل کتابیں — تاریخ، سائنس، کائنات، ٹیکنالوجی اور فلسفے پر۔ پبلک ڈومین کلاسک کتابیں یہیں باب بہ باب پڑھی جا سکتی ہیں۔ جدید کاپی رائٹ کتابوں کا تعارف، اہم خیالات اور یہ معلومات ملیں گی کہ وہ کہاں سے پڑھی یا خریدی جا سکتی ہیں۔',
booksNoteTitle:'یہاں پڑھنے کا طریقہ:',booksNote:'جن کتابوں پر ”پبلک ڈومین“ لکھا ہے وہ ہمارے اسکرول ایبل ریڈر میں کھلتی ہیں۔ جن پر ”کاپی رائٹ“ لکھا ہے ان کا خلاصہ اور حصول کی معلومات دی گئی ہیں — ان کا مکمل متن مصنفین اور ناشرین کا حق ہے۔',
soonTitle2:'رکنیت جلد آ رہی ہے',soonText2:'اس وقت پڑھنا سب کے لیے مفت ہے۔',
fromBooksTitle:'کتابوں سے کہانیاں',fromBooksIntro:'ہماری لائبریری کی عظیم کتابوں سے لی گئی دلچسپ کہانیاں۔ ہر مضمون کے آخر میں ماخذ کتاب ملے گی — اور اسی میں داخلے کا دروازہ بھی۔',
updatesTitle:'روزانہ اپڈیٹس',updatesIntro:'ٹیکنالوجی، سائنس اور تاریخ کی مختصر مگر دلچسپ خبریں — روزانہ، مختصر اور آسان زبان میں۔',
catsTitle:'زمرے',catsTitle2:'زمرے',aboutTitle:'ہر سوال کے پیچھے ایک کہانی ہوتی ہے',
aboutP1:'فالو دی کیوریوسٹی انگریزی، اردو اور ہندی میں دستاویزی فلمیں اور کہانیاں سناتا ہے — کائنات کے راز، تاریخ کے گمشدہ اوراق، سائنس کی حیرت اور ٹیکنالوجی کے سوال۔ صرف معلومات نہیں، بلکہ کہانی کی صورت میں، تاکہ ہر سوال آپ کو اگلے سوال تک لے جائے۔',
aboutP2:'یہ ویب سائٹ اسی سفر کا دوسرا گھر ہے: ہر ویڈیو کا مضمون، روزانہ اپڈیٹس، اردو تراجم اور انگریزی کتابوں کی لائبریری، اور وہ کہانیاں جو پڑھنے میں بھی اتنی ہی دلچسپ ہیں جتنی دیکھنے میں۔',
visitChannel:'چینل دیکھیں',websiteTitle:'ویب سائٹ',aboutUs:'ہمارے بارے میں',contact:'رابطہ',privacy:'پرائیویسی پالیسی',terms:'شرائطِ استعمال',followTitle:'فالو کریں',
navVideos2:'دستاویزی فلمیں',navBooks2:'لائبریری',navStories2:'تازہ کہانیاں',rights:'جملہ حقوق محفوظ ہیں۔',back:'واپس',
navVideos:'ویڈیوز',navBooks:'لائبریری',navUpdates:'روزانہ اپڈیٹس',minRead:'منٹ کا مطالعہ',readFull:'پورا مضمون پڑھیں',featured:'نمایاں دستاویزی فلم',videoWord:'ویڈیو',urduDoc:'دستاویزی فلم',
noStory:'کوئی کہانی نہیں ملی',noStorySub:'دوسرا لفظ آزمائیں یا زمرہ بدل کر دیکھیں۔',keyFacts:'اہم باتیں',watchTitle:'یہ کہانی ویڈیو میں دیکھیں',
watchText:'مکمل دستاویزی فلم ہمارے یوٹیوب چینل پر دیکھیں۔',watchBtn:'یوٹیوب پر دیکھیں',nextStory:'اگلی کہانی',
fromBook:'کتاب سے',sourceTitle:function(b){return 'یہ مضمون ”'+b+'“ سے لیا گیا ہے';},
sourceText:'مزید گہرائی میں جانا چاہتے ہیں؟ یہ کہانی ہماری لائبریری کی ایک عظیم کتاب سے ہے — اسے یہاں کھولیں اور پڑھتے رہیں۔',
sourceBtn:'لائبریری میں کتاب پڑھیں',dark:'ڈارک',light:'لائٹ',
allBooks:'تمام کتابیں',pdOnly:'یہاں پڑھیں · پبلک ڈومین',crOnly:'کاپی رائٹ · خلاصہ',urduBooks:'اردو کتابیں',englishBooks:'انگریزی کتابیں',
pdBadge:'پبلک ڈومین کلاسک · یہاں پڑھیں',crBadge:'کاپی رائٹ · خلاصہ + حصول کی معلومات',
urduEdition:'اردو ترجمہ',englishOriginal:'انگریزی اصل',translator:'اردو مترجم',originalYear:'پہلی اشاعت',
openReader:'ریڈر کھولیں',viewSummary:'تعارف اور اہم خیالات',intro:'تعارف',keyIdeas:'اہم خیالات',
readHere:'یہ کتاب یہاں مفت پڑھیں',freeReadBtn:'مفت پڑھنا شروع کریں',freeReadNote:'یہ کتاب کاپی رائٹ سے آزاد کلاسک ہے، اس لیے آپ اسے یہاں بالکل مفت پڑھ سکتے ہیں۔ نہ قیمت، نہ رجسٹریشن۔',readHereChapters:'منتخب ابواب',readHereNote:'اصل تصنیف پبلک ڈومین ہے۔ نیچے منتخب ابواب کا ہمارا اپنا اسکرول ایبل مطالعاتی ایڈیشن ہے — آسان زبان میں وفاداری سے خلاصہ، مشہور مختصر اقتباسات کے ساتھ — کسی جدید اردو ترجمے کا متن نہیں۔ نامزد اردو ترجمے کا حوالہ اس لیے دیا گیا ہے تاکہ آپ مکمل کتاب تلاش کر سکیں۔',
whereTitle:'یہ کتاب یہاں سے خریدیں',whereUrdu:'اس کتاب کا اردو ایڈیشن پاکستان کے بڑے کتب فروشوں اور آن لائن دکانوں پر ملتا ہے۔ موجودہ قیمت دیکھنے اور کتاب منگوانے کے لیے نیچے والا بٹن دبائیں۔',
whereEnglish:'یہ کتاب انگریزی میں پاکستان کے بڑے کتب فروشوں کے پاس ملتی ہے۔ موجودہ قیمت دیکھنے اور کتاب منگوانے کے لیے نیچے والا بٹن دبائیں۔',
seeListing:'یہ کتاب خریدیں',affiliateNote:'وضاحت: یہ ایفیلیٹ لنک ہے۔ اگر آپ اس لنک سے کتاب خریدیں گے تو بیچنے والے کی طرف سے ہماری ویب سائٹ کو معمولی کمیشن ملے گا۔ آپ کو وہی قیمت دینی ہوگی جو عام طور پر ہوتی ہے، ایک روپیہ بھی زیادہ نہیں۔',fontSize:'متن کا سائز',readingProgress:'مطالعے کی پیش رفت',
pillars:[['حقائق','ہر کہانی تحقیق اور ماخذ پر مبنی — اندازہ نہیں، ثبوت۔'],['سچ','سچ ویسا ہی جیسا ہے — نہ بڑھا چڑھا کر، نہ چھپا کر۔'],['وضاحت','مشکل سوال، آسان زبان میں — ہر عمر کے لیے واضح۔'],['تجسس','جہاں سوال لے جائے — وہیں کہانی شروع ہوتی ہے۔']]}
};

Object.assign(T.en,{
 todayTitle:'Today’s Coverage Desk',navToday:'Today',navCats:'Categories',navToday2:'Today’s Desk',navCats2:'All Categories',navViral2:'Viral Desk',
 todayIntro:'Four desks, updated every day: AI, finance, viral topics, and history and mysteries. Each desk leads with its newest story, and one older curiosity pick rotates back in daily.',
 hubTitle:'All Categories',hubIntro:'Pick your desk. Daily news desks first — AI, tech, finance, tech giants, viral and public topics — then the documentaries, space, history, science and wonder that built this channel.',
 viralTitle:'Viral Desk — Fast, But Verified',viralIntro:'When a moment goes viral, speed matters — but truth matters more. Our viral coverage answers five questions before anything is shared: what happened, where and when, who is the source, what is confirmed, and what happens next.',
 checkTitle:'Before We Publish a Viral Story',openDesk:'Open desk',storiesWord:'stories',editorial:'Editorial Policy',
 bylineDesk:'Follow the Curiosity Desk',tagsLabel:'Topics',
 storiesIntro:'Daily desk coverage and full-length articles in one place — AI models, finance, tech giants, viral moments, public topics, space, history and more.',
 updatesIntro:'The day in short: AI launches, tech moves, finance, tech giants, viral moments and public topics — brief, daily and in simple language.',
 aboutP1:'Follow the Curiosity covers the questions of the day in English, Urdu and Hindi — AI and new model launches, technology, finance, the world’s tech giants, viral moments and public topics, alongside documentaries on the cosmos, history and science.',
 aboutP2:'This website is the second home of that journey: a daily coverage desk, an article for every video, a Library of great books in Urdu translation and English, and stories that are as fascinating to read as they are to watch.'
});
Object.assign(T.ur,{
 todayTitle:'آج کا کوریج ڈیسک',navToday:'آج',navCats:'زمرے',navToday2:'آج کا ڈیسک',navCats2:'تمام زمرے',navViral2:'وائرل ڈیسک',
 todayIntro:'چار ڈیسک، ہر روز تازہ: اے آئی، فنانس، وائرل موضوعات اور حیران کن تاریخ۔ ہر ڈیسک پر سب سے نیا مضمون آگے ہوتا ہے اور ایک پرانا حیران کن انتخاب روز بدل کر واپس آتا ہے۔',
 hubTitle:'تمام زمرے',hubIntro:'اپنا ڈیسک چنیں۔ پہلے روزانہ کے نیوز ڈیسک — اے آئی، ٹیکنالوجی، فنانس، ٹیک جائنٹس، وائرل اور عوامی موضوعات — پھر وہ دستاویزی فلمیں، کائنات، تاریخ، سائنس اور حیرت جن سے یہ چینل بنا۔',
 viralTitle:'وائرل ڈیسک — تیز، مگر تصدیق کے ساتھ',viralIntro:'جب کوئی لمحہ وائرل ہو تو رفتار اہم ہے — مگر سچ اس سے زیادہ۔ ہماری وائرل کوریج کچھ بھی شیئر کرنے سے پہلے پانچ سوالوں کا جواب دیتی ہے: کیا ہوا، کہاں اور کب، ماخذ کون ہے، کیا تصدیق شدہ ہے، اور آگے کیا ہوگا۔',
 checkTitle:'وائرل کہانی شائع کرنے سے پہلے',openDesk:'ڈیسک کھولیں',storiesWord:'کہانیاں',editorial:'ادارتی پالیسی',
 bylineDesk:'فالو دی کیوریوسٹی ڈیسک',tagsLabel:'موضوعات',
 storiesIntro:'روزانہ کی ڈیسک کوریج اور مکمل مضامین ایک ہی جگہ — اے آئی ماڈلز، فنانس، ٹیک جائنٹس، وائرل لمحے، عوامی موضوعات، خلا، تاریخ اور بہت کچھ۔ تلاش اوپر سے کریں، یا اوپر والے حصوں سے اپنے موضوع تک جائیں۔',
 updatesIntro:'دن کا خلاصہ: اے آئی لانچز، ٹیکنالوجی کی حرکتیں، فنانس، ٹیک جائنٹس، وائرل لمحات اور عوامی موضوعات — مختصر، روزانہ اور آسان زبان میں۔',
 aboutP1:'فالو دی کیوریوسٹی انگریزی، اردو اور ہندی میں دن کے سوالوں کی کوریج کرتا ہے — اے آئی اور نئے ماڈلز کی لانچ، ٹیکنالوجی، فنانس، دنیا کے ٹیک جائنٹس، وائرل لمحات اور عوامی موضوعات، کائنات، تاریخ اور سائنس کی دستاویزی فلموں کے ساتھ۔',
 aboutP2:'یہ ویب سائٹ اسی سفر کا دوسرا گھر ہے: روزانہ کا کوریج ڈیسک، ہر ویڈیو کا مضمون، اردو تراجم اور انگریزی کتابوں کی لائبریری، اور وہ کہانیاں جو پڑھنے میں بھی اتنی ہی دلچسپ ہیں جتنی دیکھنے میں۔'
});


Object.assign(T.en,{
 atlasTitle:'AI Model Atlas — Company by Company, Model by Model',navAtlas2:'AI Model Atlas',navGiants2:'Tech Giants Deep Desk',
 atlasIntro:'Simply organised: each company under its official logo mark and name, its full current main line-up underneath (retired legacy models are not listed), and for every model its real capabilities and the real use-case solutions it is best for. Tap a company to open its full model line-up.',
 giantsTitle:'Tech Giants — History, Achievements & Pipeline',
 giantsIntro:'How the world’s biggest technology companies started — from Google and Apple to Nvidia and SpaceX — what they have achieved, and what is in their pipeline now, plus the global competition, America versus China, in simple clarity.',
 viralIntro:'What is trending on X and across the globe, in every niche we cover — AI, tech, finance, giants, public topics, space, history and science. Fast, but verified. If it is not confirmed, we say so plainly.'
});
Object.assign(T.ur,{
 atlasTitle:'اے آئی ماڈل اٹلس — ہر کمپنی، ہر ماڈل',navAtlas2:'اے آئی ماڈل اٹلس',navGiants2:'ٹیک جائنٹس ڈیپ ڈیسک',
 atlasIntro:'سادگی سے ترتیب دیا گیا: ہر کمپنی اپنے سرکاری لوگو اور نام کے نیچے، اس کی مکمل موجودہ مرکزی لائن اپ اس کے تحت (ریٹائرڈ پرانے ماڈل شامل نہیں)، اور ہر ماڈل کی اصل صلاحیتیں اور وہ اصل استعمال جن کے لیے وہ بہترین ہے۔ مکمل ماڈل لائن اپ کھولنے کے لیے کمپنی پر کلک کریں۔',
 giantsTitle:'ٹیک جائنٹس — تاریخ، کامیابیاں اور پائپ لائن',
 giantsIntro:'دنیا کی سب سے بڑی ٹیکنالوجی کمپنیاں کیسے شروع ہوئیں — گوگل اور ایپل سے اینویڈیا اور اسپیس ایکس تک — کیا حاصل کر چکیں، اور اب ان کی پائپ لائن میں کیا ہے۔ ساتھ عالمی مقابلہ، امریکا بمقابلہ چین، سادہ وضاحت میں۔',
 viralIntro:'ایکس پر اور دنیا بھر میں کیا رجحان ہے، ہمارے ہر زمرے میں — اے آئی، ٹیکنالوجی، فنانس، جائنٹس، عوامی موضوعات، کائنات، تاریخ اور سائنس۔ تیز، مگر تصدیق کے ساتھ۔ جو تصدیق شدہ نہ ہو، ہم صاف کہتے ہیں۔'
});

/* articles-first identity + home order (cover / nav / guide) */
Object.assign(T.en,{
 navHome:'Home',navArticles:'Articles',
 mastHint:'Articles, Analysis & Stories in English, Urdu and Hindi',
 mastSub:'New questions every day, verified answers — AI, technology, finance, space, history and viral moments. Read them, or listen.',
 mastCta1:'Read Latest Articles',mastCta2:'Today’s Coverage Desk',
 homeGuideTitle:'Start Here — The Website in Order',
 step1:'Today’s Coverage Desk',step2:'Latest Articles',step3:'All Categories',step4:'AI Model Atlas',step5:'Library',step6:'YouTube Videos',
 searchPh:'Search articles…',stories:'Latest Articles',storiesOf:function(c){return c+' Articles';},
 storiesIntro:'Daily desk coverage and full-length articles in one place — AI models, finance, tech giants, viral moments, public topics, space, history and more. Use search above, or the sections at the top.',
 hubIntro:'Every main section has five desks, named in simple words a common reader understands at first glance — AI & New Models, NASA & Space Discoveries, Drones & Robots, Gold & Dollar, Crypto & Bitcoin, Stock Market. Pick the one that pulls you.',
 subTitle:'Every New Article, First',subText:'Subscribe to the YouTube channel — every new video and article reaches you before anyone else.',
 videosTitle:'From Our YouTube Channel',
 videosIntro:'Every documentary and Short from the Follow the Curiosity YouTube channel — Pompeii, the AI story, Mars, Baghdad, Voyager and more. Most stories are also articles here, to read and listen to.',
 aboutP1:'Follow the Curiosity covers the questions of the day in English, Urdu and Hindi — AI and new model launches, technology, finance, the world’s tech giants, viral moments and public topics, alongside the cosmos, history and science.',
 aboutP2:'This is an articles website: a daily coverage desk, full-length articles you can read or listen to, a Library of great books in Urdu translation and English, and analysis that digs out the truth behind every claim.',
 footAbout:'Articles, analysis and stories in English, Urdu and Hindi — technology, finance, science, history and wonder.',
 navVideos2:'YouTube Videos',navStories2:'Latest Articles',featured:'Featured Article',
 noStory:'No article found',noStorySub:'Try another word, or change the category.'
});
Object.assign(T.ur,{
 navHome:'ہوم',navArticles:'مضامین',
 mastHint:'انگریزی، اردو اور ہندی میں مضامین، تجزیے اور کہانیاں',
 mastSub:'ہر روز نئے سوال، تصدیق شدہ جواب — اے آئی، ٹیکنالوجی، فنانس، کائنات، تاریخ اور وائرل لمحات۔ پڑھیے، یا سنیے۔',
 mastCta1:'تازہ مضامین پڑھیں',mastCta2:'آج کا کوریج ڈیسک',
 homeGuideTitle:'یہاں سے شروع کریں — ویب سائٹ ترتیب سے',
 step1:'آج کا کوریج ڈیسک',step2:'تازہ مضامین',step3:'تمام زمرے',step4:'اے آئی ماڈل اٹلس',step5:'لائبریری',step6:'یوٹیوب ویڈیوز',
 searchPh:'مضمون تلاش کریں…',stories:'تازہ مضامین',storiesOf:function(c){return c+' کے مضامین';},
 storiesIntro:'روزانہ کی ڈیسک کوریج اور مکمل مضامین ایک ہی جگہ — اے آئی ماڈلز، فنانس، ٹیک جائنٹس، وائرل لمحے، عوامی موضوعات، خلا، تاریخ اور بہت کچھ۔ تلاش اوپر سے کریں، یا اوپر والے حصوں سے اپنے موضوع تک جائیں۔',
 hubIntro:'ہر بڑے حصے کے اندر پانچ ڈیسک ہیں، اور نام اتنے سادہ کہ عام پڑھنے والا پہلی نظر میں سمجھ جائے — اے آئی اور نئے ماڈلز، ناسا اور خلائی دریافتیں، ڈرون اور روبوٹ، سونا اور ڈالر، کرپٹو اور بٹ کوائن، اسٹاک مارکیٹ۔ جو ڈیسک کھینچے، وہی چنیں۔',
 subTitle:'ہر نیا مضمون، سب سے پہلے',subText:'یوٹیوب چینل سبسکرائب کریں — ہر نئی ویڈیو اور مضمون کی خبر سب سے پہلے آپ تک پہنچے گی۔',
 videosTitle:'ہمارے یوٹیوب چینل سے',
 videosIntro:'فالو دی کیوریوسٹی یوٹیوب چینل کی تمام دستاویزی فلمیں اور شارٹس — پومپی، اے آئی کی کہانی، مریخ، بغداد، وائجر اور بہت کچھ۔ زیادہ تر کہانیاں مضمون کی صورت میں یہیں بھی ہیں، پڑھنے اور سننے کے لیے۔',
 aboutP1:'فالو دی کیوریوسٹی انگریزی، اردو اور ہندی میں دن کے سوالوں کی کوریج کرتا ہے — اے آئی اور نئے ماڈلز کی لانچ، ٹیکنالوجی، فنانس، دنیا کے ٹیک جائنٹس، وائرل لمحات اور عوامی موضوعات، ساتھ کائنات، تاریخ اور سائنس۔',
 aboutP2:'یہ مضامین کی ویب سائٹ ہے: روزانہ کا کوریج ڈیسک، مکمل مضامین جو پڑھے بھی جا سکتے ہیں اور سنے بھی، اردو تراجم اور انگریزی کتابوں کی لائبریری، اور وہ تجزیہ جو ہر دعوے کے پیچھے چھپا سچ سامنے لاتا ہے۔',
 footAbout:'انگریزی، اردو اور ہندی میں مضامین، تجزیے اور کہانیاں — ٹیکنالوجی، فنانس، سائنس، تاریخ اور حیرت۔',
 navVideos2:'یوٹیوب ویڈیوز',navStories2:'تازہ مضامین',featured:'نمایاں مضمون',
 noStory:'کوئی مضمون نہیں ملا',noStorySub:'دوسرا لفظ آزمائیں یا زمرہ بدل کر دیکھیں۔'
});

/* professional nav + home niches */
Object.assign(T.en,{
 navSciTech:'Science & Tech',navFin:'Finance',navViralPublic:'Viral & Public',navAiModels:'AI & Models',
 subAtlas:'AI Model Atlas',subAiArticles:'AI Articles',subMarkets:'Markets',subCompanies:'Companies',subEconomy:'Economy',
 subDigOut:'Conspiracy Dig-Out',nicheTitle:'One Article From Every Niche',trendingTitle:'Trending Now'
});
Object.assign(T.ur,{
 navSciTech:'سائنس اور ٹیکنالوجی',navFin:'فنانس',navViralPublic:'وائرل اور عوامی',navAiModels:'اے آئی اور ماڈلز',
 subAtlas:'اے آئی ماڈل اٹلس',subAiArticles:'اے آئی مضامین',subMarkets:'مارکیٹ',subCompanies:'کمپنیاں',subEconomy:'معیشت',
 subDigOut:'Conspiracy Dig-Out',nicheTitle:'ہر شعبے سے ایک مضمون',trendingTitle:'اس وقت مقبول'
});

function t(k){var v=T[LANG]&&T[LANG][k];return v!==undefined?v:T.en[k];}
function P(en,ur,hi){return LANG==='ur'?ur:(LANG==='hi'?hi:en);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function L(o){if(!o)return '';if(o[LANG])return o[LANG];if(LANG==='hi'&&typeof o.en==='string'&&window.HI_TEXT&&HI_TEXT[o.en])return HI_TEXT[o.en];return o.en;}

/* ftc-nav-headings-hindi-20261218: Hindi nav/headings in Hindi's own
   words (geo rule: India = pure Hindi). Labels only; articles untouched. */
T.hi={
 navHome:'होम',navBooks:'लाइब्रेरी',navSciTech:'विज्ञान और तकनीक',navFin:'वित्त',
 navViralPublic:'वायरल और जन-विषय',navVideos:'वीडियो',navArticles:'लेख',
 navToday:'आज',navCats:'श्रेणियाँ',navToday2:'आज का डेस्क',navCats2:'सभी श्रेणियाँ',
 navViral2:'वायरल डेस्क',navBooks2:'लाइब्रेरी',navStories2:'ताज़ा लेख',
 navVideos2:'यूट्यूब वीडियो',navAtlas2:'AI मॉडल एटलस',navGiants2:'टेक दिग्गज डेस्क',
 navAiModels:'AI और मॉडल',subAtlas:'AI मॉडल एटलस',subAiArticles:'AI लेख',
 subMarkets:'बाज़ार',subCompanies:'कंपनियाँ',subEconomy:'अर्थव्यवस्था',
 subDigOut:'साज़िश के दावों की पड़ताल',
 todayTitle:'आज का कवरेज डेस्क',
 todayIntro:'चार डेस्क, हर दिन ताज़ा: AI, वित्त, वायरल विषय और इतिहास के अनसुलझे रहस्य। हर डेस्क पर सबसे नया लेख आगे रहता है और एक पुराना हैरान करने वाला चुनाव रोज़ बदलकर लौटता है।',
 stories:'ताज़ा लेख',storiesOf:function(c){return c+' के लेख';},storiesWord:'लेख',
 storiesIntro:'रोज़ की डेस्क कवरेज और पूरे लंबे लेख एक ही जगह — AI मॉडल, वित्त, टेक दिग्गज, वायरल पल, जन-विषय, अंतरिक्ष, इतिहास और बहुत कुछ। ऊपर खोजें, या ऊपर के हिस्सों से अपने विषय तक पहुँचें।',
 searchPh:'लेख खोजें…',latest:'ताज़ा',mostRead:'सबसे ज़्यादा पढ़ा गया',
 nicheTitle:'हर क्षेत्र से एक लेख',trendingTitle:'इस समय चर्चा में',
 hubTitle:'सभी श्रेणियाँ',
 hubIntro:'हर बड़े हिस्से में पाँच डेस्क हैं, नाम इतने आसान कि आम पाठक पहली नज़र में समझ जाए — AI और नए मॉडल, नासा और अंतरिक्ष की खोजें, ड्रोन और रोबोट, सोना और डॉलर, क्रिप्टो और बिटकॉइन, शेयर बाज़ार। जो डेस्क खींचे, वही चुनें।',
 viralTitle:'वायरल डेस्क — तेज़, पर जाँच के साथ',
 viralIntro:'एक्स पर और दुनिया भर में क्या चर्चा में है, हमारे हर क्षेत्र में — AI, तकनीक, वित्त, दिग्गज कंपनियाँ, जन-विषय, अंतरिक्ष, इतिहास और विज्ञान। तेज़, लेकिन जाँच के साथ। जो पक्का न हो, हम साफ़ कहते हैं।',
 checkTitle:'वायरल कहानी छापने से पहले',openDesk:'डेस्क खोलें',
 videosTitle:'हमारे यूट्यूब चैनल से',
 videosIntro:'Follow the Curiosity यूट्यूब चैनल की सभी डॉक्यूमेंट्री और शॉर्ट्स — पोम्पेई, AI की कहानी, मंगल, बगदाद, वॉयजर और बहुत कुछ। ज़्यादातर कहानियाँ लेख के रूप में यहीं भी हैं, पढ़ने और सुनने के लिए।',
 booksTitle:'लाइब्रेरी',
 booksIntro:'दुनिया की बड़ी जानकारी भरी किताबें — उर्दू अनुवाद और अंग्रेज़ी मूल किताबें — इतिहास, विज्ञान, अंतरिक्ष, तकनीक और दर्शन पर। पब्लिक डोमेन क्लासिक किताबें यहीं अध्याय-दर-अध्याय पढ़ी जा सकती हैं।',
 fromBooksTitle:'किताबों से कहानियाँ',
 fromBooksIntro:'हमारी लाइब्रेरी की बड़ी किताबों से निकली दिलचस्प कहानियाँ। हर लेख के अंत में स्रोत किताब मिलेगी — और उसी में जाने का रास्ता भी।',
 updatesTitle:'रोज़ के अपडेट',
 updatesIntro:'दिन का सार: AI लॉन्च, तकनीक की हलचल, वित्त, टेक दिग्गज, वायरल पल और जन-विषय — छोटा, रोज़ और आसान भाषा में।',
 atlasTitle:'AI मॉडल एटलस — हर कंपनी, हर मॉडल',
 atlasIntro:'आसान ढंग से रखा गया है: हर कंपनी अपने आधिकारिक लोगो और नाम के नीचे, उसकी पूरी मौजूदा मुख्य लाइन-अप उसके नीचे, और हर मॉडल की असली क्षमताएँ और वे असली काम जिनके लिए वह सबसे अच्छा है। पूरी लाइन-अप खोलने के लिए कंपनी पर क्लिक करें।',
 giantsTitle:'टेक दिग्गज — इतिहास, उपलब्धियाँ और आगे की तैयारी',
 giantsIntro:'दुनिया की सबसे बड़ी तकनीकी कंपनियाँ कैसे शुरू हुईं — गूगल और ऐप्पल से एनवीडिया और स्पेसएक्स तक — क्या हासिल कर चुकीं, और अब उनकी तैयारी में क्या है। साथ में वैश्विक मुक़ाबला, अमेरिका बनाम चीन, आसान शब्दों में।',
 catsTitle:'श्रेणियाँ',catsTitle2:'श्रेणियाँ',
 aboutTitle:'हर सवाल के पीछे एक कहानी होती है',
 aboutP1:'Follow the Curiosity अंग्रेज़ी, उर्दू और हिंदी में दिन के सवालों की कवरेज करता है — AI और नए मॉडल के लॉन्च, तकनीक, वित्त, दुनिया की टेक दिग्गज कंपनियाँ, वायरल पल और जन-विषय, साथ में अंतरिक्ष, इतिहास और विज्ञान।',
 aboutP2:'यह लेखों की वेबसाइट है: रोज़ का कवरेज डेस्क, पूरे लंबे लेख जो पढ़े भी जा सकते हैं और सुने भी, उर्दू अनुवाद और अंग्रेज़ी किताबों की लाइब्रेरी, और वह विश्लेषण जो हर दावे के पीछे छिपा सच सामने लाता है।',
 mastHint:'अंग्रेज़ी, उर्दू और हिंदी में लेख, विश्लेषण और कहानियाँ',
 mastSub:'हर दिन नए सवाल, जाँचे हुए जवाब — AI, तकनीक, वित्त, अंतरिक्ष, इतिहास और वायरल पल। पढ़िए, या सुनिए।',
 mastCta1:'ताज़ा लेख पढ़ें',mastCta2:'आज का कवरेज डेस्क',
 homeGuideTitle:'यहाँ से शुरू करें — वेबसाइट क्रम से',
 step1:'आज का कवरेज डेस्क',step2:'ताज़ा लेख',step3:'सभी श्रेणियाँ',
 step4:'AI मॉडल एटलस',step5:'लाइब्रेरी',step6:'यूट्यूब वीडियो',
 subTitle:'हर नया लेख, सबसे पहले',
 subText:'यूट्यूब चैनल सब्सक्राइब करें — हर नए वीडियो और लेख की ख़बर सबसे पहले आप तक पहुँचेगी।',
 subBtn:'सब्सक्राइब करें',watchYt:'यूट्यूब पर देखें',visitChannel:'चैनल देखें',
 websiteTitle:'वेबसाइट',aboutUs:'हमारे बारे में',contact:'संपर्क',
 privacy:'गोपनीयता नीति',terms:'उपयोग की शर्तें',followTitle:'फ़ॉलो करें',
 editorial:'संपादकीय नीति',rights:'सर्वाधिकार सुरक्षित।',back:'वापस',
 footAbout:'अंग्रेज़ी, उर्दू और हिंदी में लेख, विश्लेषण और कहानियाँ — तकनीक, वित्त, विज्ञान, इतिहास और हैरत।',
 minRead:'मिनट का पाठ',readFull:'पूरा लेख पढ़ें',featured:'ख़ास लेख',
 videoWord:'वीडियो',urduDoc:'डॉक्यूमेंट्री',
 noStory:'कोई लेख नहीं मिला',noStorySub:'दूसरा शब्द आज़माएँ या श्रेणी बदलकर देखें।',
 keyFacts:'ख़ास बातें',watchTitle:'यह कहानी वीडियो में देखें',
 watchText:'पूरी डॉक्यूमेंट्री हमारे यूट्यूब चैनल पर देखें।',watchBtn:'यूट्यूब पर देखें',
 nextStory:'अगली कहानी',fromBook:'किताब से',
 sourceTitle:function(b){return 'यह लेख “'+b+'” से लिया गया है';},
 sourceText:'और गहराई में जाना चाहते हैं? यह कहानी हमारी लाइब्रेरी की एक बड़ी किताब से है — उसे यहाँ खोलें और पढ़ते रहें।',
 sourceBtn:'लाइब्रेरी में किताब पढ़ें',dark:'डार्क',light:'लाइट',
 allBooks:'सभी किताबें',pdOnly:'यहाँ पढ़ें · पब्लिक डोमेन',
 crOnly:'कॉपीराइट · सार',urduBooks:'उर्दू किताबें',englishBooks:'अंग्रेज़ी किताबें',
 pdBadge:'पब्लिक डोमेन क्लासिक · यहाँ पढ़ें',
 crBadge:'कॉपीराइट · सार + पाने की जानकारी',
 urduEdition:'उर्दू अनुवाद',englishOriginal:'अंग्रेज़ी मूल',
 translator:'उर्दू अनुवादक',originalYear:'पहला प्रकाशन',
 openReader:'रीडर खोलें',viewSummary:'परिचय और ख़ास विचार',
 intro:'परिचय',keyIdeas:'ख़ास विचार',
 readHere:'यह किताब यहाँ मुफ़्त पढ़ें',freeReadBtn:'मुफ़्त पढ़ना शुरू करें',
 freeReadNote:'यह किताब कॉपीराइट से मुक्त क्लासिक है, इसलिए आप इसे यहाँ बिल्कुल मुफ़्त पढ़ सकते हैं। न दाम, न रजिस्ट्रेशन।',
 readHereChapters:'चुने हुए अध्याय',
 readHereNote:'मूल कृति पब्लिक डोमेन है। नीचे चुने हुए अध्यायों का हमारा अपना स्क्रॉल वाला पाठ-संस्करण है — आसान भाषा में ईमानदारी से सार, मशहूर छोटे उद्धरणों के साथ — किसी आधुनिक उर्दू अनुवाद का पाठ नहीं।',
 whereTitle:'यह किताब यहाँ से ख़रीदें',
 seeListing:'यह किताब ख़रीदें',
 affiliateNote:'जानकारी: यह एफ़िलिएट लिंक है। अगर आप इस लिंक से किताब ख़रीदेंगे तो बेचने वाले की ओर से हमारी वेबसाइट को मामूली कमीशन मिलेगा। आपको वही दाम देना होगा जो आम तौर पर होता है, एक रुपया भी ज़्यादा नहीं।',
 fontSize:'पाठ का आकार',readingProgress:'पढ़ने की प्रगति',
 bylineDesk:'Follow the Curiosity डेस्क',tagsLabel:'विषय',
 qToday:'आज का सवाल',qText:'अगर सूरज अचानक बुझ जाए तो हमें पता कब चलेगा?',
 qAns:'रोशनी को सूरज से धरती तक पहुँचने में लगभग 8 मिनट लगते हैं — यानी 8 मिनट तक हमें कुछ पता ही नहीं चलेगा। अंतरिक्ष के ऐसे ही सवालों के जवाब, हर दिन।',
 qBtn:'अंतरिक्ष की कहानी पढ़ें',
 soonTitle:'सदस्यता — जल्द आ रही है।',
 soonText:'फ़िलहाल इस वेबसाइट पर सब कुछ बिल्कुल मुफ़्त पढ़ा जा सकता है।',
 soonTitle2:'सदस्यता जल्द आ रही है',soonText2:'इस समय पढ़ना सबके लिए मुफ़्त है।',
 booksNoteTitle:'यहाँ पढ़ने का तरीक़ा:',
 booksNote:'जिन किताबों पर “पब्लिक डोमेन” लिखा है वे हमारे स्क्रॉल वाले रीडर में खुलती हैं। जिन पर “कॉपीराइट” लिखा है उनका सार और पाने की जानकारी दी गई है — उनका पूरा पाठ लेखकों और प्रकाशकों का हक़ है।',
 pillars:[['तथ्य','हर कहानी शोध और स्रोत पर आधारित — अंदाज़ा नहीं, सबूत।'],
          ['सच','सच जैसा है वैसा ही — न बढ़ा-चढ़ाकर, न छिपाकर।'],
          ['स्पष्टता','मुश्किल सवाल, आसान भाषा में — हर उम्र के लिए साफ़।'],
          ['जिज्ञासा','जहाँ सवाल ले जाए — वहीं कहानी शुरू होती है।']]
};
/* Hindi labels for categories, desks and library (keyed by English label) */
var HI_LABELS={
 'All':'सभी','AI & New Models':'AI और नए मॉडल',
 'Phones, Chips & Future Tech':'फ़ोन, चिप्स और आने वाली तकनीक',
 'Finance & Markets':'वित्त और बाज़ार','Tech Giants':'टेक दिग्गज',
 'Viral Moments':'वायरल पल','Public Topics':'जन-विषय',
 'NASA & Space Discoveries':'नासा और अंतरिक्ष की खोजें',
 'Science Discoveries':'विज्ञान की खोजें','Wonder':'हैरत',
 'Science & Tech':'विज्ञान और तकनीक','Finance':'वित्त',
 'Viral & Public':'वायरल और जन-विषय',
 'Drones, Robots & Future Tech':'ड्रोन, रोबोट और आने वाली तकनीक',
 'Gold & Dollar':'सोना और डॉलर','Stock Market':'शेयर बाज़ार',
 'Crypto & Bitcoin':'क्रिप्टो और बिटकॉइन',
 'Companies & Business':'कंपनियाँ और कारोबार',
 'Inflation & Your Money':'महँगाई और आपका पैसा',
 'Conspiracy Claims — Checked':'साज़िश के दावों की पड़ताल',
 'Wonder & Unsolved Mysteries':'हैरत और अनसुलझे रहस्य',
 'Urdu Translations':'उर्दू अनुवाद','English Books':'अंग्रेज़ी किताबें',
 'Free Classics':'मुफ़्त क्लासिक किताबें',
 'Stories From the Books':'किताबों से कहानियाँ'
};
CATS.forEach(function(c){if(!c.hi&&HI_LABELS[c.en])c.hi=HI_LABELS[c.en];});
DESK_GROUPS.forEach(function(g){
 if(g.title&&!g.title.hi&&HI_LABELS[g.title.en])g.title.hi=HI_LABELS[g.title.en];
 (g.desks||[]).forEach(function(d){
  if(d.label&&!d.label.hi&&HI_LABELS[d.label.en])d.label.hi=HI_LABELS[d.label.en];});
});
LIBRARY_DESKS.forEach(function(d){
 if(d.label&&!d.label.hi&&HI_LABELS[d.label.en])d.label.hi=HI_LABELS[d.label.en];});
/* the one English string left in the Urdu dictionary */
T.hi.navUpdates='रोज़ के अपडेट';
T.hi.whereUrdu='इस किताब का उर्दू संस्करण पाकिस्तान के बड़े किताब बेचने वालों और ऑनलाइन दुकानों पर मिलता है। मौजूदा दाम देखने और किताब मँगवाने के लिए नीचे वाला बटन दबाएँ।';
T.hi.whereEnglish='यह किताब अंग्रेज़ी में पाकिस्तान के बड़े किताब बेचने वालों के पास मिलती है। मौजूदा दाम देखने और किताब मँगवाने के लिए नीचे वाला बटन दबाएँ।';
T.ur.subDigOut='سازشی دعووں کی تحقیق';
