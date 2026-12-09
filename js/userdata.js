/* Kurosaw - USER DATA (server version)
   Accounts, passwords (hashed on the server), profiles, watchlist, lists, history and settings are saved as small files in api/data
   on your hosting. This file only talks to api/user.php - no user data is kept as a file and no password is ever stored in the browser. */
(function(){
var SKIP={accts:1,user:1,f:1,q:1,g:1};
var T=null,dirty=false;

function call(action,body,opt){
 opt=opt||{};
 if(window.PREVIEW_API)return window.PREVIEW_API(action,body);
 var str=body===undefined?undefined:JSON.stringify(body);
 return fetch('api/user.php?action='+encodeURIComponent(action),{
  method:str===undefined?'GET':'POST',credentials:'same-origin',
  keepalive:!!(opt.keepalive&&str&&str.length<60000),
  headers:{'Content-Type':'application/json','X-Requested-With':'kurosaw'},body:str
 }).then(function(r){return r.text().then(function(t){
  var j=null;try{j=JSON.parse(t)}catch(e){}
  if(!j||j.error||!r.ok)throw new Error((j&&j.error)||'Server not reachable (HTTP '+r.status+')');
  return j})});
}
/* what gets stored for the signed-in user (admin-posted news only for the admin) */
function blob(S){
 var o={};for(var k in S){if(SKIP[k])continue;if(k=='news'&&!(S.user&&S.user.admin))continue;o[k]=S[k]}
 return o;
}
function push(opt){
 dirty=false;
 if(!window.S||!S.user)return Promise.resolve();
 return call('save',{data:blob(S)},opt).catch(function(){dirty=true});
}
/* called by save(): sends the data to the server a moment after the last change */
function sync(S){
 if(!S.user)return;
 dirty=true;clearTimeout(T);T=setTimeout(function(){push()},1500);
}
function flush(){clearTimeout(T);return push()}
/* page start: is the visitor logged in on the server? load their data */
function init(){
 return call('me').then(function(r){
  if(r.user){
   var same=S.user&&S.user.n==r.user.u,local=same?(S._lt||0):0,srv=(r.data&&r.data._lt)||0;
   if(!same||srv>=local)applyServerData(r.user,r.data);
   S.user={n:r.user.u,admin:!!r.user.admin};
   try{localStorage.setItem('kurosaw_v3',JSON.stringify(S))}catch(e){}
   if(local>srv)push();
  }else if(S.user){clearUserState()}
 }).catch(function(){});
}
window.addEventListener('pagehide',function(){if(dirty&&window.S&&S.user){clearTimeout(T);push({keepalive:true})}});
window.UserData={call:call,sync:sync,flush:flush,init:init};
})();
