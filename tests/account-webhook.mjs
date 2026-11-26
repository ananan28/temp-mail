import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';
const secret='local-test-key';globalThis.Deno={env:{get:k=>k.startsWith('FORWARDEMAIL_')?secret:k==='SUPABASE_URL'?'https://db.test':'test'},serve:()=>{}};
const {handler}=await import('../supabase/functions/forwardemail-inbound/index.ts');
let calls=[];globalThis.fetch=async(url,options)=>{calls.push([String(url),options]);return String(url).includes('/temp_mail_inboxes')?Response.json([{id:'test-box',address:'abcde@pine.vxcladska.shop'}]):new Response(null,{status:201})};
async function req(domain,recipients,signature=true){const body=JSON.stringify({recipients,messageId:'one',from:'qa@example.invalid',subject:'qa',text:'hello'});const key=await webcrypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const sig=Buffer.from(await webcrypto.subtle.sign('HMAC',key,new TextEncoder().encode(body))).toString('hex');return handler(new Request('https://edge.test/?domain='+domain,{method:'POST',headers:{'x-webhook-signature':signature?sig:'0'.repeat(64)},body}));}
assert.equal((await req('pine.vxcladska.shop',['abcde@pine.vxcladska.shop'],false)).status,401);assert.equal(calls.length,0);
assert.equal((await req('pine.vxcladska.shop',['abcde@pearl.vxcladska.shop'])).status,200);assert.equal(calls.length,0);
assert.equal((await req('pine.vxcladska.shop',['ABCDE@PINE.VXCLADSKA.SHOP'])).status,200);assert.equal(calls.length,2);assert.match(calls[0][0],/expires_at=gt/);assert.equal(JSON.parse(calls[1][1].body)[0].inbox_id,'test-box');
assert.equal((await req('unknown.example',['abcde@unknown.example'])).status,410);console.log('PASS signed webhook, bad signature rejected, envelope/domain isolation, case normalization, permanent expiry filter');
