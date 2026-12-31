export const patterns=['Plain','Paper','Dots','Lines','Grid','Stripes','Brush','Gingham','Linen'];
export function paint(ctx,w,h,kind,base,ink){
 ctx.save();
 ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
 const s=Math.min(w,h);
 ctx.fillStyle=ink;
 if(['Brush','Gingham','Linen'].includes(kind))fabric(ctx,w,h,s,kind,ink);else if(kind==='Stripes'){
   const n=Math.max(3,Math.round(w/(s*.09)));
   const pitch=w/(2*n+1);
   for(let i=0;i<=n;i++)ctx.fillRect(2*i*pitch,0,pitch,h)
 }else if(kind==='Paper'){
   let seed=31;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   const unit=s/360;
   for(let i=0;i<55000*w*h/(s*s);i++){
     ctx.globalAlpha=.05+rand()*.14;
     ctx.fillStyle=i%3?ink:'#ffffff';
     ctx.fillRect(rand()*w,rand()*h,unit*(.5+rand()*1.6),unit*(.4+rand()));
   }
 }else if(kind && kind!=='Plain'){
   const pitch=s/21;
   ctx.globalAlpha=kind==='Dots'?.83:.56;
   for(let y=h/2-Math.floor(h/2/pitch)*pitch;y<h;y+=pitch){
     if(kind!=='Dots')ctx.fillRect(0,y,w,s*.0021);
     else for(let x=w/2-Math.floor(w/2/pitch)*pitch;x<w;x+=pitch){
       ctx.beginPath();ctx.arc(x,y,s*.006,0,Math.PI*2);ctx.fill()
     }
   }
   if(kind==='Grid')for(let x=w/2-Math.floor(w/2/pitch)*pitch;x<w;x+=pitch)ctx.fillRect(x,0,s*.0021,h)
 }
 ctx.restore()
}

export const colours=[
 ['Butter','#fff9eb','#f4d34f','#211487'],
 ['Cherry','#ffc2cf','#900831','#750b25'],
 ['Honey','#f8f1df','#dfa94b','#44251d'],
 ['Mint','#fbfaf3','#a7c9be','#12534b'],
 ['Sky','#ecf3ff','#8cafe2','#133e8f'],
 ['Olive','#faf3de','#828957','#313820']
];
function fabric(c,w,h,s,kind,ink){
 let seed=71;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 c.save();c.fillStyle=ink;
 if(kind==='Brush'){
   const pitch=s/5;
   for(let x=pitch*.47;x<w+pitch*.3;x+=pitch){
    const split=h*(.35+.3*rnd()),tilt=rnd()-.5;
    const gap=rnd()>.45?s*.048:-s*.01;
    for(const [a,b] of [[-s*.02,split-gap],[split+gap,h+s*.035]]){
      const first=rnd()>.7&&a<0?s*.04:a;
      for(let i=0;i<130;i++){
        const offset=i/130-.5;
        c.strokeStyle=ink;c.lineWidth=s*(.0016+rnd()*.002);
        c.globalAlpha=.23+rnd()*.57;
        const y=first+s*(rnd()*.017+offset*offset*.065);
        c.beginPath();c.moveTo(x+offset*pitch*.47,y);
        c.bezierCurveTo(x+offset*pitch*.55+tilt*s*.09,y+(b-y)*.38,x+offset*pitch*.45+s*.026,y+(b-y)*.68,x+offset*pitch*.47+s*.015,b-s*(rnd()*.023+offset*offset*.06));c.stroke()
      }
    }
   }
 }else{
   const check=kind==='Gingham',p=s/(check?18:16);
   c.globalAlpha=check?.32:1;
   for(let x=-p*.3;x<w;x+=2*p)c.fillRect(x,0,p,h);
   if(check)for(let y=0;y<h;y+=2*p)c.fillRect(0,y,w,p);
 }
 if(kind!=='Brush'){
   const unit=Math.max(1,s/430);
   for(let i=0;i<Math.max(w,h);i+=unit){
     c.fillStyle=rnd()>.45?'#502810':'#ffffff';c.globalAlpha=.04+rnd()*.12;
     c.fillRect(i,0,unit*.46,h);c.fillRect(0,i,w,unit*.46)
   }
 }
 c.restore()
}
