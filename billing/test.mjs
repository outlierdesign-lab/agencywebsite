import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {payment,keyMode} from './payment.mjs';
import {fingerprint} from '../vision-board/checkout.js';
const env={PAYMENT_MODE:'test',RZP_KEY_ID:'rzp_test_mock',RZP_KEY_SECRET:'fixture'};
const id='order_example',pid='pay_example';
const good={order_id:id,id:pid,amount:4900,currency:'INR',captured:true,status:'captured',amount_refunded:0};
const proof={razorpay_order_id:id,razorpay_payment_id:pid,razorpay_signature:createHmac('sha256','fixture').update(id+'|'+pid).digest('hex')};
function fixture(){
 let order,items=[],created=0;
 const storage={get:async()=>order,put:async(k,v)=>{order=v}};
 async function mock(url,opts){
  if(opts.method==='POST'){
   created++;
   const body=JSON.parse(opts.body);
   assert.equal(body.amount,4900);assert.equal(body.currency,'INR');
   return Response.json({id,...body})
  }
  assert(url.endsWith('/orders/'+id+'/payments'));
  return Response.json({items})
 }
 return {call:(action,p)=>payment(env,storage,{action,proof:p},mock),set:v=>items=[v],count:()=>created}
}
test('missing credentials and wrong mode fail closed',()=>{
 assert.throws(()=>keyMode({}));assert.throws(()=>keyMode({...env,PAYMENT_MODE:'live'}))
});
test('check, cancel and retry use one order',async()=>{
 const f=fixture();await f.call('check');assert.equal(f.count(),0);
 await f.call('order');assert(!(await f.call('check')).paid);
 f.set({...good,status:'failed',captured:false});assert.equal((await f.call('order')).order,id);assert.equal(f.count(),1)
});
test('capture, verification, lost callback and repeat export',async()=>{
 const f=fixture();await f.call('order');f.set(good);
 for(const action of ['verify','check','order'])assert((await f.call(action,proof)).paid);
 assert.equal(f.count(),1)
});
test('reject altered order and signature',async()=>{
 const f=fixture();await f.call('order');f.set(good);
 for(const field of Object.keys(proof))await assert.rejects(f.call('verify',{...proof,[field]:'fake'}))
});
for(const [field,value] of Object.entries({amount:49,currency:'USD',order_id:'order_other',status:'authorized',captured:false,amount_refunded:4900})){
 test('reject wrong '+field,async()=>{
 const f=fixture();await f.call('order');f.set({...good,[field]:value});assert(!(await f.call('verify',proof)).paid);assert(!(await f.call('order')).order)
 })
}
test('photos survive reordering and editing, replacement changes entitlement',async()=>{
 const key=await fingerprint([{src:'a'},{src:'b'}]);
 assert.equal(key,await fingerprint([{src:'b',caption:'x'},{src:'a'}]));
 assert.notEqual(key,await fingerprint([{src:'c'},{src:'a'}]))
})
