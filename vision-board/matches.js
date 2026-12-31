// Rows follow the preset order in each topic. Values are stable IDs of curated photos.
const original=[
 [[24,62,40,35],[51,62,42],[33,53,34],[35,47,0,24],[62,51,53],[42,40,47,23]],
 [[32,69,62],[20,32],[59,10],[28,60],[32,20],[69,20,32]],
 [[52,21,36],[26,64,13],[48,2,9,17],[56,63],[13,61,71,72],[21,52,13,71]],
 [[55,38,4],[68,38,67],[4,55,38],[68,4,55],[46,38,55]],
 [[22,37],[37,8,22],[22,37,70],[60,28,37]],
 [[39,70,30,57],[30,57],[41,70,39],[5,18,41],[50,10],[1,17,30,2]],
 [[49,15,67],[8,67],[40,54],[15,49,67]],
 [[43,6],[58,43,29],[34,12],[25,45],[54,23,40]],
 [[23,54],[7,54],[23,7,34],[23,33,40],[45,25]],
 [[60,28,3],[28,5,14],[44,11,63,6],[31,34],[47,42,0]],
 [[53,33],[23,31,33],[29,58,24],[17,54,41,65],[29,27,6]],
 [[18,5,14,41],[56,63,6],[27,29],[61,27,13,29],[18,27,3,14]]
];
const extra=[
 {'Get a raise':[62,32,51],'Switch careers':[35,51,40],'Grow my business':[40,62,51],'Find new clients':[62,24],'Improve my work-life balance':[47,44,27]},
 {'Start investing':[69,20],'Build an emergency fund':[20,32],'Save for a trip':[70,20,39],'Earn a second income':[35,32,24],'Stick to a monthly budget':[29,32,20]},
 {'Get leaner':[74,73,52,61],'Get visible abs':[74,73],'Build muscle':[52,73,36],'Eat healthier':[61,44],'Run a 5K':[13,64,26],'Run a 10K':[64,26,13],'Run a half marathon':[26,64],'Learn a new sport':[65,66,71,48],'Drink more water':[72],'Exercise regularly':[13,21,71,52]},
 {'Meet a partner':[68,38,55],'Get married':[46,4],'Travel together':[68,70,38],'Spend more time together':[68,4,55],'Communicate better':[4,38]},
 {'Visit my parents more often':[37,22],'Have more family dinners':[8,67],'Take a holiday together':[22,37,39],'Spend weekends together':[37,22,8]},
 {'Take a beach holiday':[1,30,17],'Visit a new city':[16,57,30],'Take more weekend trips':[50,41,70],'Travel with friends':[49,15,70],'Go hiking':[41,18,5]},
 {'Reconnect with old friends':[15,67],'Plan regular meetups':[49,67],'Join a sports club':[65,66,64],'Spend more weekends with friends':[49,15,71]},
 {'Learn a new skill':[54,25,58],'Finish an online course':[35,0,58],'Improve public speaking':[53,33],'Study abroad':[70,43,39],'Write more often':[29,58]},
 {'Start a podcast':[33,53],'Take more photos':[34,12],'Learn to paint':[23,54],'Play guitar':[45],'Start creating content':[33,34,12]},
 {'Move into my own place':[28,60],'Redecorate my room':[60,56,3],'Get organised':[47,29,42],'Create a morning routine':[44,29,27],'Spend more time outdoors':[41,14,71]},
 {'Be more consistent':[29,13,58],'Start journaling':[29,58],'Step outside my comfort zone':[53,17,41],'Make more time for myself':[6,27,44]},
 {'Reduce stress':[27,14,18],'Meditate daily':[27,3],'Get more sleep':[56,63],'Spend less time on my phone':[43,6,41],'Practise yoga':[27]}
];
const intents=[
 [/\b(lose weight|weight loss|fat loss|slim down|leaner|lean)\b/,[61,52,13,74]],
 [/\b(abs|six[ -]?pack|core strength)\b/,[74,73]],
 [/\b(10 ?k|10 ?km|10 kilometres|10 kilometers)\b/,[64,26,13]],
 [/\b(5 ?k|5 ?km|marathons?|running|jogging)\b/,[13,64,26]],
 [/\b(cars?|porsche|ferrari|bmw|tesla)\b/,[59,10]],
 [/\b(house|apartment|flat|buy a home)\b/,[28,60]],
 [/\b(swim|swimming|pool)\b/,[48,2,9,17]],
 [/\b(money|savings|financial|income|invest|finance)\b/,[20,69,32]],
 [/\b(italy|rome|italian|amalfi)\b/,[30,57]],
 [/\b(pottery|ceramics)\b/,[7,54]],
 [/\b(gym|weights|strength|muscle)\b/,[52,21,36,73]],
 [/\b(tennis|badminton|padel)\b/,[65]],
 [/\b(football|soccer)\b/,[66]],
 [/\b(books|read|reading)\b/,[43,6]],
 [/\b(sleep|rest)\b/,[56,63]]
];
const tokens=s=>s.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>=2&&!['to','in','on','an','my','at','of','and','the','for','more','get','want','have','learn','build','new','start','time','make','with','every','take','be','do','go','better','own','dream','become','year','try','improve','really'].includes(t));
export function createLibrary(categories,samples){
 const presets=new Map(),topics=new Map();
 Object.keys(categories).forEach((cat,i)=>{
   const names=categories[cat],sets=[...original[i],...Object.values(extra[i])];
   names.push(...Object.keys(extra[i]));
   names.forEach((name,j)=>presets.set(name,sets[j]));
   topics.set(cat,[...new Set(sets.flat())])
 });
 function find(text){
   const q=text.trim().toLowerCase(),words=tokens(q);
   for(const [name,ids] of [...presets,...topics])if(name.toLowerCase()===q)return ids;
   for(const [pattern,ids] of intents)if(pattern.test(q))return ids;
   if(words.includes('travel')&&words.length>1&&words.some(w=>!samples.some(p=>tokens(p.label+' '+p.tags).includes(w))))return [39,70];
   let ranks=samples.map(p=>{
     const terms=tokens(p.label+' '+p.tags);
     const score=words.reduce((n,w)=>n+(terms.some(t=>t===w)?3:terms.some(t=>Math.min(t.length,w.length)>=4&&(t.startsWith(w)||w.startsWith(t)))?1:0),0);
     return {id:p.index,score};
   }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
   return ranks.filter(x=>x.score>=ranks[0].score*.65).map(x=>x.id)
 }
 function picks(goals,filter,query){
   if(query)return find(query).map(id=>({p:samples[id]}));
   if(filter==='all'||(!goals.length&&filter==='personal'))return samples.map(p=>({p}));
   if(topics.has(filter))return topics.get(filter).map(id=>({p:samples[id]}));
   const groups=goals.filter(g=>filter==='personal'||filter===g.id).map(goal=>{
     const ids=presets.get(goal.text)||find(goal.text);
     return {goal,ids:ids.length?ids:topics.get(goal.cat)||[],broad:!ids.length}
   });
   // Give each goal a first choice before adding second and third choices.
   const seen=new Set(),out=[];
   for(let round=0;round<samples.length;round++)for(const {goal,ids,broad} of groups){
     const id=ids.find(x=>!seen.has(x));if(id===undefined)continue;
     seen.add(id);out.push({p:samples[id],goal,broad})
   }
   return out
 }
 return {picks,topics,presets,find}
}
