const registry:Record<string,{key:string,dns:boolean}>={"mail.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_MAIL","dns":true},"inbox.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY","dns":true},"box.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BOX","dns":true},"code.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CODE","dns":true},"receive.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_RECEIVE","dns":true},"niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD","dns":false},"nova.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_NOVA","dns":true},"mint.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_MINT","dns":true},"echo.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_ECHO","dns":true},"wave.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_WAVE","dns":true},"spark.niasdnakd.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NIASDNAKD_SPARK","dns":true},"hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB","dns":true},"box.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB_BOX","dns":true},"code.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_HAHJXBNB_CODE","dns":true},"quick.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QUICK","dns":true},"drop.hahjxbnb.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DROP","dns":true},"loriqiu.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORIQIU","dns":false},"amber.loriqiu.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORIQIU_AMBER","dns":false},"cedar.loriqiu.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORIQIU_CEDAR","dns":false},"orbit.loriqiu.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORIQIU_ORBIT","dns":false},"cobalt.fvbonk.buzz":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"willow.fvbonk.buzz":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"fkoskokx.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FKOSKOKX","dns":false},"amber.fkoskokx.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FKOSKOKX_AMBER","dns":false},"cedar.fkoskokx.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FKOSKOKX_CEDAR","dns":false},"orbit.fkoskokx.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FKOSKOKX_ORBIT","dns":false},"fern.awxaaaaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_AWXAAAAA_FERN","dns":true},"cove.awxaaaaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_AWXAAAAA_COVE","dns":true},"ash.bcvbcvaxasdfs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVAXASDFS_ASH","dns":true},"glen.bcvbcvaxasdfs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVAXASDFS_GLEN","dns":true},"lake.bcvbcvsdfs.icu":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVSDFS_LAKE","dns":true},"mist.bcvbcvsdfs.icu":{"key":"FORWARDEMAIL_WEBHOOK_KEY_BCVBCVSDFS_MIST","dns":true},"jade.cmdskaqi.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CMDSKAQI_JADE","dns":true},"maple.cmdskaqi.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CMDSKAQI_MAPLE","dns":true},"spruce.cvxlwasd.bond":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CVXLWASD_SPRUCE","dns":true},"brook.cvxlwasd.bond":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CVXLWASD_BROOK","dns":true},"harbor.cxsklcxzmcxk.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXSKLCXZMCXK_HARBOR","dns":true},"lark.cxsklcxzmcxk.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXSKLCXZMCXK_LARK","dns":true},"cliff.cxzjjda.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXZJJDA_CLIFF","dns":true},"pond.cxzjjda.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_CXZJJDA_POND","dns":true},"willow.dfjklsxcv.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DFJKLSXCV_WILLOW","dns":true},"bay.dfjklsxcv.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_DFJKLSXCV_BAY","dns":true},"bloom.fnllq.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FNLLQ_BLOOM","dns":true},"crest.fnllq.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FNLLQ_CREST","dns":true},"moss.fvjxvjkxljs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FVJXVJKXLJS_MOSS","dns":true},"dune.fvjxvjkxljs.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_FVJXVJKXLJS_DUNE","dns":true},"nova.jnjknmmn.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_JNJKNMMN_NOVA","dns":true},"reed.jnjknmmn.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_JNJKNMMN_REED","dns":true},"elm.lori1988.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORI1988_ELM","dns":true},"vale.lori1988.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_LORI1988_VALE","dns":true},"birch.nxzvznxkc.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NXZVZNXKC_BIRCH","dns":true},"cove.nxzvznxkc.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_NXZVZNXKC_COVE","dns":true},"flint.qoamxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QOAMXA_FLINT","dns":true},"wren.qoamxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_QOAMXA_WREN","dns":true},"pine.vxcladska.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKA_PINE","dns":true},"pearl.vxcladska.shop":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKA_PEARL","dns":true},"birch.vxcladskz.help":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKZ_BIRCH","dns":true},"meadow.vxcladskz.help":{"key":"FORWARDEMAIL_WEBHOOK_KEY_VXCLADSKZ_MEADOW","dns":true},"fern.wqpkas.it.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_WQPKAS_FERN","dns":true},"brook.wqpkas.it.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_WQPKAS_BROOK","dns":true},"raven.xaadsasaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XAADSASAA_RAVEN","dns":true},"stone.xaadsasaa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XAADSASAA_STONE","dns":true},"pine.xnmaskzmx.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XNMASKZMX_PINE","dns":true},"dusk.xnmaskzmx.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_XNMASKZMX_DUSK","dns":true},"grove.znjaaaaaaajxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ZNJAAAAAAAJXA_GROVE","dns":true},"ridge.znjaaaaaaajxa.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ZNJAAAAAAAJXA_RIDGE","dns":true},"cobalt.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"willow.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"temp.kellykhoo.com":{"key":"FORWARDEMAIL_WEBHOOK_KEY_TEMP","dns":true},"maple.asdkljk2121.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.asdkljk2121.cam":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"maple.37816a.cfd":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.37816a.cfd":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true},"maple.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_MAPLE","dns":true},"birch.polkmk4.art":{"key":"FORWARDEMAIL_WEBHOOK_KEY_ASDKLJK2121_BIRCH","dns":true}};
const domains=new Set(Object.keys(registry).filter(d=>registry[d].dns));
const cors = {'Access-Control-Allow-Origin':'https://ananan28.github.io','Access-Control-Allow-Headers':'authorization,apikey,content-type','Access-Control-Allow-Methods':'POST,OPTIONS','Vary':'Origin'};
const reply = (status:number, body:unknown) => new Response(JSON.stringify(body), {status,headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}});
class Failure extends Error { status:number; constructor(status:number,message:string){super(message);this.status=status;} }
export async function handler(req:Request):Promise<Response> {
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return reply(405,{message:'POST required'});
 const authorization=req.headers.get('authorization')||'';
 if(!/^Bearer [\w.-]+$/.test(authorization))return reply(401,{message:'请重新建立浏览器身份'});
 const base=Deno.env.get('SUPABASE_URL')!;
 const publicKey=Deno.env.get('SUPABASE_ANON_KEY')!;
 const userHeaders={apikey:publicKey,Authorization:authorization,'Content-Type':'application/json'};
 const call=async(url:string,options:RequestInit={})=>fetch(url,{...options,signal:AbortSignal.timeout(15000)});
 try {
  const identity=await call(base+'/auth/v1/user',{headers:userHeaders});
  if(!identity.ok)throw new Failure(401,'浏览器身份已失效，请重新连接');
  const user=await identity.json();
  if(!user.id)throw new Failure(401,'无法验证浏览器身份');
  const input=await req.json().catch(()=>null);
  if(!input||!domains.has(input.domain))throw new Failure(400,'不支持这个邮箱后缀');
  if(!Deno.env.get(registry[input.domain].key))throw new Failure(503,'这个后缀缺少收信密钥');
  if(input.prefix!=null&&(typeof input.prefix!=='string'||! /^[a-z0-9](?:[a-z0-9._-]{0,30}[a-z0-9])?$/i.test(input.prefix)||input.prefix.includes('..')))throw new Failure(400,'前缀需 1–32 位字母、数字、点、下划线或短横线，首尾为字母或数字');
  let box:any;
  if(input.inbox_id){
   if(!/^[a-f0-9-]{36}$/.test(input.inbox_id))throw new Failure(400,'无效收件箱');
   const query=new URLSearchParams({select:'*',id:'eq.'+input.inbox_id});
   const found=await call(base+'/rest/v1/temp_mail_inboxes?'+query,{headers:userHeaders});
   if(!found.ok)throw new Failure(503,'收件箱读取失败');
   box=(await found.json())[0];
   if(!box||box.user_id!==user.id||box.address.split('@')[1]!==input.domain)throw new Failure(404,'收件箱不存在、已到期或不属于你');
  }else{
   // Database RPC keeps its existing ownership policy and uniqueness retry.
   const created=await call(base+'/rest/v1/rpc/create_temp_mail_inbox',{method:'POST',headers:userHeaders,body:JSON.stringify({p_domain:input.domain,p_prefix:input.prefix||null})});
   if(!created.ok){const error=await created.json().catch(()=>null);throw new Failure(error?.code==='23505'?409:400,error?.code==='23505'?'这个邮箱前缀已被使用，请换一个':'邮箱创建失败，请检查前缀和后缀');}
   const value=await created.json();box=Array.isArray(value)?value[0]:value;
  }
  return reply(200,box);
 }catch(error){
  if(error instanceof Failure)return reply(error.status,{message:error.message});
  console.error('Mailbox provisioning failed');
  return reply(503,{message:'收信配置暂时失败，请稍后重试'});
 }
}
Deno.serve(handler);


