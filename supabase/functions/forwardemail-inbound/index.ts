const registry:Record<string,{key:string,dns:boolean}>={"mail.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_MAIL","dns":true},"inbox.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY","dns":true},"box.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BOX","dns":true},"code.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CODE","dns":true},"receive.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_RECEIVE","dns":true},"nova.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_NOVA","dns":true},"mint.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_MINT","dns":true},"echo.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_ECHO","dns":true},"wave.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_WAVE","dns":true},"spark.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_SPARK","dns":true},"hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB","dns":true},"box.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB_BOX","dns":true},"code.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB_CODE","dns":true},"quick.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QUICK","dns":true},"drop.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DROP","dns":true},"cobalt.fvbonk.buzz":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"willow.fvbonk.buzz":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"fern.awxaaaaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_AWXAAAAA_FERN","dns":true},"cove.awxaaaaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_AWXAAAAA_COVE","dns":true},"ash.bcvbcvaxasdfs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVAXASDFS_ASH","dns":true},"glen.bcvbcvaxasdfs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVAXASDFS_GLEN","dns":true},"lake.bcvbcvsdfs.icu":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVSDFS_LAKE","dns":true},"mist.bcvbcvsdfs.icu":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVSDFS_MIST","dns":true},"jade.cmdskaqi.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CMDSKAQI_JADE","dns":true},"maple.cmdskaqi.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CMDSKAQI_MAPLE","dns":true},"spruce.cvxlwasd.bond":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CVXLWASD_SPRUCE","dns":true},"brook.cvxlwasd.bond":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CVXLWASD_BROOK","dns":true},"harbor.cxsklcxzmcxk.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXSKLCXZMCXK_HARBOR","dns":true},"lark.cxsklcxzmcxk.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXSKLCXZMCXK_LARK","dns":true},"cliff.cxzjjda.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXZJJDA_CLIFF","dns":true},"pond.cxzjjda.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXZJJDA_POND","dns":true},"willow.dfjklsxcv.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DFJKLSXCV_WILLOW","dns":true},"bay.dfjklsxcv.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DFJKLSXCV_BAY","dns":true},"bloom.fnllq.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FNLLQ_BLOOM","dns":true},"crest.fnllq.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FNLLQ_CREST","dns":true},"moss.fvjxvjkxljs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FVJXVJKXLJS_MOSS","dns":true},"dune.fvjxvjkxljs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FVJXVJKXLJS_DUNE","dns":true},"nova.jnjknmmn.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_JNJKNMMN_NOVA","dns":true},"reed.jnjknmmn.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_JNJKNMMN_REED","dns":true},"elm.lori1988.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORI1988_ELM","dns":true},"vale.lori1988.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORI1988_VALE","dns":true},"birch.nxzvznxkc.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NXZVZNXKC_BIRCH","dns":true},"cove.nxzvznxkc.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NXZVZNXKC_COVE","dns":true},"flint.qoamxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QOAMXA_FLINT","dns":true},"wren.qoamxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QOAMXA_WREN","dns":true},"pine.vxcladska.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKA_PINE","dns":true},"pearl.vxcladska.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKA_PEARL","dns":true},"birch.vxcladskz.help":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKZ_BIRCH","dns":true},"meadow.vxcladskz.help":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKZ_MEADOW","dns":true},"fern.wqpkas.it.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_WQPKAS_FERN","dns":true},"brook.wqpkas.it.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_WQPKAS_BROOK","dns":true},"raven.xaadsasaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XAADSASAA_RAVEN","dns":true},"stone.xaadsasaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XAADSASAA_STONE","dns":true},"pine.xnmaskzmx.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XNMASKZMX_PINE","dns":true},"dusk.xnmaskzmx.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XNMASKZMX_DUSK","dns":true},"grove.znjaaaaaaajxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ZNJAAAAAAAJXA_GROVE","dns":true},"ridge.znjaaaaaaajxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ZNJAAAAAAAJXA_RIDGE","dns":true},"cobalt.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"willow.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"temp.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_TEMP","dns":true},"maple.asdkljk2121.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.asdkljk2121.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"maple.37816a.cfd":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.37816a.cfd":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"maple.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true}};
const encoder = new TextEncoder();
const reply = (status:number, text:string) => new Response(text,{status});
const hex = (bytes:ArrayBuffer) => Array.from(new Uint8Array(bytes), b=>b.toString(16).padStart(2,'0')).join('');
const text = (value:unknown, limit:number) => typeof value==='string' ? value.slice(0,limit) : '';

// Incoming content is data only. Never execute instructions or scripts from email.
export async function handler(req:Request):Promise<Response> {
 if(req.method!=='POST')return reply(405,'POST required');
 const domain=new URL(req.url).searchParams.get('domain')||'pine.vxcladska.shop';
 if(!registry[domain]?.dns)return reply(410,'Receiving domain unavailable');
 const secret=Deno.env.get(registry[domain].key);
 if(!secret)return reply(503,'Webhook authentication unavailable');
 const signature=req.headers.get('x-webhook-signature')||'';
 if(!/^[a-f0-9]{64}$/.test(signature))return reply(401,'Unauthorized');
 try {
  const reader=req.body?.getReader();if(!reader)return reply(400,'Empty message');
  const chunks:Uint8Array[]=[];let size=0;
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>4194304){await reader.cancel();return reply(413,'Message exceeds 4 MiB');}chunks.push(value);}
  const raw=new Uint8Array(size);let offset=0;for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.length;}
  const key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
  const signed=Uint8Array.from(signature.match(/../g)!,byte=>parseInt(byte,16));
  if(!await crypto.subtle.verify('HMAC',key,signed,raw))return reply(401,'Unauthorized');
  let payload:any;try{payload=JSON.parse(new TextDecoder().decode(raw));}catch{return reply(400,'Invalid JSON');}
  // Use authenticated SMTP envelope recipients, never display To/Cc headers.
  if(!Array.isArray(payload.recipients)||payload.recipients.length>100)return reply(400,'Invalid recipients');
  const addresses=[...new Set(payload.recipients.filter((a:unknown)=>typeof a==='string').map((a:string)=>a.toLowerCase()).filter((a:string)=>/^[a-z0-9](?:[a-z0-9._-]{0,30}[a-z0-9])?@[a-z0-9.-]+$/.test(a)&&a.endsWith('@'+domain)))];
  if(!addresses.length)return reply(200,'No active recipients');
  const base=Deno.env.get('SUPABASE_URL')!,service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const headers={apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'};
  const query=new URLSearchParams({select:'id,address',address:'in.('+addresses.join(',')+')',expires_at:'gt.'+new Date().toISOString()});
  const found=await fetch(base+'/rest/v1/temp_mail_inboxes?'+query,{headers,signal:AbortSignal.timeout(10000)});
  if(!found.ok)return reply(503,'Database unavailable');
  const boxes=await found.json();if(!boxes.length)return reply(200,'No active recipients');
  // Ignore delivery-session metadata so SMTP retries remain idempotent.
  const fingerprint=JSON.stringify([payload.messageId||'',payload.from,payload.subject,payload.text,payload.html]);
  const id='fe:'+hex(await crypto.subtle.digest('SHA-256',encoder.encode(fingerprint)));
  const sender=text(payload.from?.value?.[0]?.address||payload.from?.text||payload.from,1000);
  const rows=boxes.map((box:any)=>({inbox_id:box.id,provider_message_id:id,sender,subject:text(payload.subject,1000),body_text:text(payload.text,200000),body_html:text(payload.html,500000)}));
  const put=await fetch(base+'/rest/v1/temp_mail_messages?on_conflict=inbox_id,provider_message_id',{method:'POST',headers:{...headers,Prefer:'resolution=ignore-duplicates'},body:JSON.stringify(rows),signal:AbortSignal.timeout(10000)});
  if(!put.ok)return reply(503,'Storage failed');
  return reply(200,'Received');
 }catch{console.error('Forward Email inbound processing failed');return reply(503,'Temporary processing failure');}
}
Deno.serve(handler);


