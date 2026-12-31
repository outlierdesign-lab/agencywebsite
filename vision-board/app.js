import {mobileKind,saveImagePanel} from './save-image.js';
const device=mobileKind(navigator);
import {createLibrary} from './matches.js';
import {patterns,paint,colours} from './paper.js?v=6';
import {faceName} from './collage.js?v=6';
import {renderSequential,renderCollage, boardTheme} from './collage.js?v=6';
import {searchUnsplash, trackSelection, configured} from './unsplash.js';
const categories={
'Career & business':['Start my own business','Get my dream job','Build a personal brand','Work remotely','Get promoted','Build a creative studio'],
'Money & wealth':['Grow my income','Build my savings','Buy my dream car','Buy a home','Become debt-free','Financial independence'],
'Health & fitness':['Build strength','Run a marathon','Learn swimming','Sleep better','Feel more energetic','Build a consistent fitness routine'],
'Love & relationships':['Find love','Make time for date nights','Build a deeper connection','Be more present','Celebrate love'],
'Family':['Spend quality time with family','Create family traditions','Plan a family trip','Build a warm and loving home'],
'Travel & experiences':['Travel internationally','Visit Italy','Go on a solo adventure','Explore the mountains','Take a road trip','See the ocean'],
'Friends & community':['Make new friends','Host dinner parties','Find my creative community','Build meaningful friendships'],
'Learning & skills':['Read more books','Learn a language','Become a better photographer','Learn an instrument','Take a creative course'],
'Hobbies & creativity':['Make time for art','Learn pottery','Create something every week','Start a creative project','Play more music'],
'Home & lifestyle':['Design my dream home','Live near nature','Have slower mornings','Develop my personal style','Create a beautiful workspace'],
'Personal growth':['Become more confident','Express myself freely','Follow through on my ideas','Try new things','Live more intentionally'],
'Peace & wellbeing':['Spend more time in nature','Make time for rest','Practice mindfulness','Create a balanced routine','Feel at peace']};
const cats=Object.keys(categories);
const sources=["https://unsplash.com/photos/laptop-near-mug-and-computer-monitor-8WjFJQnb_90","https://unsplash.com/photos/an-aerial-view-of-a-beach-with-umbrellas-and-chairs-3XX2X_4GdZc","https://unsplash.com/photos/a-person-dives-into-the-blue-ocean-water-7peQqKrR7sU","https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%ED%96%87%EB%B9%9B%EC%9D%B4-%EC%B0%BD%EB%AC%B8%EC%9D%84-%ED%86%B5%ED%95%B4-%EC%95%84%EB%8A%91%ED%95%9C-%EB%B0%A9%EC%9C%BC%EB%A1%9C-%EB%93%A4%EC%96%B4%EC%98%B5%EB%8B%88%EB%8B%A4-MApbimzYn9w","https://unsplash.com/de/fotos/nahaufnahme-von-zwei-menschen-die-handchen-halten-KIBDiA_avHw","https://unsplash.com/es/fotos/un-valle-verde-con-un-lago-y-montanas-al-fondo-0NJhvzqjIk8","https://unsplash.com/photos/a-cup-of-coffee-and-an-open-book-on-a-blanket-Cywmn4F_IrI","https://unsplash.com/id/foto/orang-memegang-piring-keramik-putih-bulat-mJQzoKrHuJg","https://images.unsplash.com/photo-1547573854-74d2a71d0826","https://unsplash.com/pt-br/fotografias/um-homem-nadando-no-oceano-debaixo-dagua-K2R-P9oYpsw","https://unsplash.com/photos/two-cars-parked-in-a-parking-lot-next-to-the-ocean-qbz7bDurq28","https://unsplash.com/photos/cup-of-coffee-on-top-of-saucer-maO-qIKLqi8","https://unsplash.com/photos/black-and-gray-slr-camera-on-white-background-lKa0e5fcUyI","https://unsplash.com/photos/person-running-on-tracking-field-j5kEQ1JLqZk","https://unsplash.com/pt-br/fotografias/um-campo-de-flores-alaranjadas-com-um-ceu-azul-no-fundo-XLxXrybnYgM","https://images.unsplash.com/photo-1589483232748-515c025575bc","https://unsplash.com/photos/a-view-of-a-city-skyline-at-sunset-XS2HgqM7VmU","https://unsplash.com/photos/a-person-swimming-in-a-body-of-water-G0FDcycfrbc","https://unsplash.com/photos/a-stunning-turquoise-lake-sits-before-a-mountain-range-ggqWwKnmsQs","https://unsplash.com/es/fotos/un-campo-de-flores-naranjos-CL5Dg3aT_SA"];
const samples=[
['Creative studio','career work business office desk design team remote creator workspace',0],['Coastal summer','travel Italy beach ocean coastal holiday sunshine adventure',1],['Morning laps','fitness health swimming exercise strength athletic energy sports',2],['A beautiful home','home house living interior lifestyle money design dream',3],['Love & connection','love relationship romance partner marriage family connection',4],['Into the mountains','mountains nature adventure travel hike wellbeing growth experience',5],['Time to learn','learning books language knowledge personal growth reading study career',6],['Make things','creativity hobbies pottery art creative projects expression design',7],['Around the table','friends community dinner family gathering connection relationships',8],['Quiet moments','peace meditation mindful wellness wellbeing nature spiritual rest sleep',9],['Open roads','car wealth money travel road trip freedom independence',10],['Slow mornings','lifestyle home garden nature wellness peace sunshine rest',11]
,['Shoot on film','photography camera creative learning art hobby',12],['Go running','running marathon fitness strength health energy sport',13],['In bloom','flowers garden nature growth rest outdoors',14],['Good company','friends community laughter relationships family love',15],['New York','career goals business travel city money income wealth ambition',16],['Take the plunge','swim summer travel adventure confidence ocean experience',17],['Alpine lakes','mountains hiking nature health peace adventure',18],['Little joys','flowers garden outside sunshine gratitude peace',19]
].map(([label,tags,index])=>({src:'photos/'+index+'.webp',source:sources[index],id:'s'+index,label,tags,index,type:'sample'}));
for(const [label,tags,index] of [["Saving up","savings save money financial finance coins debt budget investing funds emergency",20],["Dumbbells","gym lifting weights training strength workout fitness",21],["Family holiday","family parents kids trip children travel vacation beach",22],["Painting studio","artist art painting canvas paint draw creativity",23],["Working remotely","remote work business laptop startup founder freelance entrepreneur",24],["At the piano","keyboard music instrument piano playing",25],["Race day","run marathon half runners running race 10k 5k",26],["Quiet practice","yoga meditation mindfulness meditate mindful wellness peace calm",27],["A place of my own","buy house property home real estate garden",28],["Daily pages","journal journaling writing notebook planning goals routine habits",29],["Italian coastline","italy italian amalfi positano travel europe sea coast",30],["Personal style","fashion outfit clothes style clothing wardrobe",31],["Financial freedom","wallet cash money savings income dollars wealth finance financial debt",32],["Start a podcast","podcast microphone content creator recording personal brand",33],["Street photography","photography photographer camera photos travel film",34],["Independent work","remote laptop career job working startup business freelance",35],["Strength training","strength weights gym dumbbells workout fitness",36],["Family time","family parents kids children vacation beach",37],["Date night","love romance date couple relationship partner sunset",38],["Window seat","flight plane airplane travel flying international abroad vacation",39],["Creative team","creative teamwork colleagues team design startup office studio community",40],["Solo hike","hike hiking solo mountains trekking backpacking adventure outdoors travel",41],["My workspace","workspace office desk studio creative design monitor computer work",42],["Reading room","reading read books library study learning literature",43],["Slow breakfast","coffee breakfast mornings cafe croissant brunch",44],["Acoustic sessions","guitar music acoustic instrument play",45],["Wedding day","wedding marriage love bride groom couple engagement",46],["A quiet desk","desk minimalist interior studio workspace laptop remote office",47],["Pool days","swim swimming pool laps training fitness",48],["Picnic with friends","friends picnic friendship community social group gathering party",49],["Road trip","roadtrip road drive car mountains trip adventure travel",50],["In the boardroom","meeting work job career office promotion business leadership",51],["Lifting weights","lifting gym barbell strength workout fitness training",52],["On stage","confidence confident speaking stage speech leadership content presentation",53],["Ceramics workshop","pottery clay ceramics course craft art workshop creativity",54],["Together","love relationship partner couple romance date hug hugs",55],["Restful nights","sleep rest bed bedroom cozy relaxation",56],["Rome","italy italian rome europe travel colosseum",57],["Study time","language study studying learn writing course notebook school university",58],["Dream car","car sports supercar automobile luxury",59],["Living space","living room sofa interior home house plants decor furniture design",60],["Eating well","healthy nutrition food diet salad energy meals fitness health",61],["New opportunities","handshake business career job promotion client partnership deal contract",62],["Morning light","morning peace sleep rest bed calm relaxing bedroom",63]])samples.push({label,tags,index,id:'s'+index,src:'photos/'+index+'.webp',type:'sample',source:({"20":"https://unsplash.com/id/foto/toples-kaca-bening-dengan-koin-Y_j54qh1Mbg","21":"https://unsplash.com/photos/black-and-gray-dumbbells-on-rack-Y2am5BvJpV8","22":"https://unsplash.com/photos/family-walking-on-beach-at-sunset-gYraBKkFtSw","23":"https://unsplash.com/de/fotos/eine-frau-malt-in-ihrem-atelier-ein-bild-f5W0xtYM18I","24":"https://images.unsplash.com/photo-1668112262164-56e782a6e07a","25":"https://unsplash.com/photos/a-close-up-of-a-person-playing-a-piano-QcjtryBV114","26":"https://unsplash.com/photos/a-large-group-of-runners-participating-in-a-marathon-race-fW-drUfhcwc","27":"https://images.unsplash.com/photo-1506126613408-eca07ce68773","28":"https://unsplash.com/photos/beautiful-brick-house-with-a-lush-green-garden-qDKgU6O5Bsg","29":"https://unsplash.com/photos/person-writing-on-notebook-beside-mug-t0xTi6UcaHk","30":"https://unsplash.com/photos/a-city-on-the-edge-of-a-cliff-by-the-sea-ioiK8s7R5rQ","31":"https://unsplash.com/photos/woman-in-red-shirt-and-blue-denim-jacket-standing-on-sidewalk-during-daytime-DQQW7DRsJIk","32":"https://unsplash.com/id/foto/dompet-dengan-uang-dolar-yang-mencuat-keluar-darinya-UceMfspe3CM","33":"https://unsplash.com/photos/a-person-using-a-microphone-F6erq45SqLU","34":"https://unsplash.com/photos/a-man-kneeling-down-on-the-side-of-a-road-taking-a-picture-Ezs9a3PlCC8","35":"https://unsplash.com/pt-br/fotografias/homem-olhando-pela-janela-do-escritorio-para-predios-da-cidade-3nn5ZuWi5pw","36":"https://images.unsplash.com/photo-1544033527-b192daee1f5b","37":"https://unsplash.com/id/foto/keluarga-berjalan-bergandengan-tangan-di-pantai-saat-matahari-terbenam-iOhGBb1SJ6g","38":"https://unsplash.com/photos/couple-embracing-and-watching-city-skyline-at-sunset-hRiUiQ889vE","39":"https://unsplash.com/photos/an-airplane-wing-in-the-sky-7a99CWpm9Lw","40":"https://images.unsplash.com/photo-1603201667230-bd139210db18","41":"https://unsplash.com/photos/a-man-walking-up-a-hill-on-a-cloudy-day-DTFJEhtYAUM","42":"https://unsplash.com/photos/monitor-keyboard-and-mouse-on-table-fj31I5HoOIQ","43":"https://unsplash.com/photos/woman-sitting-in-armchair-reading-a-book-XwStrUFPRh0","44":"https://unsplash.com/photos/latte-art-coffee-with-croissant-and-butter-on-table-FiQUUohIeZU","45":"https://unsplash.com/photos/red-cutaway-acoustic-guitar-leaning-on-tree-Fe8Jo5XjXwQ","46":"https://unsplash.com/photos/a-happy-bride-and-groom-embrace-outdoors-wH1WQpiqxng","47":"https://unsplash.com/photos/a-minimal-desk-setup-with-a-laptop-and-accessories-btVTuAIhvk8","48":"https://unsplash.com/photos/a-row-of-blue-and-white-striped-swimming-lanes-OAg9u5E1ju0","49":"https://images.unsplash.com/photo-1710607119128-494e78292b50","50":"https://unsplash.com/photos/black-car-on-road-near-green-trees-and-snow-covered-mountain-during-daytime-HYAS7yjheYQ","51":"https://unsplash.com/photos/people-sitting-beside-rectangular-brown-table-with-laptops-eS72kLFS6s0","52":"https://unsplash.com/photos/woman-doing-weight-lifting-h4i9G-de7Po","53":"https://unsplash.com/photos/a-woman-standing-on-a-stage-with-a-microphone-9zutjaUEN3Q","54":"https://unsplash.com/it/foto/una-donna-decora-la-ceramica-in-un-laboratorio-aW3Sx84gB2w","55":"https://unsplash.com/photos/a-couple-embracing-each-other-in-a-field-lFr3-DpwgU8","56":"https://unsplash.com/photos/a-close-up-of-two-pillows-on-a-bed--lBmZL2UfJc","57":"https://unsplash.com/it/foto/colosseo-sotto-nuvole-bianche-durante-il-giorno-CzKI2-nejUk","58":"https://unsplash.com/photos/woman-writing-down-on-notebook-64sfnAN2AwQ","59":"https://unsplash.com/de/fotos/ein-schwarzer-sportwagen-der-auf-einem-feld-geparkt-ist-6FxVQ2crwRA","60":"https://unsplash.com/photos/a-living-room-with-a-couch-and-plants-fgLen78-7ro","61":"https://images.unsplash.com/photo-1623428188495-89c064ee061a","62":"https://images.unsplash.com/photo-1759310610325-2c7cb621e5e3","63":"https://images.unsplash.com/photo-1601276174812-63280a55656e"})[index]});
for(const [label,tags,index,source] of [["Training run","run race running marathon 5k 10k half runners",64,"https://unsplash.com/de/fotos/eine-gruppe-von-menschen-die-einen-weg-entlang-laufen-PijoWK-m_sc"],["On court","tennis sport sports racket padel",65,"https://unsplash.com/photos/tennis-racket-and-two-balls-on-court-lJ-Yf8gIwjw"],["Match day","football soccer sport sports team",66,"https://unsplash.com/photos/an-aerial-view-of-a-soccer-field-in-a-stadium-Bzkr4FrzHFo"],["Dinner together","dinner restaurant friends night food hosting party",67,"https://images.unsplash.com/photo-1778694277039-5cbf0b9a1fcf"],["A walk together","couple love relationship date walk city travel",68,"https://unsplash.com/fr/photos/un-couple-se-tient-la-main-en-marchant-dans-une-rue-AE-SsT4Jx6s"],["Investing","stocks investing investment wealth finance portfolio trading money",69,"https://unsplash.com/photos/laptop-displays-a-stock-market-trading-chart-jW7C-KidYi0"],["Travel plans","passport travel map international vacation holiday abroad",70,"https://images.unsplash.com/photo-1655722723663-75b47de17a31"],["Weekend ride","cycling bicycle biking cycling sport fitness cardio",71,"https://unsplash.com/photos/2-men-riding-on-bicycle-on-road-during-daytime-uJpqyQlw8Us"],["Hydration","water drinking hydration healthy fitness exercise",72,"https://unsplash.com/es/fotos/mujer-bebiendo-agua-usando-una-botella-rosa-al-lado-del-mar-durante-el-dia-3HkRpflXDRE"],["Muscle definition","lean abs muscles fitness physique core gym",73,"https://images.unsplash.com/photo-1584952811368-02328c3e7eb3"],["Core strength","lean abs visible six pack muscles workout physique strength",74,"https://images.unsplash.com/photo-1619947664010-b3e60071a3c6"]])samples.push({label,tags,index,id:'s'+index,src:'photos/'+index+'.webp',type:'sample',source});
const library=createLibrary(categories,samples);
const formats={'Phone':{w:1440,h:3200},'Tablet portrait':{w:2048,h:2732},'Tablet landscape':{w:2732,h:2048},'Desktop':{w:3840,h:2160},'Desktop 16:10':{w:3840,h:2400},'A4 print':{w:2480,h:3508,pt:[595.28,841.89]},'A3 print':{w:3508,h:4961,pt:[841.89,1190.55]}};
const app=document.querySelector('#app'), upload=document.querySelector('#upload');
const defaultState=()=>({step:0,year:2027,goals:[],photos:[],template:'editorial',title:'my vision',word:'',format:device==='desktop'?'Desktop':innerWidth>=720?'Tablet portrait':'Phone',labels:true,color:'',ink:'#777d50',pattern:'Paper',titleShift:0,face:'',shuffle:0});
let state=defaultState(),category=cats[0],imageCategory='personal',query='',remote=[],busy=false,editingPhoto=null,db=null,renderId=0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID?.()||Date.now()+Math.random().toString(36);
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('by-design',1);r.onupgradeneeded=()=>r.result.createObjectStore('boards');r.onsuccess=()=>resolve(r.result);r.onerror=reject})}
function getSaved(){return new Promise((resolve,reject)=>{const r=db.transaction('boards').objectStore('boards').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=reject})}
let saveTimer,storageText='Photos stay in this browser';
function statusText(msg){storageText=msg;let el=app.querySelector('[data-storage]');if(el)el.textContent=msg}
function storageError(){statusText('Not saved. Export before leaving.');toast('Storage unavailable. Download before leaving.')}
let dirty=false;
function save(){
 clearTimeout(saveTimer);if(!db)return;
 dirty=true;saveTimer=setTimeout(flushDraft,180)
}
function flushDraft(){
 if(!dirty||!db)return;
 clearTimeout(saveTimer);
 try{
   const t=db.transaction('boards','readwrite');
   t.objectStore('boards').put(state,'current');dirty=false;
   t.onabort=storageError;t.oncomplete=()=>statusText('Saved in this browser')
 }catch{storageError()}
}
function toast(msg){let el=document.querySelector('#toast');el.textContent=msg;el.style.display='block';clearTimeout(el.timer);el.timer=setTimeout(()=>el.style.display='none',3500)}
function photoMarkup(p,cls='thumb'){return `<img class="${cls}" src="${esc(p.thumb||p.src)}" alt="${esc(p.label)}" loading="lazy">`}
const info=document.querySelector('#info');
function showInfo(kind){
 info.innerHTML=`<button class="close" aria-label="Close" data-close>×</button>`+(kind==='templates'?`<h2>choose a style.</h2><p>You can switch styles anytime in the editor.</p><div class="choices">${templates.map(([id,t,d])=>`<button data-pick="${id}"><img src="preview-${id}.webp" alt="${d}"><b>${t}</b></button>`).join('')}</div>`:`<h2>how it works.</h2><h3>Dream</h3><p>Pick a few things you want for the year ahead, or skip straight to photos.</p><h3>Collect</h3><p>Gather photos from your camera roll, Pinterest or another site and upload them here. Your board stays in this browser.</p><h3>Create</h3><p>Choose a layout and save a wallpaper or printable PDF.</p><button class="primary" data-step="1">Create my board</button>`);
 info.showModal()
}
function go(n,push=true){
 if(n===3&&(!state.photos.length||uploading))n=2;
 const guide=!showRecommendations&&push&&state.step===1&&n===2&&state.goals.length&&state.guideSeen!==JSON.stringify(state.goals.map(g=>g.id));
 if(guide)state.guideSeen=JSON.stringify(state.goals.map(g=>g.id));
 if(n===2&&state.step!==3){imageCategory='personal';query='';remote=[];searchSeq++;busy=false}
 if(push&&n!==state.step)history.pushState({screen:n},'');app.innerHTML="";state.step=n;save();render();window.scrollTo({top:0,behavior:'instant'});if(guide)gatheringGuide()}
function render(){
 let custom=app.querySelector('.custom')?.open,expanded=app.querySelector('.collageFields details')?.open,offset=app.querySelector('.tray')?.scrollLeft||0,formatOffset=app.querySelector('.formatbar')?.scrollLeft||0;
 let oldNav=app.querySelector('.catnav'),left=oldNav?.scrollLeft,top=oldNav?.scrollTop;document.querySelector('#steps').innerHTML=state.step?['Dream','Collect','Create'].map((t,i)=>`<button data-step="${i+1}" class="${state.step===i+1?'active':state.step>i+1?'done':''}" ${i===2&&(!state.photos.length||uploading)?'disabled':''}>${t}</button>`).join(''):'<button data-info="how">How it works</button>';document.querySelector('#headerAction').textContent=state.step?'Start over':'Templates';app.innerHTML=[landing,aspirations,images,editor][state.step]();if(expanded&&app.querySelector('.collageFields details'))app.querySelector('.collageFields details').open=true;if(custom&&app.querySelector('.custom'))app.querySelector('.custom').open=true;
 if(app.querySelector('.tray'))app.querySelector('.tray').scrollLeft=offset;
 let bar=app.querySelector('.formatbar');if(bar){bar.scrollLeft=formatOffset;let active=bar.querySelector('.active');if(active&&(active.offsetLeft+active.offsetWidth>bar.scrollLeft+bar.clientWidth||active.offsetLeft<bar.scrollLeft))bar.scrollLeft=active.offsetLeft-bar.clientWidth/2}
 let nav=app.querySelector('.catnav');if(nav&&oldNav){nav.scrollLeft=left;nav.scrollTop=top}if(state.step===3){swatches();drawPreview()}}
function landing(){let resume=state.photos.length||state.goals.length;return `<section class="hero">
<figure class="sea"><div class="print">${photoMarkup(samples[1])}</div><figcaption>(adventure)</figcaption></figure>
<figure class="friends"><div class="strip">${[15,4,8].map(i=>photoMarkup(samples[i])).join('')}</div><figcaption>(connection)</figcaption></figure>
<figure class="camera"><div>${photoMarkup(samples[12])}</div><figcaption>(creativity)</figcaption></figure>
<figure class="flowers">${photoMarkup(samples[14])}<figcaption>(growth)</figcaption></figure>
<div class="intro"><span class="tag">[ the year ahead ]</span><h1>vision<br>board.</h1><p>Turn your photos into a daily reminder of your goals for ${state.year}.</p>
<button class="primary" data-step="${resume&&state.photos.length?3:1}">${resume?'Continue my board':'Create my board'}</button></div></section>
<div class="foot"><span>Free to use · No sign-up</span><span>Wallpaper & print</span></div>`}
function bottom(back,content){return `<footer class="bottom"><button class="outline" data-step="${back}">Back</button><div class="bottomright">${content}</div></footer>`}
function header(title,sub,extra=''){return `<div class="topline"><div><h1>${title}</h1><p>${sub}</p></div>${extra}</div>`}
function topicList(){
 return cats.map(c=>{
   const count=state.goals.filter(g=>g.cat===c).length;
   return `<button data-cat="${esc(c)}" ${category===c?'aria-current="step" class="active"':''}><span>${esc(c)}</span>${count?`<span class="picked" aria-label="${count} selected">✓ ${count}</span>`:''}</button>`
 }).join('')
}
function openTopics(){
 info.className='topicDialog';
 info.innerHTML=`<button class="close" data-close aria-label="Close">×</button><h2>all topics.</h2><div class="topicList">${topicList()}</div>`;
 info.showModal();
 info.querySelector('[aria-current]').focus()
}
function changeTopic(c){
 if(!cats.includes(c))return;
 category=state.topic=c;save();render();
 const heading=document.querySelector('#currentTopic');
 heading.focus({preventScroll:true});
 const top=document.querySelector('.topicPanel').getBoundingClientRect().top;
 if(top<0||top>window.innerHeight*.38)window.scrollBy(0,top-16);
}
function aspirations(){
 const gs=categories[category],index=cats.indexOf(category),next=cats[index+1],prev=cats[index-1];
 return `<section class="screen dreams">${header('what do you want in '+esc(state.year)+'?','Explore any topic or go straight to photos.',`<label class="year">Year <input aria-label="Vision year" class="yearinput" id="year" type="number" min="2025" max="2100" value="${state.year}"></label>`)}
 <div class="work">
 <aside class="topicList" aria-label="All topics">${topicList()}</aside>
 <section class="panel topicPanel">
 <div class="topicMeta"><span>Topic ${index+1} of ${cats.length}</span><button data-topics aria-haspopup="dialog">All topics</button></div>
 <div class="topicTrack" aria-hidden="true">${cats.map((c,i)=>`<i class="${i===index?'here':state.goals.some(g=>g.cat===c)?'marked':''}"></i>`).join('')}</div>
 <div class="topicHeading"><h2 id="currentTopic" tabindex="-1" class="sectiontitle">${esc(category)}</h2>
 ${next?`<button class="primary advance" data-cat="${esc(next)}" title="Next topic: ${esc(next)}">Next topic</button>`:'<button class="primary advance" data-step="2">Collect photos</button>'}
 </div>
 <div class="suggestions ${gs.length>8?'many':''}">${gs.map(g=>{let selected=state.goals.some(x=>x.text===g);return `<button class="chip ${selected?'selected':''}" data-goal="${esc(g)}" aria-pressed="${selected}">${selected?'✓':'+'} ${esc(g)}</button>`}).join('')}</div><form id="customForm" class="inputrow"><input id="customGoal" value="${esc(state.drafts?.[category])}" type="text" maxlength="100" placeholder="Something else I want..." aria-label="Your own aspiration"><button class="outline">Add</button></form></section><aside class="panel saved"><h2 class="sectiontitle">my year (${state.goals.length})</h2>${state.goals.length?state.goals.map(g=>`<div class="goal"><span>${esc(g.text)}</span><button class="iconbtn" data-remove-goal="${g.id}" aria-label="Remove ${esc(g.text)}">×</button></div>`).join(''):'<p class="empty">Your picks will appear here.</p>'}</aside></div></section>
 <footer class="bottom topicBar">
 ${prev?`<button data-cat="${esc(prev)}">Previous topic</button>`:'<button data-step="0">Back</button>'}
 <div class="bottomright">
 <button class="${next?'textbtn':'primary'}" data-step="2">${next&&!state.goals.length?'Skip to photos':'Collect photos'}</button>
 </div></footer>`
}
// Restore the curated gallery by switching this flag on.
const showRecommendations=false;
function pickedTopics(){
 const groups=new Map();
 for(const goal of state.goals){
   if(!groups.has(goal.cat))groups.set(goal.cat,[]);
   groups.get(goal.cat).push(goal.text)
 }
 return `<dl class="pickedTopics">${Array.from(groups,([cat,ideas])=>`<div><dt>${esc(cat)}</dt>${ideas.map(text=>`<dd>${esc(text)}</dd>`).join('')}</div>`).join('')}</dl>`
}
function gatheringGuide(){
 info.className='gatherGuide';
 info.innerHTML=`<button class="close" data-close aria-label="Close">×</button>
 <h2 id="guideTitle">gather your photos.</h2>
 <p>Look through your camera roll, Pinterest or any site you like. Save photos that capture these ideas, then come back here to upload them.</p>
 ${pickedTopics()}
 <div class="guideActions"><button class="textbtn" data-close>I'll gather photos first</button><button class="primary" data-upload>Upload photos</button></div>`;
 info.setAttribute('aria-labelledby','guideTitle');
 info.showModal();info.scrollTop=0
}
info.addEventListener('close',()=>{if(!info.open)info.removeAttribute('aria-labelledby')});
function images(){
 if(showRecommendations)return gallery();
 const count=state.photos.length,picked=state.goals.length>0;
 return `<section class="screen gather">
 ${header('collect your photos.',picked?'Keep your ideas handy while you gather photos from Pinterest, your camera roll or anywhere else.':'Choose photos that feel like the year you want.')}
 <div class="gatherLayout ${picked?'':'solo'}">
 ${picked?`<aside><div class="shelfTitle"><h2>your ideas.</h2><button class="textbtn" data-step="1">Edit topics</button></div>${pickedTopics()}</aside>`:''}
 <section class="uploadArea">
 <button class="dropArea" data-upload ${uploading?'disabled':''}><span aria-hidden="true">＋</span><strong>${uploading?'Adding photos…':count?'Add more photos':'Upload photos'}</strong><span>Choose files, drop or paste images here</span></button>
 <div id="uploadError" role="alert"></div>
 <div class="shelfTitle"><b>Your photos (${count})</b><span data-storage>${storageText}</span></div>
 ${count?`<p class="sub">Tap a photo to edit its caption or crop.</p>${tray(false)}`:'<p class="sub">You can upload several photos at once. Your photos stay on this device.</p>'}
 </section></div></section>
 ${bottom(1,`<button class="primary" data-step="3" ${uploading||!count?'disabled':''}>${uploading?'Adding photos…':'Create my board'}</button>`)}`
}
function gallery(){
 const filters=[...(state.goals.length?[['personal','For you'],...state.goals.map(g=>[g.id,g.text])]:[]),['all','All photos'],...cats.map(c=>[c,c])];
 if(!filters.some(([id])=>id===imageCategory))imageCategory=state.goals.length?'personal':'all';
 const list=remote.length?remote.map(p=>({p})):library.picks(state.goals,imageCategory,query);
 const goal=state.goals.find(g=>g.id===imageCategory);
 const heading=query?'Results for “'+query+'”':goal?goal.text:imageCategory==='personal'?'Picked for you':imageCategory==='all'?'All photos':imageCategory;
 return `<section class="screen">${header('collect your photos.','Upload your own or pick from the gallery. Tap a saved photo to edit its caption.')}<div class="shelf"><div class="shelfTitle"><b>Your photos (${state.photos.length})</b><span data-storage>${storageText}</span></div>${tray()}<div id="uploadError" role="alert"></div></div><div class="image-work"><aside><h2 class="sectiontitle">Inspiration</h2>
 <div class="catnav">${filters.map(([id,name])=>`<button data-image-cat="${esc(id)}" class="${!query&&imageCategory===id?'active':''}">${esc(name)}</button>`).join('')}</div>
 <select id="photoFilter" aria-label="Browse photos by aspiration or topic">${query?'<option selected disabled>Search results</option>':''}${filters.map(([id,name])=>`<option value="${esc(id)}" ${!query&&imageCategory===id?'selected':''}>${esc(name)}</option>`).join('')}</select></aside><section>
 <h2 class="sectiontitle galleryHeading">${esc(heading)}</h2><form id="searchForm" class="image-tools"><input type="search" id="search" placeholder="Search for inspiration" value="${esc(query)}" aria-label="Search for inspiration"><button class="outline" ${busy?'disabled':''}>${busy?'Searching…':'Search'}</button></form><p class="sub">${busy?'Searching…':list.length?'Tap a photo to add it. Tap it again to remove it.':''}</p>
 ${list.length||busy?'':`<p>No matching photos yet. Upload your own or <button class="textbtn" data-image-cat="all">browse all photos</button>.</p>`}
 <div class="image-grid">${list.map(({p,goal,broad})=>{let selected=state.photos.some(x=>x.id===p.id);return `<article><button class="image-tile ${selected?'selected':''}" data-photo="${esc(p.id)}" data-match="${goal&&!broad?esc(goal.id):''}" aria-pressed="${selected}">${photoMarkup(p)}<span class="check">${selected?'✓':'+'}</span><span class="imglabel">${esc(p.label)}</span></button>${goal?`<div class="reason">${esc(broad?'More in '+goal.cat:goal.text)}</div>`:''}${p.author?`<span class="imglabel">Photo by <a href="${esc(p.authorUrl)}" target="_blank" rel="noopener">${esc(p.author)}</a> on <a href="https://unsplash.com/?utm_source=vision_board&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a></span>`:`<a href="${p.source}" target="_blank" rel="noopener">Unsplash</a>`}</article>`}).join('')}</div></section></div></section>${bottom(1,`<span class="note" style="margin:0">${state.photos.length} selected</span><button class="primary" data-step="3" ${uploading||!state.photos.length?'disabled':''}>${uploading?'Adding photos…':state.photos.length?'Create my board':'Choose photos'}</button>`)}`}
const templates=[['editorial','Cut & Paste','Full-bleed magazine collage'],['scrap','Scrapbook','Taped prints and paper cutouts'],['minimal','Gallery','Cobalt and generous margins']];
const fontsReady=Promise.all(['StudioSans','StudioScript','StudioSerif','StudioMono','Press','Round','Narrow'].map(f=>document.fonts.load('24px '+f)));
function chooseColour(name){
 const [palette,color,ink,textInk]=colours.find(c=>c[0]===name);
 Object.assign(state,{palette,color,ink,textInk})
}
function options(){
 return `<fieldset><legend>Typography</legend><div class="pick letters">${['Modern','Vogue','Journal','Marker','Cutout','Rounded','Classic','Tall'].map(f=>`<button data-face="${f}" aria-pressed="${faceName(state)===f}"><span class="${f}">${f==='Cutout'?'<i>A</i><i>a</i>':f==='Marker'||f==='Tall'?'ABC':'Aa'}</span>${f}</button>`).join('')}</div></fieldset>
 <fieldset><legend>Background</legend><div class="pick">${patterns.map(k=>`<button data-pattern="${k}" aria-pressed="${state.pattern===k}"><canvas width="180" height="72" aria-hidden="true"></canvas>${k}</button>`).join('')}</div></fieldset>
 <fieldset><legend>Colours</legend><div class="tones">${colours.map(([name,base,ink,text])=>`<button title="${name}" aria-label="${name}" aria-pressed="${state.palette===name}" data-tone="${name}" style="--base:${base};--ink:${ink};--letter:${text}"><span>A</span></button>`).join('')}</div></fieldset>
 <details class="custom"><summary>Custom colours</summary><div class="tints"><label>Paper<input type="color" id="color" value="${state.color||theme().bg}"></label>${state.pattern==='Plain'?'':`<label>Pattern<input type="color" id="ink" value="${state.ink}"></label>`}${faceName(state)==='Cutout'?'':`<label>Text<input type="color" id="textInk" value="${state.textInk||(!state.color&&state.template==='minimal'?'#fffaf0':'#123b94')}"></label>`}<button data-reset>Reset colours</button></div></details>`
}
function swatches(){
 document.querySelectorAll('[data-pattern] canvas').forEach(c=>{
 const k=c.parentElement.dataset.pattern,ctx=c.getContext('2d');
 const z=['Paper','Brush','Gingham','Linen'].includes(k)?1:3;
 ctx.save();ctx.scale(z,z);paint(ctx,180,72,k,state.color||theme().bg,state.ink);ctx.restore()
 })
}
function editor(){return `<section class="screen">${header('make it yours.',state.photos.length?'Drag the title left or right. Tap a photo to edit its caption or crop.':'Add photos anytime from Collect.')}<div class="editor"><aside class="controls">
<div class="collageFields">${state.photos.length?'<details><summary>Photos & captions ('+state.photos.length+')</summary>'+tray()+'</details>':''}<div class="field"><label>Board style</label><div class="templates">${templates.map(([id,t,d])=>`<button class="template ${state.template===id?'active':''}" data-template="${id}"><span class="template-thumb"><img src="preview-${id}.webp" alt=""></span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div></div></div>${options()}<div class="field"><label for="title">Board title</label><input type="text" id="title" maxlength="65" value="${esc(state.title)}"></div><div class="field"><label for="word">Word or phrase of the year</label><input type="text" id="word" maxlength="90" value="${esc(state.word)}" placeholder="e.g. Becoming"></div><div class="field"><label><input id="labels" type="checkbox" ${state.labels?'checked':''}> ${state.photos.length?"Show captions":"Show aspirations"}</label></div><button class="outline" data-shuffle>Remix layout</button></aside><div><div class="formatbar">${Object.keys(formats).map(f=>`<button class="chip ${state.format===f?'active':''}" data-format="${f}">${f}</button>`).join('')}</div><div class="previewarea"><canvas id="board" aria-label="Vision board preview"></canvas></div><div class="titlePosition"><label for="titleShift">Title position</label><input type="range" id="titleShift" min="-12" max="12" step="0.25" value="${state.titleShift}"><button type="button" data-home-title>Reset</button></div><div class="boardTools"><button data-step="2">Edit photos</button><button data-full disabled>Full preview</button></div><div class="exportpanel"><p>${formats[state.format].w} × ${formats[state.format].h} pixels · ${formats[state.format].pt?'300 DPI print size':'Wallpaper'}</p></div><p class="note">Use high-resolution uploads for sharper prints.</p></div></div></section>${bottom(2,`<button class="outline" data-export="pdf" ${uploading?'disabled':''}>Download PDF</button><button class="primary" data-export="png" ${uploading?'disabled':''}> ${device==='apple'?'Save to Photos':'Save image'}</button>`)}`}
function theme(){return boardTheme(state.template)}
const imageCache=new Map();
function loadImage(p){
if(imageCache.has(p.id))return imageCache.get(p.id);let promise=new Promise((resolve,reject)=>{let i=new Image();if(p.type==='unsplash')i.crossOrigin='anonymous';i.onload=()=>resolve(i);i.onerror=()=>{imageCache.delete(p.id);reject(Error('Could not load '+p.label))};i.src=p.preview||p.src});imageCache.set(p.id,promise);return promise}
async function fullPhoto(p){
 const image=new Image();
 if(p.type==='unsplash')image.crossOrigin='anonymous';
 image.src=p.src;
 await image.decode();
 if(!globalThis.createImageBitmap)return image;
 try{return await createImageBitmap(image)}finally{image.removeAttribute('src')}
}
async function draw(canvas,W,H,full=false){
 const snapshot={...state,photos:state.photos.map(p=>({...p})),goals:[...state.goals]};
 canvas.width=W;canvas.height=H;
 await fontsReady.catch(()=>toast('Some fonts could not load. Using device fonts.'));
 if(full)return renderSequential(canvas.getContext("2d"),W,H,snapshot,fullPhoto);
 const loaded=await Promise.all(snapshot.photos.map(p=>loadImage(p)));
 return renderCollage(canvas.getContext('2d'),W,H,snapshot,loaded);
}

let frame;
function drawPreview(){cancelAnimationFrame(frame);frame=requestAnimationFrame(paintPreview)}
async function paintPreview(){
 let canvas=document.querySelector('#board');if(!canvas)return;
 let id=++renderId,{w,h}=formats[state.format],factor=Math.min(1600/w,1600/h),temp=document.createElement('canvas');
 canvas.style.aspectRatio=w+'/'+h;canvas.setAttribute('aria-busy','true');
 try{
 let layout=await draw(temp,Math.round(w*factor),Math.round(h*factor));
 if(id!==renderId||!canvas.isConnected)return;
 canvas.width=temp.width;canvas.height=temp.height;canvas.getContext('2d').drawImage(temp,0,0);
 canvas.layout=layout;bindTitle(canvas);syncPosition(canvas);
 }catch(e){if(canvas.isConnected&&id===renderId){canvas.layout=null;document.querySelector('.previewarea').innerHTML='<p>One of your photos could not load. Go back to Collect to replace it.</p>';toast(e.message)}}
 finally{temp.width=temp.height=1;if(id===renderId){canvas.removeAttribute('aria-busy');const button=app.querySelector('[data-full]');if(button)button.disabled=!canvas.layout}}
}

function download(blob,extension,name,year){
 const filename=`vision-board-${year}-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.${extension}`;
 if(extension==='png'&&device!=='desktop'){
   if(info.open)info.close();
   return saveImagePanel(info,blob,filename,device)
 }
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;a.click();
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function pdfBlob(jpeg,w,h,pw,ph){const enc=new TextEncoder(),parts=[],offsets=[0];let len=0;const add=x=>{let b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};add('%PDF-1.4\n');function obj(n,body){offsets[n]=len;add(n+' 0 obj\n');add(body);add('\nendobj\n')}obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);offsets[4]=len;add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);add(jpeg);add('\nendstream\nendobj\n');let content=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;obj(5,`<< /Length ${enc.encode(content).length} >>\nstream\n${content}\nendstream`);let start=len;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
async function exportBoard(type){if(!state.photos.length)return go(2);if(exporting||uploading)return;exporting=true;const name=state.format,year=state.year;
 document.querySelectorAll('[data-export]').forEach(b=>b.disabled=true);try{toast('Preparing your high-resolution board…');let f=formats[state.format],canvas=document.createElement('canvas');await draw(canvas,f.w,f.h,true);let blob=await new Promise(resolve=>canvas.toBlob(resolve,type==='pdf'?'image/jpeg':'image/png',.96));if(!blob)throw Error('Export failed');if(type==='pdf'){let pt=f.pt||[f.w*72/300,f.h*72/300];blob=pdfBlob(new Uint8Array(await blob.arrayBuffer()),f.w,f.h,...pt)}canvas.width=canvas.height=1;
 download(blob,type,name,year);
 if(type==='png'&&device!=='desktop')document.querySelector('#toast').style.display='none';
 else toast(name+' '+type.toUpperCase()+' ready. Your board is still editable.')}catch(e){toast('Could not export. Try removing unavailable images.');console.error(e)}finally{exporting=false;document.querySelectorAll('[data-export]').forEach(b=>b.disabled=false)}}
function toggleGoal(text){let i=state.goals.findIndex(g=>g.text===text);if(i>=0){state.goals.splice(i,1);state.photos.forEach(p=>{if(p.caption===text)p.caption=''})}else state.goals.push({id:uid(),text,cat:category});save();render()}
async function search(q){const seq=++searchSeq;busy=false;query=q;remote=[];if(configured&&q.trim()){busy=true;render();try{const results=await searchUnsplash(q);if(seq!==searchSeq)return;remote=results}catch(e){toast('Live search unavailable. Showing curated samples.')}finally{if(seq===searchSeq)busy=false}}render()}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.use!==undefined){const input=info.querySelector('#caption');input.value=d.use;input.dispatchEvent(new Event('input'));input.focus();return}
if(d.order)return commitPhoto(b.closest('form'),+d.order);
if(b.closest('#captionForm')&&b.type==='submit')return;
if(info.open)info.close();
if(d.edit)return openEdit(d.edit);
if(d.full!==undefined)return fullView();
if(d.undo!==undefined&&lastRemoved){
 const {p,i}=lastRemoved;if(!byId(p.id)){if(state.photos.some(x=>x.caption===p.caption)&&state.goals.some(g=>g.text===p.caption))p.caption='';state.photos.splice(i,0,p)}
 lastRemoved=null;save();render();return toast('Photo restored')
}
if(d.removePhoto)return removePhoto(d.removePhoto);
if(d.photo){
 if(byId(d.photo))return removePhoto(d.photo);
 let p=[...remote,...samples].find(p=>p.id===d.photo);if(!p)return;
 const goal=state.goals.find(g=>g.id===d.match);
 const caption=goal&&!state.photos.some(x=>x.caption===goal.text)?goal.text:'';
 state.photos.push({...p,caption});
 if(p.type==='unsplash')trackSelection(p).catch(()=>toast('Could not register image selection.'));
 save();render();const tray=app.querySelector('.tray');tray.scrollLeft=tray.scrollWidth;return
}

if(d.info)return showInfo(d.info);if(d.pick){state.template=d.pick;return go(state.photos.length?3:1)}if(d.step!==undefined){go(+d.step);return}if(b.id==='home'){go(0);return}if(b.id==='headerAction'){if(!state.step)showInfo("templates");else if(confirm('Start a fresh board? Your current board will be replaced.')){lastRemoved=null;searchSeq++;busy=false;state=defaultState();history.replaceState({screen:0},'');category=cats[0];query="";remote=[];imageCategory="personal";imageCache.clear();save();render();window.scrollTo(0,0)}return}if(d.topics!==undefined)return openTopics();if(d.cat){changeTopic(d.cat)}else if(d.goal)toggleGoal(d.goal);else if(d.removeGoal){toggleGoal(state.goals.find(g=>g.id===d.removeGoal).text)}else if(d.imageCat){imageCategory=d.imageCat;search('')}else if(d.upload!==undefined)upload.click();else if(d.tone||d.face||d.pattern||d.reset!==undefined){
 if(d.face)state.face=d.face;
 if(d.tone)chooseColour(d.tone);
 if(d.pattern){
 state.pattern=d.pattern;
 if(!state.color&&['Brush','Linen','Gingham'].includes(d.pattern))chooseColour(({Brush:'Butter',Linen:'Honey',Gingham:'Mint'})[d.pattern])
 }
 if(d.reset!==undefined){state.palette='';state.textInk='';state.color='';state.ink=theme().bg==='#143f91'?'#91aad6':'#777d50'}
 save();render()
}else if(d.template){state.template=d.template;if(state.template==='minimal'&&!state.color&&state.ink==='#777d50')state.ink='#91aad6';save();render()}else if(d.format){state.format=d.format;save();render()}else if(d.shuffle!==undefined){state.shuffle++;save();drawPreview()}else if(d.export)exportBoard(d.export)});
document.addEventListener('change',e=>{if(e.target.id==='photoFilter'){imageCategory=e.target.value;search('')}});
document.addEventListener('search',e=>{if(e.target.id==='search'&&!e.target.value)search('')},true);
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='captionForm')return commitPhoto(e.target);if(e.target.id==='customForm'){let v=document.querySelector('#customGoal').value.trim();if(v&&!state.goals.some(g=>g.text===v)){if(state.drafts)delete state.drafts[category];toggleGoal(v)}else toast(v?'Already in your picks.':'Write an idea first.')}else if(e.target.id==='searchForm'){search(document.querySelector('#search').value.trim())}});
document.addEventListener('input',e=>{let el=e.target;if(el.id==='customGoal'){(state.drafts??={})[category]=el.value;save();return}if(el.id==='year'){let year=+el.value;if(year>=2025&&year<=2100){state.year=year;save();app.querySelector('h1').textContent='what do you want in '+year+'?'}}else if(['title','word','color','ink','textInk','labels'].includes(el.id)){if(el.type==='color'){state.palette='';app.querySelectorAll('[data-tone]').forEach(b=>b.setAttribute('aria-pressed','false'))}state[el.id]=el.type==='checkbox'?el.checked:el.value;save();swatches();drawPreview()}});

let lastRemoved=null,uploading=false,exporting=false,searchSeq=0;
const byId=id=>state.photos.find(p=>p.id===id);
function suggested(p){
 if(p.type!=='sample')return '';
 const hit=library.picks(state.goals,'personal','').find(x=>x.p.id===p.id&&!x.broad);
 return hit&&!state.photos.some(other=>other.caption===hit.goal?.text)?hit.goal?.text||'':''
}
function removePhoto(id){
 let i=state.photos.findIndex(p=>p.id===id);if(i<0)return;
 lastRemoved={p:state.photos.splice(i,1)[0],i};imageCache.delete(id);
 save();if(!state.photos.length&&state.step===3)go(2);else render();
 toast('Photo removed');let t=document.querySelector('#toast');let undo=document.createElement('button');undo.textContent='Undo';undo.dataset.undo='';t.append(' ',undo)
}
function tray(withUpload=true){
 return `<div class="tray">${withUpload?`<button data-upload class="addPhoto" ${uploading?'disabled':''}>${uploading?'Adding…':'+ Upload'}</button>`:''}${state.photos.map((p,i)=>`<div class="chosen"><button class="editThumb" data-edit="${p.id}" aria-label="Edit caption for ${esc(p.label)}">${photoMarkup(p,'mini')}<span>${esc(p.caption||'+ Caption')}</span></button><button class="remove" data-remove-photo="${p.id}" aria-label="Remove ${esc(p.label)}">×</button></div>`).join('')}</div>`
}
function choice(g,id){
 const owner=state.photos.find(p=>p.id!==id&&p.caption===g.text);
 return `<button type="button" data-use="${esc(g.text)}">${esc(g.text)}${owner?'<small>Move from '+esc(owner.label)+'</small>':''}</button>`
}
function openEdit(id){
 let p=byId(id);if(!p)return;
 let i=state.photos.indexOf(p);
 info.className='photoDialog';
 info.innerHTML=`<form id="captionForm" data-id="${id}"><button type="button" data-close class="close" aria-label="Close">×</button>
 <h2>your photo.</h2><div class="editGrid"><div>${photoMarkup(p,'portrait')}
 <div class="order"><button type="button" data-order="-1" ${i?'':'disabled'}>Earlier</button><span>${i+1} / ${state.photos.length}</span><button type="button" data-order="1" ${i+1<state.photos.length?'':'disabled'}>Later</button></div></div>
 <div><label for="caption">Caption</label><input id="caption" type="text" maxlength="100" value="${esc(p.caption)}" placeholder="Write your own or leave blank">
 <div class="goalIdeas">${state.goals.map(g=>choice(g,id)).join('')}<button type="button" data-use="">No caption</button></div>
 <label for="position">Caption position</label><select id="position">${['Top','Centre','Bottom'].map(k=>`<option ${(p.position||'Bottom')===k?'selected':''}>${k}</option>`).join('')}</select>
 <p class="sub">Choose the part of the photo to keep in view when cropped.</p><label>Horizontal <input type="range" id="focusX" value="${100*(p.focusX??.5)}"></label><label>Vertical <input type="range" id="focusY" value="${100*(p.focusY??.5)}"></label></div></div>
 <div class="order"><button type="button" data-remove-photo="${id}">Remove photo</button><button class="primary">Save changes</button></div></form>`;
 info.showModal();info.scrollTop=0;
 const image=info.querySelector('.portrait'),input=info.querySelector('#caption');
 const sync=()=>{
   for(let b of info.querySelectorAll('[data-use]'))b.setAttribute('aria-pressed',String(input.value===b.dataset.use));
   image.style.objectPosition=info.querySelector('#focusX').value+'% '+info.querySelector('#focusY').value+'%';
 };
 info.querySelector('form').oninput=sync;sync();
 const format=formats[state.format],scale=480/Math.max(format.w,format.h);
 const draft=document.createElement('canvas');
 draft.width=Math.round(format.w*scale);draft.height=Math.round(format.h*scale);
 const layout=renderCollage(draft.getContext('2d'),draft.width,draft.height,state,[]);
 const hit=layout.hits.find(h=>h.id===id);
 if(hit){
   image.style.aspectRatio=hit.w+'/'+hit.h;
   image.decode().then(()=>{
    if(!image.isConnected)return;
    const ratio=(image.naturalWidth/image.naturalHeight)/(hit.w/hit.h);
    info.querySelector('#focusX').parentElement.hidden=ratio<=1.005;
    info.querySelector('#focusY').parentElement.hidden=ratio>=.995;
    if(Math.abs(ratio-1)<=.005)info.querySelector('.sub').textContent='The full photo fits this layout.'
   }).catch(()=>{})
 }
}
function commitPhoto(form,offset=0){
 const p=byId(form.dataset.id);if(!p)return;
 const i=state.photos.indexOf(p),j=i+offset;
 p.caption=form.querySelector('#caption').value.trim();
 if(state.goals.some(g=>g.text===p.caption))for(let other of state.photos)if(other!==p&&other.caption===p.caption)other.caption='';
 p.position=form.querySelector('select').value;
 for(let k of ['focusX','focusY'])p[k]=+form.querySelector('#'+k).value/100;
 if(p.caption)state.labels=true;
 if(offset&&state.photos[j])[state.photos[i],state.photos[j]]=[state.photos[j],p];
 info.close();save();render();if(offset)openEdit(p.id)
}
function syncPosition(c){
 const slider=document.querySelector('#titleShift'),bounds=c.layout;
 if(!slider||!bounds)return;
 slider.min=bounds.minShift;slider.max=bounds.maxShift;
 slider.value=bounds.shift;
 slider.setAttribute('aria-valuetext',bounds.shift?Math.abs(bounds.shift)+'% '+(bounds.shift<0?'left':'right'):'Original position');
}
function moveTitle(c,value){
 const layout=c?.layout;
 if(!layout)return;
 state.titleShift=Math.max(layout.minShift,Math.min(layout.maxShift,Math.round(value*4)/4));
 layout.shift=state.titleShift;
 syncPosition(c);drawPreview();save()
}
function bindTitle(c){
 if(c.onclick)return;
 const slider=document.querySelector('#titleShift');
 slider.oninput=()=>moveTitle(c,Number(slider.value));
 document.querySelector('[data-home-title]').onclick=()=>moveTitle(c,0);
 let drag=null,moved=false;
 const over=e=>{
   const a=c.layout.overlayTitle,r=c.getBoundingClientRect();
   const x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;
   return a&&x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h
 };
 c.onpointerdown=e=>{
   moved=false;
   if(!e.isPrimary||e.button!==0||!over(e))return;
   drag={id:e.pointerId,x:e.clientX,start:c.layout.shift,width:c.getBoundingClientRect().width};
   c.setPointerCapture(e.pointerId);c.style.cursor='grabbing'
 };
 c.onpointermove=e=>{
   if(!drag){c.style.cursor=over(e)?'grab':'pointer';return}
   if(e.pointerId!==drag.id)return;
   const dx=e.clientX-drag.x;
   if(!moved&&Math.abs(dx)<3)return;
   moved=true;moveTitle(c,drag.start+100*dx/drag.width)
 };
 c.onlostpointercapture=c.onpointercancel=c.onpointerup=e=>{
   if(drag?.id===e.pointerId){drag=null;c.style.cursor='pointer'}
 };
 c.onclick=e=>{if(!moved)boardClick(e)}
}
function boardClick(e){

 let c=e.target;if(!c.layout)return;
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;
 const inside=a=>a&&x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h;
 if(inside(c.layout.overlayTitle))return document.querySelector('#title').focus();
 const hit=c.layout.hits.find(inside);if(hit)openEdit(hit.id);else document.querySelector('#title').focus()
}
function fullView(){
 const c=document.querySelector('#board');if(!c?.layout)return;
 info.className='fullView';info.innerHTML=`<button class="close" data-close aria-label="Close preview">×</button><canvas></canvas><p>${esc(state.format)} · ${formats[state.format].w} × ${formats[state.format].h} px</p><button class="primary" data-close>Back to editor</button>`;
 let a=info.querySelector('canvas');a.width=c.width;a.height=c.height;a.getContext('2d').drawImage(c,0,0);info.showModal()
}
info.addEventListener('close',()=>{if(!info.open){info.className='';info.innerHTML=''}})
async function decodeFile(f){
 const url=URL.createObjectURL(f);
 try{
   let img=new Image();img.src=url;await img.decode();
   const c=document.createElement('canvas'),s=Math.min(1,2400/Math.max(img.naturalWidth,img.naturalHeight));
   c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));
   const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
   const src=c.toDataURL('image/jpeg',.93);if(src.length<30)throw Error();
   function scaleTo(limit){
     if(Math.max(c.width,c.height)<=limit)return undefined;
     const k=limit/Math.max(img.naturalWidth,img.naturalHeight);
     c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));
     ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
     const data=c.toDataURL('image/jpeg',.86);return data.length>30?data:undefined
   }
   const preview=scaleTo(800),thumb=scaleTo(200);
   c.width=c.height=1;img.removeAttribute('src');
   return {id:uid(),type:'upload',src,preview,thumb,label:f.name.replace(/\.[^.]+$/,'')||'Your photo',caption:''}
 }finally{URL.revokeObjectURL(url)}
}
async function addFiles(files){
 if(uploading||!files.length)return;
 uploading=true;const board=state;let added=[],failed=[];
 render();
 try{
 for(const f of files){
   if(state!==board)return;
   try{let p=await decodeFile(f);if(state!==board)return;added.push(p);state.photos.push(p);const b=app.querySelector('[data-upload]');if(b)b.textContent='Adding '+(added.length+failed.length)+' / '+files.length}
   catch{failed.push(f.name)}
 }
 }finally{
 uploading=false;save();render();
 if(state===board){
 if(state.step===3&&app.querySelector('details'))app.querySelector('details').open=true;
 const tray=app.querySelector('.tray');if(tray){tray.scrollLeft=tray.scrollWidth;(tray.lastElementChild||tray).scrollIntoView({block:'nearest'})}
 let message=added.length?`${added.length} photo${added.length===1?'':'s'} added. `:'';
 if(failed.length)message+='Could not read '+failed.join(', ')+'. Try a JPEG, PNG or WebP.';
 toast(message);if(failed.length){const err=app.querySelector('#uploadError');if(err)err.textContent=message}
 }
 }
}
upload.addEventListener('change',()=>{const files=Array.from(upload.files);upload.value='';addFiles(files)});
document.addEventListener('paste',e=>{if(state.step===2&&!info.open&&e.clipboardData.files.length){e.preventDefault();addFiles([...e.clipboardData.files])}})
for(const name of ['dragover','drop'])document.addEventListener(name,e=>{
 if(!e.dataTransfer.types.includes('Files'))return;
 e.preventDefault();if(name==='drop'&&state.step===2&&!info.open)addFiles([...e.dataTransfer.files])
})

try{db=await openDB();let saved=await getSaved();if(saved&&Array.isArray(saved.photos)&&Array.isArray(saved.goals)&&Object.hasOwn(formats,saved.format)&&[0,1,2,3].includes(saved.step)){state={...defaultState(),...saved};if(!patterns.includes(state.pattern))state.pattern='Paper';category=cats.includes(state.topic)?state.topic:cats[0];state.photos=state.photos.map(p=>p.type==='sample'?(samples[p.index]?{...p,...samples[p.index]}:null):p).filter(Boolean);delete state.poster;if(state.step===3&&!state.photos.length)state.step=2;for(const p of state.photos)if(p.caption===undefined)p.caption=suggested(p)}}catch{db=null;storageError()}render();

history.replaceState({screen:state.step},'');window.addEventListener('popstate',e=>{info.close();go(e.state?.screen||0,false)});window.addEventListener('pagehide',flushDraft);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushDraft()});
