const URL_BASE="https://fpidzorviwktkqzntpmv.supabase.co";
const KEY="sb_publishable_dixJle7kBjtfX2L55W7p0g_lYGVz7kR";
const $=id=>document.getElementById(id);
let session=null,inbox=null,loading=false,boxes=[],mailOffset=0;
function status(t){$("status").textContent=t}
function enabled(v){for(const id of ["copy","create","refresh","domain","history","login","register","logout","change-password","more-mail"])$(id).disabled=!v;}
async function request(path,options={},auth=true){
 const response=await fetch(URL_BASE+path,{signal:AbortSignal.timeout(25000),...options,headers:{apikey:KEY,"Content-Type":"application/json",...(auth?{Authorization:"Bearer "+session.access_token}:{}),...options.headers}});
 const body=await response.json().catch(()=>null);
 if(!response.ok)throw new Error(body?.msg||body?.message||body?.error_description||"请求失败 ("+response.status+")");
 return body;
}
async function identity(){
 return navigator.locks?navigator.locks.request("temp-mail-auth",ensureIdentity):ensureIdentity();
}
async function ensureIdentity(){
 try{const saved=JSON.parse(localStorage.getItem("temp-mail-session"));if(saved)session=saved;}catch{}
 if(session&&session.expires_at*1000>Date.now()+60000)return;
 if(session?.refresh_token){
 try{session=await request("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:session.refresh_token})},false);}catch(e){$("reconnect").hidden=false;throw new Error("浏览器身份已失效。重新建立身份后将使用新的独立收件箱。");}
 }else{
 session=await request("/auth/v1/signup",{method:"POST",body:"{}"},false);
 }
 if(!session?.access_token)throw new Error("无法建立独立身份，请确认匿名登录已开启");
 session.expires_at=Math.floor(Date.now()/1000)+session.expires_in;
 localStorage.setItem("temp-mail-session",JSON.stringify(session));
}
function showInbox(){
 $("address").value=inbox?.address||"";
 if(inbox && [...$("domain").options].some(o=>o.value===inbox.address.split("@")[1]))$("domain").value=inbox.address.split("@")[1];
 $("expiry").textContent=inbox?(inbox.expires_at==="infinity"?"长期保存 · 归当前账号所有":"游客到期时间："+new Date(inbox.expires_at).toLocaleString()):"请选择或生成邮箱";
 $("copy").disabled=!inbox;
}
function registered(){return session?.user?.is_anonymous===false;}
function saveSession(value){session=value;session.expires_at=Math.floor(Date.now()/1000)+value.expires_in;localStorage.setItem("temp-mail-session",JSON.stringify(session));accountUI();}
function accountUI(){const logged=registered();$("account-form").hidden=logged;$("account-signed").hidden=!logged;$("account-label").textContent=logged?"已登录 · "+session.user.email.split("@")[0]:"账号登录 · 长期保存";$("account-user").textContent=logged?"此账号的邮箱与邮件长期保存。":"";}
async function refreshHistory(){
 boxes=[];for(let offset=0;;offset+=200){const page=await request("/rest/v1/temp_mail_inboxes?select=*&order=created_at.desc,id.desc&limit=200&offset="+offset);boxes.push(...page);if(page.length<200)break;}
 const select=$("history");select.replaceChildren();
 for(const box of boxes){const option=document.createElement("option");option.value=box.id;option.textContent=box.address+(box.expires_at==="infinity"?" · 长期":" · 游客");select.append(option);}
 if(!boxes.length){const option=document.createElement("option");option.value="";option.textContent="尚无历史邮箱";select.append(option);}
 if(inbox&&boxes.some(b=>b.id===inbox.id))select.value=inbox.id;
}
async function loadInbox(){
 accountUI();if(registered())await request("/rest/v1/rpc/keep_my_mailboxes",{method:"POST",body:"{}"});
 await refreshHistory();const selected=localStorage.getItem("temp-mail-selected-"+session.user.id);
 inbox=boxes.find(b=>b.id===selected)||boxes[0]||null;
 if(inbox){$("history").value=inbox.id;showInbox();await messages();}
 else if([...$("domain").options].some(o=>o.value&&!o.disabled))await create();
 else{showInbox();status("当前没有可生成的邮箱后缀");}
}
async function loadDomains(){
 const rows=await request("/functions/v1/mail-domains",{},false),select=$("domain"),old=select.value;select.replaceChildren();
 for(const r of rows.sort((a,b)=>Number(b.available)-Number(a.available)||a.domain.localeCompare(b.domain))){const option=document.createElement("option");option.value=r.domain;option.disabled=!r.available;option.textContent=r.domain+(r.available?"":" · "+r.reason);select.append(option);}
 if([...select.options].some(o=>o.value===old&&!o.disabled))select.value=old;
 else select.value=[...select.options].find(o=>!o.disabled)?.value||"";
}
async function create(){
 status("正在生成地址…");
 const result=await request("/functions/v1/create-inbox",{method:"POST",body:JSON.stringify({domain:$("domain").value})});
 inbox=Array.isArray(result)?result[0]:result;
 localStorage.setItem("temp-mail-selected-"+session.user.id,inbox.id);await refreshHistory();
 randomName();randomPassword();
 $("random-status").textContent="新邮箱、名字和密码已一起生成";
 $("detail").hidden=true;showInbox();$("list").textContent="暂无邮件。收到邮件后会自动显示。";
 status("地址已就绪，可以收信");
 setTimeout(()=>run(messages),0);
}

function renderBody(mail){
 const body=$("body");body.replaceChildren();
 const safeURL=value=>{try{const u=new URL(value);return ["https:","http:"].includes(u.protocol)?u.href:null;}catch{return null;}};
 const link=(href,label)=>{const a=document.createElement("a");a.href=href;a.textContent=label;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer";return a;};
 if(mail.body_html){
 const parsed=new DOMParser().parseFromString(mail.body_html,"text/html");
 const allowed=new Set(["P","DIV","SPAN","BR","STRONG","B","EM","I","U","S","H1","H2","H3","H4","UL","OL","LI","BLOCKQUOTE","PRE","CODE","TABLE","TBODY","THEAD","TR","TD","TH","HR","A"]);
 const blocked=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","FORM","INPUT","BUTTON","SVG","MATH","LINK","META","BASE","TEMPLATE","NOSCRIPT"]);
 const clean=(node,parent)=>{
 if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return;}
 if(node.nodeType!==1||blocked.has(node.tagName))return;
 if(node.tagName==="IMG"){if(node.getAttribute("alt"))parent.append(document.createTextNode(node.getAttribute("alt")));return;}
 let target=parent;
 if(allowed.has(node.tagName)){
 target=document.createElement(node.tagName.toLowerCase());
 if(node.tagName==="A"){
 const url=safeURL(node.getAttribute("href"));if(url){target=link(url,"");}else target=document.createElement("span");
 }
 parent.append(target);
 }
 for(const child of node.childNodes)clean(child,target);
 };
 for(const child of parsed.body.childNodes)clean(child,body);
 }else{
 const text=mail.body_text||"此邮件没有正文。";let cursor=0;
 for(const match of text.matchAll(/https?:\/\/[^\s<>"']+/g)){
 body.append(document.createTextNode(text.slice(cursor,match.index)));
 const href=safeURL(match[0]);body.append(href?link(href,match[0]):document.createTextNode(match[0]));
 cursor=match.index+match[0].length;
 }
 body.append(document.createTextNode(text.slice(cursor)));
 body.classList.add("plain-text");
 }
 if(mail.body_html)body.classList.remove("plain-text");
}

async function messages(append=false){
 if(!inbox)return;
 if(inbox.expires_at!=="infinity"&&new Date(inbox.expires_at)<=new Date()){inbox=null;showInbox();$("list").textContent="邮箱已停用";$("detail").hidden=true;return;}
 if(!append)mailOffset=0;
 const rows=await request("/rest/v1/temp_mail_messages?select=id,sender,subject,received_at&inbox_id=eq."+encodeURIComponent(inbox.id)+"&order=received_at.desc,id.desc&limit=100&offset="+mailOffset);
 const list=$("list");if(!append)list.replaceChildren();
 if(!rows.length&&!append)list.textContent="暂无邮件。收到邮件后会自动显示。";
 for(const row of rows){
 const button=document.createElement("button");button.className="mail";
 const title=document.createElement("strong");title.textContent=row.subject||"（无主题）";
 const meta=document.createElement("small");meta.textContent=row.sender+" · "+new Date(row.received_at).toLocaleString();
 button.append(title,meta);button.onclick=()=>run(async()=>{
 const details=await request("/rest/v1/temp_mail_messages?select=subject,sender,body_text,body_html&id=eq."+encodeURIComponent(row.id));
 if(!details.length)throw new Error("邮件已到期或不可访问");
 $("subject").textContent=details[0].subject||"（无主题）";$("sender").textContent=details[0].sender;
 renderBody(details[0]);$("detail").hidden=false;
 });list.append(button);
 }
 mailOffset+=rows.length;$("more-mail").hidden=rows.length<100;
 status("已更新 · "+new Date().toLocaleTimeString());
}
async function run(fn,needsIdentity=true){
 if(loading)return;loading=true;enabled(false);
 try{if(needsIdentity)await identity();accountUI();if(inbox&&inbox.user_id!==session?.user?.id){inbox=null;$("detail").hidden=true;showInbox();await loadInbox();}await fn();}catch(e){status(e.message);}finally{loading=false;enabled(!!session);$("copy").disabled=!inbox;}
}
$("copy").onclick=()=>navigator.clipboard.writeText(inbox.address).then(()=>status("地址已复制")).catch(()=>status("请选中上方地址手动复制"));
$("domain").onchange=()=>{status("已选择 "+$("domain").value+"，点击生成新地址后生效");};
$("create").onclick=()=>run(create);$("refresh").onclick=()=>run(messages);
$("reconnect").onclick=()=>{if(loading)return;localStorage.removeItem("temp-mail-session");session=null;inbox=null;$("detail").hidden=true;$("reconnect").hidden=true;run(loadInbox);};

function randomIndex(max){
 const value=new Uint32Array(1),limit=Math.floor(4294967296/max)*max;
 do{crypto.getRandomValues(value);}while(value[0]>=limit);
 return value[0]%max;
}
function randomName(){
 const first=["Alex","Ethan","Oliver","Noah","Leo","Lucas","Mason","Henry","Liam","Owen","Emma","Ava","Mia","Ella","Lily","Chloe","Sofia","Nora","Grace","Alice"];
 const last=["Morgan","Taylor","Parker","Reed","Hayes","Brooks","Bennett","Carter","Bailey","Turner","Collins","Foster","Gray","Cooper","Miller","Walker","Scott","Wilson","Davis","Clark"];
 $("random-name").value=first[randomIndex(first.length)]+" "+last[randomIndex(last.length)];
}
function randomPassword(){
 const groups=["ABCDEFGHJKLMNPQRSTUVWXYZ","abcdefghijkmnopqrstuvwxyz","23456789","!#$%_-"];
 const all=groups.join("");
 const chars=groups.map(g=>g[randomIndex(g.length)]);
 const length=8+randomIndex(7);
 while(chars.length<length)chars.push(all[randomIndex(all.length)]);
 for(let i=chars.length-1;i>0;i--){const j=randomIndex(i+1);[chars[i],chars[j]]=[chars[j],chars[i]];}
 $("random-password").value=chars.join("");
}
async function copyRandom(id,label){
 try{await navigator.clipboard.writeText($(id).value);$("random-status").textContent=label+"已复制";}
 catch{$(id).focus();$(id).select();$("random-status").textContent="请手动复制已选中的"+label;}
}
$("new-name").onclick=()=>{randomName();$("random-status").textContent="名字已重新生成";};
$("new-password").onclick=()=>{randomPassword();$("random-status").textContent="密码已重新生成";};
$("copy-name").onclick=()=>copyRandom("random-name","名字");
$("copy-password").onclick=()=>copyRandom("random-password","密码");
randomName();randomPassword();

$("history").onchange=()=>run(async()=>{inbox=boxes.find(b=>b.id===$("history").value)||null;$("detail").hidden=true;if(inbox)localStorage.setItem("temp-mail-selected-"+session.user.id,inbox.id);showInbox();await messages();});
$("more-mail").onclick=()=>run(()=>messages(true));
async function accountAction(mode){
 if(!$("account-form").reportValidity())return;
 await run(async()=>{
  const username=$("account-name").value.trim().toLowerCase(),password=$("account-password").value;
  if(!/^[a-z0-9][a-z0-9_-]{2,31}$/.test(username))throw new Error("账号格式不正确");
  
  const result=mode==="register"?await request("/functions/v1/mail-account",{method:"POST",body:JSON.stringify({username,password})}):await request("/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email:username+"@accounts.temp-mail.invalid",password})},false);
  saveSession(result);$("account-password").value="";inbox=null;$("detail").hidden=true;await loadInbox();
  $("account-status").textContent=mode==="register"?"注册成功，当前游客邮箱已长期保存。请记好账号密码。":"登录成功，已载入此账号的邮箱与历史邮件。";
 },mode==="register");
}
$("account-form").onsubmit=e=>{e.preventDefault();accountAction("login");};
$("register").onclick=()=>accountAction("register");
$("change-password").onclick=()=>run(async()=>{const password=$("account-new-password").value;if(password.length<10||password.length>128)throw new Error("新密码需要 10–128 位");await request("/auth/v1/user",{method:"PUT",body:JSON.stringify({password})});$("account-new-password").value="";$("account-status").textContent="登录密码已更新，请妥善保存。";});
$("logout").onclick=async()=>{
 if(loading)return;loading=true;enabled(false);
 try{await identity();await request("/auth/v1/logout",{method:"POST",body:"{}"});localStorage.removeItem("temp-mail-session");session=null;inbox=null;boxes=[];$("history").replaceChildren();$("list").replaceChildren();$("detail").hidden=true;$("account-new-password").value="";await identity();accountUI();await loadInbox();$("account-status").textContent="已退出；重新登录即可找回历史。当前使用新的游客身份。";}catch(e){status(e.message);}finally{loading=false;enabled(!!session);}
};
try{await loadDomains();await run(loadInbox);}catch(e){enabled(false);status("邮箱后缀加载失败："+e.message);}
setInterval(()=>{if(!document.hidden&&mailOffset<=100)run(messages);},10000);
