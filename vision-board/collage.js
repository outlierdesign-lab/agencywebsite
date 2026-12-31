import {paint} from './paper.js?v=6';
// All coordinates are generated from the chosen aspect ratio; the same renderer
// drives previews and exports. No external imagery or fonts are required.
const palettes={
 editorial:{bg:'#f5f2e8',ink:'#242b25',paper:['#faf3e3','#d8e2cd','#e9bba5','#f3ebd8','#b6c4a3'],contrast:'#123b94'},
 scrap:{bg:'#d7c6ac',ink:'#493a2d',paper:['#fff9ec','#f1ddbb','#e7dce3','#d8dec3','#f5ead6'],contrast:'#694c39'},
 minimal:{bg:'#143f91',ink:'#143f91',paper:['#faf5e7','#d5e5fc','#d9e1d6','#eee6da'],contrast:'#2d433a'}
};
export function boardTheme(style){return palettes[style]||palettes.editorial}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rect(x,y,w,h){return {x,y,w,h}}
function intersection(a,b){return Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y))}
function inset(r,d){d=Math.min(d,r.w*.18,r.h*.18);return rect(r.x+d,r.y+d,r.w-2*d,r.h-2*d)}
function sum(a){return a.reduce((s,i)=>s+i.weight,0)}
function seeded(seed){let n=(seed+1)*7919;return()=>{n=(n*16807)%2147483647;return(n-1)/2147483646}}
function arrange(items,r,output,seed=0,depth=0){
 if(!items.length)return;
 if(items.length===1){output.push({item:items[0],r});return}
 let total=sum(items),acc=0,split=1,best=Infinity;
 for(let i=1;i<items.length;i++){acc+=items[i-1].weight;let d=Math.abs(acc-total*(depth%2?.46:.56));if(d<best){best=d;split=i}}
 let a=items.slice(0,split),b=items.slice(split),f=clamp(sum(a)/total,.18,.82);
 // Stagger the orientation as a region approaches square, instead of repeated rows.
 let vertical=r.w/r.h>1.20 || (r.w/r.h>.82&&(depth+seed)%2===0);
 if(vertical){let cut=r.w*f;arrange(a,rect(r.x,r.y,cut,r.h),output,seed,depth+1);arrange(b,rect(r.x+cut,r.y,r.w-cut,r.h),output,seed,depth+1)}
 else{let cut=r.h*f;arrange(a,rect(r.x,r.y,r.w,cut),output,seed,depth+1);arrange(b,rect(r.x,r.y+cut,r.w,r.h-cut),output,seed,depth+1)}
}
function groupedGoals(goals,photoCount){
 if(!goals.length)return [];
 const groups=Math.min(goals.length,Math.max(3,Math.min(10,Math.ceil(photoCount*.68))),Math.max(1,Math.ceil(goals.length/1.5)));
 let result=Array.from({length:groups},()=>[]);
 goals.forEach((g,i)=>result[Math.floor(i*groups/goals.length)].push(g));
 return result.map((lines,i)=>({kind:'note',lines,weight:clamp(.50+lines.join(' ').length/85,.58,1.65),index:i}))
}
function interleave(photos,notes){let out=[],n=notes.length,used=0;for(let i=0;i<photos.length;i++){out.push(photos[i]);while(used<n&&Math.floor((i+1)*n/photos.length)>used)out.push(notes[used++])}return [...out,...notes.slice(used)]}
function ringLayout(items,r,hero,seed){
 const out=[];let top=(r.h-hero.h)*(.46+(seed%3)*.055),centerY=r.y+top,centerX=r.x+(r.w-hero.w)*(.47+(seed%3)*.035);
 let zones=[rect(r.x,r.y,r.w,top),rect(r.x,centerY,centerX-r.x,hero.h),rect(centerX+hero.w,centerY,r.x+r.w-centerX-hero.w,hero.h),rect(r.x,centerY+hero.h,r.w,r.y+r.h-centerY-hero.h)];
 // Reserve a visual for every zone and distribute the rest by area.
 let counts=[1,1,1,1];for(let i=4;i<items.length;i++){let j=0;for(let k=1;k<4;k++)if(zones[k].w*zones[k].h/counts[k]>zones[j].w*zones[j].h/counts[j])j=k;counts[j]++}
 let start=0;for(let i=0;i<4;i++){arrange(items.slice(start,start+counts[i]),zones[i],out,seed+i);start+=counts[i]}
 out.push({item:{kind:'title'},r:rect(centerX,centerY,hero.w,hero.h)});return out
}
function wrap(ctx,text,width){let rows=[],line='';for(let word of String(text).trim().split(/\s+/)){if(!word)continue;let next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>width){rows.push(line);line=word}else line=next;while(line.length>1&&ctx.measureText(line).width>width){let at=line.length-1;while(at>1&&ctx.measureText(line.slice(0,at)).width>width)at--;rows.push(line.slice(0,at));line=line.slice(at)}}if(line)rows.push(line);return rows}
function fits(ctx,strings,width,height,start,font,lineSpacing=1.1,gap=.4){
 let size=Math.max(1,start),rows=[],used=0;for(let i=0;i<120;i++){ctx.font=font(size);rows=strings.map(s=>wrap(ctx,s,width));used=rows.reduce((a,r)=>a+r.length*size*lineSpacing,0)+Math.max(0,rows.length-1)*size*gap;let longest=Math.max(0,...strings.flatMap(s=>String(s).split(/\s+/)).map(w=>ctx.measureText(w).width));if((used<=height&&longest<=width)||size<=1)break;size*=.94}
 return {size,rows,used,lineSpacing,gap,font}
}
function textBlock(ctx,layout,x,y){ctx.font=layout.font(layout.size);ctx.textBaseline='middle';let yy=y-layout.used/2;for(let rows of layout.rows){for(let row of rows){ctx.fillText(row,x,yy+layout.size*layout.lineSpacing/2);yy+=layout.size*layout.lineSpacing}yy+=layout.size*layout.gap}}
function drawCrop(ctx,img,p,r){if(!img){ctx.fillStyle='#c1c6b7';ctx.fillRect(r.x,r.y,r.w,r.h);return}
 let sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height,sx=0,sy=0;
 const k=Math.max(r.w/sw,r.h/sh),cw=r.w/k,ch=r.h/k;ctx.drawImage(img,sx+(sw-cw)*(p.focusX??.5),sy+(sh-ch)*(p.focusY??.5),cw,ch,r.x,r.y,r.w,r.h)
}
function contrast(hex){if(!/^#[0-9a-f]{6}$/i.test(hex||''))return '#29352c';let c=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255);return c[0]*.299+c[1]*.587+c[2]*.114>.53?'#252a22':'#fffaf0'}
function tinyGrain(ctx,W,H,seed){let rnd=seeded(seed);ctx.save();ctx.fillStyle='#554333';ctx.globalAlpha=.035;let step=Math.max(1,Math.min(W,H)/850);for(let i=0;i<Math.min(15500,W*H/50);i++){let x=rnd()*W,y=rnd()*H;ctx.fillRect(x,y,step*(.3+rnd()),step*(.3+rnd()))}ctx.restore()}
function paper(ctx,r,fill,style,index,scale){ctx.save();if(style==='scrap'){ctx.shadowColor='rgba(56,40,25,.25)';ctx.shadowBlur=scale*.009;ctx.shadowOffsetY=scale*.005}ctx.fillStyle=fill;ctx.fillRect(r.x,r.y,r.w,r.h);ctx.restore()}
const faces={
 Modern:{year:'StudioSans',title:'StudioMono',note:'StudioSans'},
 Vogue:{year:'StudioSerif',title:'StudioSans',note:'StudioSerif'},
 Journal:{year:'StudioScript',title:'StudioScript',note:'StudioScript'}
};
export function faceName(state){return state.face||({editorial:'Modern',scrap:'Journal',minimal:'Vogue'})[state.template]}
const special={Cutout:'Press',Marker:'StudioScript',Rounded:'Round',Classic:'Press',Tall:'Narrow'};
const scraps=[['#b9d8d2','#11538f'],['#ffd09c','#b52c14'],['#ffcf60','#14643b'],['#ffc4c1','#bb2254'],['#dfdea0','#245831'],['#d2bfd8','#653782'],['#f4debf','#af3432']];
function lettering(ctx,r,state,phrase,ink){
 const name=faceName(state),cut=name==='Cutout',marker=name==='Marker',rounded=name==='Rounded',tall=name==='Tall';
 const font=special[name]||faces[name].note;
 phrase=phrase.replace(/[♥❤]\uFE0F?/gu,'♥');
 const text=marker||rounded||tall?phrase.toUpperCase():phrase;
 const rnd=seeded(67),spacing=cut?.14:tall?.18:marker?.08:rounded?.05:0;
 const line=cut?1.45:marker?1.16:rounded?1.35:1.18;
 ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.textBaseline='middle';ctx.textAlign='center';
 ctx.font='100px '+font;
 const advance=ch=>(ch==='♥'?82:ctx.measureText(ch).width)+spacing*100;
 const width=t=>Array.from(t).reduce((n,ch)=>n+advance(ch),0);
 let size=Math.min(r.h/line,r.w*.31),rows;
 for(let pass=0;pass<150;pass++){
   rows=[];const limit=r.w*100/size;
   for(const paragraph of text.split('\n')){
     let row='';
     for(const word of paragraph.trim().split(/\s+/)){
       if(row&&width(row+' '+word)>limit){rows.push(row);row=''}
       row+=(row?' ':'')+word
     }
     rows.push(row)
   }
   if(rows.length*line*size<=r.h&&rows.every(row=>width(row)<=limit))break;
   size*=.955
 }
 ctx.scale(size/100,size/100);
 let n=0;
 rows.forEach((row,i)=>{
   let x=-width(row)/2,y=(i-(rows.length-1)/2)*line*100;
   for(const ch of row){
     const w=advance(ch);ctx.save();ctx.translate(x+w/2,y);x+=w;
     if(ch!==' '){
       ctx.fillStyle=ink;
       if(cut){
         const pair=scraps[(n++*3+Math.floor(rnd()*3))%scraps.length];
         ctx.translate(0,(rnd()-.5)*8);ctx.rotate((rnd()-.5)*.13);
         ctx.fillStyle=pair[0];ctx.beginPath();ctx.moveTo(-w/2,-54);ctx.lineTo(w/2,-58+rnd()*7);ctx.lineTo(w/2-2,57);ctx.lineTo(-w/2+1,53+rnd()*6);ctx.fill();ctx.fillStyle=pair[1]
       }
       if(ch==='♥'){
         ctx.beginPath();ctx.moveTo(0,34);
         ctx.bezierCurveTo(-70,-19,-24,-52,0,-22);
         ctx.bezierCurveTo(24,-52,70,-19,0,34);
         ctx.fill();ctx.restore();continue
       }
       if(marker||rounded){
         ctx.rotate((rnd()-.5)*.12);ctx.translate(0,(rnd()-.5)*6);
         ctx.strokeStyle=ink;ctx.lineWidth=marker?4:6;ctx.lineJoin='round';ctx.strokeText(ch,0,0)
       }
       ctx.fillText(ch,0,0)
     }
     ctx.restore()
   }
 });
 ctx.restore()
}
const type=(state,role)=>size=>size+'px '+(special[faceName(state)]||faces[faceName(state)][role]);
function titleCard(ctx,r,state,style,t,scale){
 let bg=state.color||t.bg;paper(ctx,r,bg,style,0,scale);ctx.save();ctx.beginPath();ctx.rect(r.x,r.y,r.w,r.h);ctx.clip();let ink=style==='editorial'&&!state.color?'#123b94':contrast(bg);ctx.fillStyle=state.textInk||ink;ctx.textAlign='center';ctx.textBaseline='middle';
 const title=(state.title||'').trim()||'My vision',year=String(state.year||2027),word=(state.word||'').trim();
 let pad=Math.min(r.w,r.h)*.085,w=r.w-pad*2,h=r.h-pad*2, cx=r.x+r.w/2,cy=r.y+r.h/2;
 if(special[faceName(state)]){
   lettering(ctx,rect(r.x+pad,r.y+pad,w,h),state,[title,year,word].filter(Boolean).join('\n'),state.textInk||ink);ctx.restore();return
 }
 const modern=faceName(state)==='Modern';
 let yfit=fits(ctx,[year],w,h*.54,Math.min(w*.39,h*.54),type(state,'year'),1,0);
 let tfit=fits(ctx,[modern?title.toUpperCase():title],w*.94,h*.26,Math.min(w*.16,h*(modern?.12:.20)),type(state,'title'),1.12,0);
 let wfit=word?fits(ctx,[word],w*.94,h*.21,Math.min(w*.11,h*.14),type(state,'note'),1.12,0):null;
 let gap=h*.055,total=tfit.used+yfit.used+(wfit?wfit.used+gap:0)+gap, y=cy-total/2; if(total>h){gap=0;total=tfit.used+yfit.used+(wfit?wfit.used:0);y=cy-total/2;}
 textBlock(ctx,tfit,cx,y+tfit.used/2);y+=tfit.used+gap;textBlock(ctx,yfit,cx,y+yfit.used/2);y+=yfit.used+gap;if(wfit)textBlock(ctx,wfit,cx,y+wfit.used/2);
 ctx.restore()
}
function noteCard(ctx,r,item,style,t,scale,state){
 let fill=t.paper[(item.index+1)%t.paper.length],ink=t.ink;
 if(style==='editorial'&&item.index%4===2){fill=t.contrast;ink='#fff7e8'}
 if(style==='minimal'){fill=t.paper[item.index%t.paper.length];ink=t.ink}
 paper(ctx,r,fill,style,item.index,scale);
 let p=Math.min(r.w,r.h)*.10, font=type(state,'note');
 ctx.save();ctx.beginPath();ctx.rect(r.x,r.y,r.w,r.h);ctx.clip();ctx.textAlign='center';ctx.fillStyle=ink;
 let fit=fits(ctx,item.lines,r.w-2*p,r.h-2*p,Math.min(r.h*.32,r.w*.21,scale*.087),font,1.06,.6);
 textBlock(ctx,fit,r.x+r.w/2,r.y+r.h/2);ctx.restore()
}
function printPhoto(ctx,r,item,t,scale,style,seed,i){
 if(style==='scrap'){let rnd=seeded(seed+i*5+1),pad=Math.min(scale*.011,r.w*.055,r.h*.055),bottom=pad*1.8;ctx.save();ctx.translate(r.x+r.w/2,r.y+r.h/2);ctx.rotate((rnd()-.5)*.115);let fr=rect(-r.w/2,-r.h/2,r.w,r.h);paper(ctx,fr,'#fffaf0',style,i,scale);drawCrop(ctx,item.img,item.p,rect(fr.x+pad,fr.y+pad,fr.w-pad*2,fr.h-pad-bottom));let tw=Math.min(fr.w*.42,scale*.13),th=Math.min(scale*.025,fr.h*.09);ctx.fillStyle=i%2?'rgba(233,205,157,.72)':'rgba(223,224,191,.78)';ctx.fillRect(-tw/2,fr.y-th*.44,tw,th);ctx.restore()}
 else drawCrop(ctx,item.img,item.p,r)
}
export function renderCollage(ctx,W,H,state,loaded){
 const steps=paintSteps(ctx,W,H,state);
 let step=steps.next();
 while(!step.done)step=steps.next(loaded[step.value]);
 return step.value
}
export async function renderSequential(ctx,W,H,state,load){
 const steps=paintSteps(ctx,W,H,state);
 let step=steps.next();
 while(!step.done){
   const img=await load(state.photos[step.value]);
   try{step=steps.next(img)}finally{img.close?.()}
 }
 return step.value
}
// Reuse a single background while dragging. Never allocate a second print-size canvas.
let previewPaper;
function background(ctx,w,h,kind,base,ink){
 if(Math.max(w,h)!==1600||typeof document==='undefined')return paint(ctx,w,h,kind,base,ink);
 const key=[w,h,kind,base,ink].join(':');
 if(previewPaper?.key!==key){
   const canvas=previewPaper?.canvas||document.createElement('canvas');
   canvas.width=w;canvas.height=h;
   paint(canvas.getContext('2d'),w,h,kind,base,ink);
   previewPaper={key,canvas}
 }
 ctx.drawImage(previewPaper.canvas,0,0)
}
function* paintSteps(ctx,W,H,state){
 const style=state.template||'editorial',t=boardTheme(style),scale=Math.min(W,H),seed=state.shuffle||0,bg=state.color||t.bg;
 const patterned=state.pattern&&state.pattern!=='Plain';
 background(ctx,W,H,state.pattern,bg,state.ink||'#777d50');
 if(!state.photos?.length)throw Error('Add a photo to create your board.');
 let photos=(state.photos||[]).map((p,i)=>({kind:'photo',p,weight:1,index:i}));
 if(photos.length){let n=seed%photos.length;photos=[...photos.slice(n),...photos.slice(0,n)];photos.forEach((p,i)=>p.weight=[1.25,.82,1.08,.91,1.17][(i+seed)%5])}
 const layered=photos.length>=4&&style!=='minimal';
 const goals=state.labels&&!photos.length?state.goals.map(g=>g.text):[];
 let items=photos.length?[...photos]:groupedGoals(goals,0);
 // With no photos, the typography becomes the artwork rather than showing placeholders.
 let margin=scale*(patterned?.078:style==='minimal'?.058:style==='scrap'?.037:.006),g=scale*(patterned?.019:style==='minimal'?.021:style==='scrap'?.015:.003),r=rect(margin,margin,W-margin*2,H-margin*2),out=[];
 let portrait=H>W*1.15;let overlayTitle=null;
 if(patterned&&!items.length){
   out.push({item:{kind:'title'},r:rect(W*.15,H*.24,W*.7,H*.52)})
 }else if(style==='minimal'){
   // A contrasting gallery layout with broad margins, irregular photo modules,
   // and an intentionally off-centre type tile.
   const title={kind:'title',weight:photos.length>4?2.0:1.4};let i=Math.max(0,Math.floor(items.length*.38));items.splice(i,0,title);
   arrange(items,r,out,seed+1);
 }else if(layered&&style==='editorial'&&photos.length>=4){
   // A full bleed irregular mosaic, with a central paper headline layered on
   // top instead of occupying a fixed row. Pick its position so no photo is
   // entirely covered.
   arrange(items,r,out,seed);
   let tw=r.w*(portrait?.58:.34),th=r.h*(portrait?.145:.30),best=Infinity;
   for(let fx of [.40,.46,.50,.54,.60])for(let fy of [.40,.46,.50,.54,.60]){
     let a=rect(r.x+r.w*fx-tw/2,r.y+r.h*fy-th/2,tw,th);
     let max=Math.max(...out.map(o=>intersection(a,o.r)/(o.r.w*o.r.h)));
     let cost=max*2+Math.abs(fx-.5)+Math.abs(fy-.5);
     if(cost<best){best=cost;overlayTitle=a}
   }
 }else if(items.length>=7){
   let hero={w:r.w*(portrait?.62:.33),h:r.h*(portrait?.21:.33)};
   ringLayout(items,r,hero,seed).forEach(x=>out.push(x));
 }else{
   let title={kind:'title',weight:items.length===0?1:1.25};let i=items.length>1?1:0;items.splice(i,0,title);arrange(items,r,out,seed);
 }
 // Images are laid first, followed by paper cutouts, so the scrapbook may have
 // natural, subtle overlap without obscuring any text.
 const ordered=style==='scrap'||layered?[...out.filter(o=>o.item.kind==='photo'),...out.filter(o=>o.item.kind!=='photo')]:out;
 for(const [i,{item,r:area}] of ordered.entries()){
   let cell=inset(area,g/2);
   if(item.kind==='photo')printPhoto(ctx,cell,{...item,img:yield item.index},t,scale,style,seed,i);
   else if(item.kind==='title'){
     const extra=layered?Math.min(scale*.012,cell.w*.03,cell.h*.03):0;
     overlayTitle=rect(cell.x-extra,cell.y-extra,cell.w+2*extra,cell.h+2*extra);
   }
   else noteCard(ctx,cell,item,style,t,scale,state)
 }
 // Keep the title within the board at every resolution.
 const minShift=Math.max(-12,Math.ceil(-400*overlayTitle.x/W)/4);
 const maxShift=Math.min(12,Math.floor(400*(W-overlayTitle.x-overlayTitle.w)/W)/4);
 const shift=Math.min(maxShift,Math.max(minShift,Number(state.titleShift)||0));
 overlayTitle.x+=W*shift/100;
 const hits=[];
 for(const {item,r:area} of out){
   if(item.kind!=='photo')continue;
   const photo=item.p;
   hits.push({...area,id:photo.id});
   if(!state.labels||!photo.caption)continue;
   let box=inset(area,g/2+scale*(style==='scrap'?.027:.009));
   if(overlayTitle&&intersection(box,overlayTitle)){
     const a=box,b=inset(overlayTitle,0);
     let spaces=[rect(a.x,a.y,a.w,b.y-a.y),rect(a.x,b.y+b.h,a.w,a.y+a.h-b.y-b.h),rect(a.x,a.y,b.x-a.x,a.h),rect(b.x+b.w,a.y,a.x+a.w-b.x-b.w,a.h)];
     box=spaces.filter(v=>v.w>0&&v.h>0).sort((x,y)=>y.w*y.h-x.w*x.h)[0]||box;
   }
   const text=photo.caption,position=photo.position||'Bottom';
   let w=Math.min(box.w*.95,scale*(.16+text.length*.021)),h=Math.min(box.h*.55,scale*(text.length>40?.16:.094));
   const font=type(state,'note');
   let fit=fits(ctx,[text],w*.90,h*.82,Math.min(scale*.036,h*.57,w*.21),font,1.13,0);
   ctx.save();ctx.font=font(fit.size);
   w=Math.min(w,Math.max(...fit.rows.flat().map(t=>ctx.measureText(t).width))+fit.size*1.15);
   h=Math.min(h,fit.used+fit.size*.58);
   let x=box.x+box.w/2,y=box.y+(position==='Top'?box.h*.05+h/2:position==='Centre'?box.h/2:box.h*.95-h/2);
   ctx.translate(x,y);if(style==='scrap')ctx.rotate(-.028);
   ctx.shadowColor='#2223';ctx.shadowBlur=scale*.006;ctx.shadowOffsetY=scale*.002;
   ctx.fillStyle=style==='minimal'?'#143f91':'#fffaf0';ctx.fillRect(-w/2,-h/2,w,h);
   ctx.shadowColor='transparent';ctx.fillStyle=style==='minimal'?'#fffaf0':style==='scrap'?'#493a2d':'#123b94';
   if(special[faceName(state)])lettering(ctx,rect(-w*.46,-h*.44,w*.92,h*.88),state,text,ctx.fillStyle);
   else{ctx.textAlign='center';textBlock(ctx,fit,0,0)}ctx.restore();
 }
 if(style==='scrap'&&!state.pattern)tinyGrain(ctx,W,H,seed+9);
 if(layered||shift){ctx.save();ctx.shadowColor='rgba(25,24,19,.28)';ctx.shadowBlur=scale*.014;ctx.shadowOffsetY=scale*.006;ctx.fillStyle=bg;ctx.fillRect(overlayTitle.x,overlayTitle.y,overlayTitle.w,overlayTitle.h);ctx.restore()}
 titleCard(ctx,overlayTitle,state,style,t,scale);
 return {hits,overlayTitle,minShift,maxShift,shift}
}
