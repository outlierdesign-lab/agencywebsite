// A board is a set of imported photos. Sorting keeps remix and reordering free.
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),v=>v.toString(16).padStart(2,'0')).join('');
export async function fingerprint(photos){
 const parts=[];
 for(const p of photos)parts.push(await hash(p.src));
 return hash('vision-board-v1:'+parts.sort().join(','))
}
function gateway(){
 if(window.Razorpay)return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='https://checkout.razorpay.com/v1/checkout.js';
  const timer=setTimeout(()=>{script.remove();reject()},15000);
  script.onload=()=>{clearTimeout(timer);resolve()};
  script.onerror=()=>{clearTimeout(timer);script.remove();reject()};
  document.head.append(script);
 })
}
function checkout(data){
 return new Promise(resolve=>{
  const instance=new window.Razorpay({
   key:data.key,order_id:data.order,amount:4900,currency:'INR',
   name:'Outliers at Play',description:'Vision Board · All download sizes',
   theme:{color:'#123b94'},handler:proof=>resolve(proof),
   modal:{ondismiss:()=>resolve(null)}
  });
  instance.open()
 })
}
export function unlock(snapshot){
 return new Promise(resolve=>{
  const box=document.createElement('dialog');
  box.className='purchase';
  box.setAttribute('aria-labelledby','purchase-title');
  box.innerHTML=`<form method="dialog"><button class="close" aria-label="Close">×</button></form>
   <h2 id="purchase-title">your board is ready.</h2>
   <p>₹49 once for this set of photos. Save wallpapers and print PDFs in every size, as often as you like.</p>
   <p class="terms">Change the layout, colours or captions for free. Adding, removing or replacing photos creates a new board. Keep this draft in this browser for repeat downloads.</p>
   <p role="status" aria-live="polite"></p>
   <button class="primary" disabled>Checking purchase…</button>
   <button class="recheck" hidden>Already paid? Check payment</button>`;
  document.body.append(box);
  const button=box.querySelector('.primary'),again=box.querySelector('.recheck'),note=box.querySelector('[role=status]');
  let board,finished=false;
  function finish(value){
   if(finished)return;
   finished=true;box.remove();resolve(value)
  }
  box.addEventListener('cancel',e=>{e.preventDefault();finish(null)});
  box.querySelector('form').onsubmit=e=>{e.preventDefault();finish(null)};
  box.showModal();
  async function ask(action,proof){
   const res=await fetch('/api/board',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({board,action,proof}),signal:AbortSignal.timeout(24000)});
   if(!res.ok)throw Error('Cannot verify');
   return res.json()
  }
  async function run(action){
   if(finished)return;
   button.disabled=true;again.hidden=true;
   button.textContent=action==='order'?'Opening checkout…':'Checking purchase…';
   try{
    board??=await fingerprint(snapshot.photos);
    let data=await ask(action);
    if(finished)return;
    if(action==='order'&&data.order){
     await gateway();
     if(finished)return;
     box.close();
     const proof=await checkout(data);
     box.showModal();button.textContent='Checking payment…';
     data=await ask(proof?'verify':'check',proof);
     for(let n=0;data.pending&&!finished&&n<3;n++){
      await new Promise(done=>setTimeout(done,1800));
      if(!finished)data=await ask('check')
     }
    }
    if(finished)return;
    if(data.paid&&data.exporter){
     const url=URL.createObjectURL(new Blob([data.exporter],{type:'text/javascript'}));
     try{finish((await import(url)).createFile)}finally{URL.revokeObjectURL(url)}
     return
    }
    if(data.pending)throw Error('pending');
    if(!['test','live'].includes(data.mode))throw Error();
    note.textContent=data.mode==='test'?'Test mode · No real payment will be taken.':'One-time payment · No subscription';
    button.textContent=data.mode==='test'?'Test checkout · ₹49':'Unlock downloads · ₹49';
    button.onclick=()=>run('order');again.hidden=false;
   }catch{
    if(finished)return;
    if(!box.open)box.showModal();
    note.textContent='Payment couldn’t be confirmed. If you’ve paid, keep your draft and check again before retrying.';
    button.textContent='Check again';button.onclick=()=>run('check')
   }finally{button.disabled=false}
  }
  again.onclick=()=>run('check');run('check')
 })
}
