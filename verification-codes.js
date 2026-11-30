// Conservative extraction: a number alone is not evidence of a verification code.
export function extractVerificationCodes(subject, body) {
 const cue=/(?:verification|security|authentication|login|sign[ -]?in|one[ -]?time|confirmation)\s+(?:code|password)|验证码|驗證碼|校验码|校驗碼|动态口令|動態口令|登录代码|登入代碼/gi;
 const clean=value=>String(value||"").replace(/https?:\/\/[^\s<>]+|www\.[^\s<>]+/gi," ").replace(/[\u200b-\u200f\ufeff]/g,"");
 const title=clean(subject),text=clean(body),codes=new Set();
 const number=/(?<![A-Za-z0-9])\d{4,8}(?![A-Za-z0-9])/g;
 for(const source of [title,text]){
  for(const match of source.matchAll(cue)){
   const after=source.slice(match.index+match[0].length,match.index+match[0].length+56);
   const before=source.slice(Math.max(0,match.index-56),match.index);
   // Require direct wording, e.g. "code is: 123456" or "123456 is your security code".
   const next=after.match(/^[\s:：=\-–—]*(?:(?:is|为|是)\s*[:：]?\s*)?(\d{4,8})(?![A-Za-z0-9])/i);
   const prior=before.match(/(?<![A-Za-z0-9])(\d{4,8})\s+(?:is\s+(?:your\s+)?|为|是)\s*$/i);
   if(next)codes.add(next[1]);if(prior)codes.add(prior[1]);
  }
 }
 cue.lastIndex=0;
 if(cue.test(title)){
  // Auth templates commonly put the code on its own line or in a separate HTML block.
  for(const match of text.matchAll(/^\s*(\d{4,8})\s*$/gm))codes.add(match[1]);
 }
 return [...codes].slice(0,3);
}
