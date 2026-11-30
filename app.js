import {extractVerificationCodes} from "./verification-codes.js?v=20261201-01";
const URL_BASE="https://fpidzorviwktkqzntpmv.supabase.co";
const KEY="sb_publishable_dixJle7kBjtfX2L55W7p0g_lYGVz7kR";
const $=id=>document.getElementById(id);
let session=null,inbox=null,loading=false,boxes=[],mailOffset=0,currentMail=null,onlyFavorites=false,searchTimer;
function status(t){$("status").textContent=t}
function enabled(v){for(const id of ["copy","create","refresh","domain","history","login","register","logout","change-password","more-mail","save-label","favorite-box","delete-box"])$(id).disabled=!v;}
async function request(path,options={},auth=true){
 const response=await fetch(URL_BASE+path,{signal:AbortSignal.timeout(25000),...options,headers:{apikey:KEY,"Content-Type":"application/json",...(auth?{Authorization:"Bearer "+session.access_token}:{}),...options.headers}});
 const body=await response.json().catch(()=>null);
 if(!response.ok)throw new Error(body?.msg==="Invalid login credentials"?"账号或密码不正确":body?.msg||body?.message||body?.error_description||"请求失败 ("+response.status+")");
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
async function updateBox(fields){
 if(!inbox)throw new Error("请先选择邮箱");
 const rows=await request("/rest/v1/temp_mail_inboxes?id=eq."+encodeURIComponent(inbox.id),{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(fields)});
 if(!rows?.length)throw new Error("邮箱不可修改或已到期");inbox=rows[0];const pos=boxes.findIndex(b=>b.id===inbox.id);if(pos>=0)boxes[pos]=inbox;renderHistory();return inbox;
}
async function create(){
 status("正在生成邮箱与随机资料…");const result=await request("/functions/v1/create-inbox",{method:"POST",body:JSON.stringify({domain:chosenDomain(),prefix:$("custom-prefix").value.trim().toLowerCase()||null})});inbox=Array.isArray(result)?result[0]:result;
 randomName();randomPassword();
 try{await updateBox({generated_name:$("random-name").value,generated_password:$("random-password").value});}catch(e){await refreshHistory();$("detail").hidden=true;showInbox();status("邮箱已创建，但随机资料未保存："+e.message);return;}
 localStorage.setItem("temp-mail-selected-"+session.user.id,inbox.id);await refreshHistory();$("detail").hidden=true;showInbox();await messages();status("邮箱与随机资料已保存");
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
 const keyword=$("mail-search").value.trim().replace(/[^\p{L}\p{N} @+:-]/gu," ").slice(0,120);
 const filters=(keyword?"&or="+encodeURIComponent("(subject.ilike.*"+keyword+"*,sender.ilike.*"+keyword+"*,body_text.ilike.*"+keyword+"*)"):"")+($("unread-only").checked?"&is_read=eq.false":"");
 const rows=await request("/rest/v1/temp_mail_messages?select=id,sender,subject,received_at,is_read&inbox_id=eq."+encodeURIComponent(inbox.id)+"&order=received_at.desc,id.desc&limit=100&offset="+mailOffset+filters);
 $("mail-stats").textContent="本页未读 "+rows.filter(r=>!r.is_read).length;
 const list=$("list");if(!append)list.replaceChildren();
 if(!rows.length&&!append)list.textContent="暂无邮件。收到邮件后会自动显示。";
 for(const row of rows){
 const button=document.createElement("button");button.className="mail"+(row.is_read?"":" unread");
 const title=document.createElement("strong");title.textContent=row.subject||"（无主题）";
 const meta=document.createElement("small");meta.textContent=row.sender+" · "+new Date(row.received_at).toLocaleString();
 button.append(title,meta);button.onclick=()=>run(async()=>{
 const details=await request("/rest/v1/temp_mail_messages?select=id,inbox_id,subject,sender,body_text,body_html,received_at,is_read&id=eq."+encodeURIComponent(row.id));
 if(!details.length)throw new Error("邮件已到期或不可访问");
 $("subject").textContent=details[0].subject||"（无主题）";$("sender").textContent=details[0].sender;
 currentMail=details[0];renderBody(currentMail);renderCodes(currentMail);$("detail").hidden=false;await setRead(currentMail.id,true);button.classList.remove("unread");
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

let authMode="login",domainRows=[];
function openAccount(){ $("account-dialog").showModal(); $("account-status").classList.remove("error");setTimeout(()=>$(registered()?"account-new-password":"account-name").focus(),0); }
$("account-entry").onclick=openAccount;$("open-account").onclick=openAccount;
$("close-account").onclick=()=>$("account-dialog").close();
$("close-domains").onclick=()=>$("domain-dialog").close();
for(const id of ["account-dialog","domain-dialog"])$(id).addEventListener("click",e=>{if(e.target===$(id)){const r=$(id).getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$(id).close();}});
function authTab(mode){authMode=mode;$("tab-login").classList.toggle("selected",mode==="login");$("tab-register").classList.toggle("selected",mode==="register");$("login").hidden=mode!=="login";$("register").hidden=mode!=="register";$("confirm-wrap").hidden=mode!=="register";$("account-confirm").required=mode==="register";$("account-password").autocomplete=mode==="register"?"new-password":"current-password";$("account-label").textContent=mode==="register"?"创建你的私人空间":"欢迎回来";$("auth-description").textContent=mode==="register"?"注册后，当前游客邮箱与邮件将绑定到你的账号。":"登录你的账号，继续上次的邮件。";$("account-status").classList.remove("error");$("account-status").textContent="请妥善保管账号密码，目前不支持忘记密码找回。";}
const confirmation=document.createElement("div");confirmation.id="confirm-wrap";confirmation.className="confirm-field";confirmation.hidden=true;confirmation.innerHTML='<label for="account-confirm">确认登录密码</label><input id="account-confirm" type="password" autocomplete="new-password" placeholder="再次输入登录密码" maxlength="128">';
$("account-password").insertAdjacentElement("afterend",confirmation);
const passwordTools=document.createElement("div");passwordTools.className="password-tools";passwordTools.innerHTML='<span id="strength-label">至少 10 位，建议混合字母、数字和符号</span><button type="button" id="show-password">显示密码</button>';
confirmation.insertAdjacentElement("afterend",passwordTools);
$("show-password").onclick=()=>{const show=$("account-password").type==="password";$("account-password").type=show?"text":"password";$("show-password").textContent=show?"隐藏密码":"显示密码";};
$("account-password").placeholder="输入你的登录密码";$("account-name").placeholder="例如 posta_2026";$("account-new-password").placeholder="输入新的登录密码";
$("tab-login").onclick=()=>authTab("login");$("tab-register").onclick=()=>authTab("register");
const previousAccountUI=accountUI;accountUI=function(){previousAccountUI();const yes=registered(),name=yes?session.user.email.split("@")[0]:"游客工作空间";$("account-entry").textContent=yes?"账号设置":"登录 / 注册";$("sidebar-user").textContent=name;$("avatar").textContent=yes?name.slice(0,1).toUpperCase():"G";$("sidebar-plan").textContent=yes?"长期保存 · 私人账号":"注册后长期保存";$("auth-tabs").hidden=yes;$("auth-description").textContent=yes?"管理你的登录凭据与私人邮件空间。":authMode==="register"?"注册并保留当前浏览器内的游客邮箱。":"登录你的账号，继续上次的邮件。";if(!yes)$("account-label").textContent=authMode==="register"?"创建你的私人空间":"欢迎回来";};
const originalAccountAction=accountAction;accountAction=async function(mode){if(mode==="register"&&$("account-password").value!==$("account-confirm").value){$("account-status").classList.add("error");$("account-status").textContent="两次输入的密码不一致，请检查。";$("account-confirm").focus();return;}await originalAccountAction(mode);if(registered()){$("account-confirm").value="";$("account-status").classList.remove("error");}else{$("account-status").textContent=$("status").textContent;$("account-status").classList.add("error");}};
$("account-form").onsubmit=e=>{e.preventDefault();accountAction(authMode);};
function renderHistory(){const target=$("history-cards"),query=$("history-search").value.trim().toLowerCase();target.replaceChildren();$("box-count").textContent=boxes.length;const matches=boxes.filter(b=>(!onlyFavorites||b.favorite)&&(b.address+" "+(b.label||"")).toLowerCase().includes(query)).sort((a,b)=>Number(!!b.favorite)-Number(!!a.favorite));for(const b of matches){const button=document.createElement("button");button.className="history-card"+(inbox?.id===b.id?" active":"");button.type="button";const name=document.createElement("strong");name.textContent=(b.favorite?"★ ":"")+(b.label||b.address);const sub=document.createElement("small");sub.textContent=(b.label?b.address+" · ":"")+(b.expires_at==="infinity"?"长期保存":"游客邮箱 · 24 小时");button.append(name,sub);button.onclick=()=>{if(loading)return;$("history").value=b.id;$("history").onchange();};target.append(button);}if(!matches.length){const text=document.createElement("p");text.className="muted";text.textContent=query?"没有匹配的邮箱":"新建邮箱后会保存在这里";target.append(text);}}
$("history-search").oninput=renderHistory;
const originalRefreshHistory=refreshHistory;refreshHistory=async function(){await originalRefreshHistory();renderHistory();};
const originalShowInbox=showInbox;showInbox=function(){originalShowInbox();renderHistory();restoreProfile();$("retention-tag").textContent=inbox?.expires_at==="infinity"?"长期保存":"游客邮箱";};
function renderDomains(){const query=$("domain-search").value.trim().toLowerCase(),grid=$("domain-grid");grid.replaceChildren();const available=domainRows.filter(r=>r.available).length;$("domain-count").textContent=available;$("domain-summary").textContent=available+" 个可用后缀 · "+(domainRows.length-available)+" 个待配置";for(const row of domainRows.filter(r=>r.domain.includes(query))){const card=document.createElement("div");card.className="domain-card"+(row.available?"":" pending");const name=document.createElement("strong");name.textContent=row.domain;const badge=document.createElement("span");badge.textContent=row.available?"可创建邮箱":"待配置";const hint=document.createElement("small");hint.textContent=row.available?"已具备当前后台收信配置":row.reason+" · 补齐后重新核验启用";card.append(name,badge,hint);if(row.available){const use=document.createElement("button");use.textContent="使用此后缀";use.onclick=()=>{$("domain").value=row.domain;$("domain").onchange();$("domain-dialog").close();};card.append(use);}grid.append(card);}}
const originalLoadDomains=loadDomains;loadDomains=async function(){await originalLoadDomains();domainRows=[...$("domain").options].map(o=>({domain:o.value,available:!o.disabled,reason:o.disabled?o.textContent.split(" · ").slice(1).join(" · "):""}));renderDomains();};
$("nav-domains").onclick=()=>{$("domain-dialog").showModal();};$("nav-mail").onclick=()=>{$("history-search").focus();};
$("domain-search").oninput=renderDomains;$("reload-domains").onclick=async()=>{$("reload-domains").disabled=true;try{await loadDomains();}catch(e){$("domain-summary").textContent=e.message;}finally{$("reload-domains").disabled=false;}};
$("close-mail").onclick=()=>{$("detail").hidden=true;};
const mobileHistory=document.createElement("div");mobileHistory.className="history-mobile";mobileHistory.hidden=true;const mobileLabel=document.createElement("label");mobileLabel.htmlFor="history";mobileLabel.textContent="我的历史邮箱";const historySelect=$("history");historySelect.hidden=false;mobileHistory.append(mobileLabel,historySelect);document.querySelector(".controls").prepend(mobileHistory);
function restoreProfile(){
 $("random-name").value=inbox?.generated_name||"";$("random-password").value=inbox?.generated_password||"";
 $("random-status").textContent=inbox?(inbox.generated_name||inbox.generated_password?"已恢复此邮箱保存的资料":"此旧邮箱没有已存资料，点击换一个后会保存。起初未保存的资料无法恢复。 "):"先创建邮箱，再保存随机资料。";
 $("mailbox-label").value=inbox?.label||"";$("favorite-box").textContent=inbox?.favorite?"★ 已收藏":"☆ 收藏";
}
$("save-label").onclick=()=>run(async()=>{await updateBox({label:$("mailbox-label").value.trim()});status("备注已保存");});
$("favorite-box").onclick=()=>run(async()=>{await updateBox({favorite:!inbox.favorite});restoreProfile();status("收藏状态已保存");});
$("history-all").onclick=()=>{onlyFavorites=false;$("history-all").classList.add("chosen");$("history-favorites").classList.remove("chosen");renderHistory();};
$("history-favorites").onclick=()=>{onlyFavorites=true;$("history-favorites").classList.add("chosen");$("history-all").classList.remove("chosen");renderHistory();};
for(const [id,field,fn] of [["new-name","generated_name",randomName],["new-password","generated_password",randomPassword]])$(id).onclick=()=>run(async()=>{if(!inbox)throw new Error("请先创建邮箱");fn();try{await updateBox({[field]:$(field==="generated_name"?"random-name":"random-password").value});$("random-status").textContent="资料已更新并保存到当前邮箱";}catch(e){restoreProfile();throw e;}});
$("mail-search").oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>run(messages),350);};$("unread-only").onchange=()=>run(messages);
async function setRead(id,value){await request("/rest/v1/temp_mail_messages?id=eq."+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({is_read:value})});if(currentMail?.id===id)currentMail.is_read=value;}
$("mark-unread").onclick=()=>run(async()=>{if(!currentMail)return;await setRead(currentMail.id,false);$("detail").hidden=true;await messages();status("已标记未读");});
function renderCodes(mail){const target=$("verification-codes");target.replaceChildren();const parsed=new DOMParser().parseFromString(mail.body_html||"","text/html");for(const el of parsed.querySelectorAll("script,style,noscript,template"))el.remove();for(const el of parsed.body.querySelectorAll("p,div,td,h1,h2,h3,br")){el.prepend("\n");el.append("\n");}const text=[mail.body_text||"",parsed.body.textContent||""].join("\n");const codes=extractVerificationCodes(mail.subject,text);for(const code of codes){const button=document.createElement("button");button.className="code-chip";button.textContent="复制验证码 "+code;button.title="邮件中明确标注的验证码";button.onclick=()=>navigator.clipboard.writeText(code).then(()=>status("验证码已复制")).catch(()=>status("请手动复制验证码"));target.append(button);}}
$("export-mail").onclick=()=>{if(!currentMail)return;const text=["主题："+currentMail.subject,"发件人："+currentMail.sender,"邮箱："+inbox.address,"时间："+currentMail.received_at,"",currentMail.body_text||$("body").textContent].join("\n");const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="mail-"+currentMail.id+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function applyTheme(dark){document.documentElement.dataset.theme=dark?"dark":"light";$("theme-toggle").textContent=dark?"☀ 浅色":"☾ 深色";}
applyTheme(localStorage.getItem("posta-theme")==="dark");$("theme-toggle").onclick=()=>{const dark=document.documentElement.dataset.theme!=="dark";localStorage.setItem("posta-theme",dark?"dark":"light");applyTheme(dark);};
let deletionId=null;$("delete-box").onclick=()=>{if(!inbox)return;deletionId=inbox.id;$("delete-address").textContent=inbox.address;$("delete-status").textContent="";$("delete-dialog").showModal();};$("cancel-delete").onclick=()=>$("delete-dialog").close();
$("confirm-delete").onclick=async()=>{if(loading||!deletionId)return;$("confirm-delete").disabled=true;await run(async()=>{try{const rows=await request("/rest/v1/temp_mail_inboxes?id=eq."+encodeURIComponent(deletionId),{method:"DELETE",headers:{Prefer:"return=representation"}});if(!rows?.length)throw new Error("邮箱不存在或不可删除");localStorage.removeItem("temp-mail-selected-"+session.user.id);inbox=null;currentMail=null;$("detail").hidden=true;$("list").replaceChildren();await refreshHistory();inbox=boxes[0]||null;if(inbox){$("history").value=inbox.id;showInbox();await messages();}else{showInbox();$("list").textContent="邮箱已删除，可以新建邮箱。";}$("delete-dialog").close();status("邮箱、邮件和对应资料已删除");}catch(e){$("delete-status").textContent=e.message;throw e;}});$("confirm-delete").disabled=false;};

function chosenDomain(){const d=($("custom-domain").value.trim()||$("domain").value).toLowerCase();if(![...$("domain").options].some(o=>o.value===d&&!o.disabled))throw new Error("这个后缀尚未接入或待配置，请在域名管理查看状态");return d;}
$("random-prefix").onclick=()=>{$("custom-prefix").value="";status("已切换为随机 5–10 位前缀，点击新建邮箱生成");};
const priorDomainChange=$("domain").onchange;$("domain").onchange=()=>{$("custom-domain").value="";priorDomainChange();};
const priorDomains=loadDomains;loadDomains=async()=>{await priorDomains();$("available-domains").replaceChildren();for(const o of $("domain").options){if(!o.disabled){const option=document.createElement("option");option.value=o.value;$("available-domains").append(option);}}};

authTab("login");accountUI();

try{await loadDomains();await run(loadInbox);}catch(e){enabled(false);status("邮箱后缀加载失败："+e.message);}
setInterval(()=>{if(!document.hidden&&mailOffset<=100)run(messages);},10000);

