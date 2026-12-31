import {payment,keyMode} from './payment.mjs';
import exporter from './export.txt';
const reply = (data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export class BoardOrder {
  constructor(ctx,env){this.ctx=ctx;this.env=env;this.queue=Promise.resolve()}
  async fetch(req){
    const data=await req.json();
    const task=this.queue.then(()=>payment(this.env,this.ctx.storage,data));
    this.queue=task.catch(()=>{});
    const result=await task;
    return reply(result.paid?{...result,exporter}:result)
  }
}
export default {
 async fetch(req,env){
  const url=new URL(req.url);
  if(url.pathname!=='/api/board')return env.ASSETS.fetch(req);
  if(req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('Content-Type')!=='application/json')return reply({},403);
  if(Number(req.headers.get('Content-Length')??9999)>2048)return reply({},413);
  try{
    const data=await req.json();
    if(!/^[a-f0-9]{64}$/.test(data.board))return reply({},400);
    const id=env.ORDERS.idFromName(keyMode(env)+':'+data.board);
    return await env.ORDERS.get(id).fetch('https://order.internal/',{method:'POST',body:JSON.stringify(data)})
  }catch{return reply({error:'Verification unavailable'},503)}
 }
}
