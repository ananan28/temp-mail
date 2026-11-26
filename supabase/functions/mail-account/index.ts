const cors={'Access-Control-Allow-Origin':'https://ananan28.github.io','Access-Control-Allow-Headers':'authorization,apikey,content-type','Access-Control-Allow-Methods':'POST,OPTIONS'};
const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json','Cache-Control':'no-store'}});
Deno.serve(async(req:Request)=>{
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return reply(405,{message:'POST required'});
 const base=Deno.env.get('SUPABASE_URL')!,key=Deno.env.get('SUPABASE_ANON_KEY')!,service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
 const auth=req.headers.get('authorization')||'';
 if(!/^Bearer [\w.-]+$/.test(auth))return reply(401,{message:'请先连接游客邮箱'});
 const call=(url:string,options:RequestInit)=>fetch(base+url,{...options,signal:AbortSignal.timeout(15000)});
 try{
  const u=await call('/auth/v1/user',{headers:{apikey:key,Authorization:auth}});
  if(!u.ok)return reply(401,{message:'登录已失效'});
  const user=await u.json();
  if(!user.is_anonymous)return reply(409,{message:'当前已经登录账号，请先退出再注册新账号'});
  const data=await req.json().catch(()=>null),username=data?.username?.trim().toLowerCase(),password=data?.password;
  if(typeof username!=='string'||! /^[a-z0-9][a-z0-9_-]{2,31}$/.test(username))return reply(400,{message:'账号需要 3–32 位英文字母、数字、下划线或短横线'});
  if(typeof password!=='string'||password.length<10||password.length>128)return reply(400,{message:'登录密码需要 10–128 位'});
  // Reserved non-deliverable identity namespace: no third-party email is claimed.
  const email=username+'@accounts.temp-mail.invalid';
  const headers={apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'};
  const updated=await call('/auth/v1/admin/users/'+user.id,{method:'PUT',headers,body:JSON.stringify({email,password,email_confirm:true})});
  if(!updated.ok)return reply(updated.status===422?409:400,{message:'账号不可用或密码不符合要求，请换一个账号或加强密码'});
  const login=await call('/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  if(!login.ok)return reply(503,{message:'账号已建立，请使用账号密码登录'});
  const session=await login.json();
  const saved=await call('/rest/v1/temp_mail_inboxes?user_id=eq.'+user.id,{method:'PATCH',headers,body:JSON.stringify({expires_at:'infinity'})});
  return reply(200,{...session,mailboxes_saved:saved.ok});
 }catch{return reply(503,{message:'暂时无法注册，请重试；如果账号已建立，请直接登录'});}
});
