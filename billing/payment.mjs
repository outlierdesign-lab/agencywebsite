const price = 4900;
const validID = (value, prefix) => typeof value === 'string' && value.startsWith(prefix+'_') && /^[a-zA-Z0-9_]{8,80}$/.test(value);
export const keyMode = env => {
  const mode = env.PAYMENT_MODE;
  if (!['test','live'].includes(mode) || !env.RZP_KEY_ID?.startsWith('rzp_'+mode+'_') || !env.RZP_KEY_SECRET) throw Error('Payments unavailable');
  return mode;
};
async function signatureOK(secret, message, signature) {
  if (typeof signature !== 'string' || !/^[a-f0-9]{64}$/i.test(signature)) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(signature.match(/../g), x=>parseInt(x,16)), enc.encode(message));
}
export async function payment(env, storage, input, request = fetch) {
  const mode = keyMode(env);
  const call = async (path,body) => {
    const res = await request('https://api.razorpay.com/v1/'+path,{
      method:body?'POST':'GET',signal:AbortSignal.timeout(8000),
      headers:{Authorization:'Basic '+btoa(env.RZP_KEY_ID+':'+env.RZP_KEY_SECRET),'Content-Type':'application/json'},
      body:body?JSON.stringify(body):undefined
    });
    if(!res.ok) throw Error('Gateway unavailable');
    return res.json();
  };
  const {action, proof} = input;
  if(!['check','order','verify'].includes(action)) throw Error('Invalid action');
  let id = await storage.get('order');
  if(!id && action==='order'){
    const result = await call('orders',{amount:price,currency:'INR',receipt:crypto.randomUUID()});
    if(!validID(result.id,'order') || result.amount!==price || result.currency!=='INR')throw Error('Invalid order');
    id=result.id;
    await storage.put('order',id);
    return {mode,order:id,key:env.RZP_KEY_ID};
  }
  if(!id && action==='verify')throw Error('Missing order');
  if(!id)return {mode};
  if(action==='verify'){
    if(proof?.razorpay_order_id!==id || !validID(proof.razorpay_payment_id,'pay') ||
       !await signatureOK(env.RZP_KEY_SECRET,id+'|'+proof.razorpay_payment_id,proof.razorpay_signature))throw Error('Invalid signature');
  }
  // Check Razorpay directly, including after cancelled redirects, refunds and reloads.
  const {items}=await call('orders/'+id+'/payments');
  if(!Array.isArray(items)) throw Error('Missing payment details');
  const paid=items.find(p=>p.order_id===id && p.currency==='INR' && p.amount===price &&
    p.status==='captured' && p.captured===true && p.amount_refunded===0 &&
    (action!=='verify'||proof.razorpay_payment_id===p.id));
  if(paid)return {mode,paid:true};
  if(action==='verify'||items.some(p=>p.status!=='failed'))return {mode,pending:true};
  return {mode,order:id,key:env.RZP_KEY_ID};
}
