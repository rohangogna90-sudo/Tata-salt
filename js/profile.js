/* Kurosaw - profile.js
   Profile page - its own code only. */
var CHEV='<svg class="chv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
function prow(a,label,val,kind,on){return '<div class="pr-row" data-a="'+a+'"><span>'+label+'</span>'+(val?'<em>'+esc(val)+'</em>':'')+(kind=='chev'?CHEV:kind=='tg'?'<span class="tg2'+(on?' on':'')+'"></span>':'')+'</div>'}
function maskPhone(){var p=(S.phone||'').replace(/\s/g,'');return p?p.slice(0,3)+' ****** '+p.slice(-4):'Add'}
function fmtWT(s){s=Math.max(0,Math.round(s||0));var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+'h'+(m?' '+m+'m':''):(m||s>0?Math.max(m,1)+'m':'0m')}
function watchSecs(){if(S.wt)return S.wt;var t=0;Object.keys(S.cw||{}).forEach(function(k){t+=(S.cw[k].p||0)});return t}
/* Community links - put YOUR Telegram / Discord invite addresses here */
var TG_URL=LINKS.tg,YT_URL=LINKS.yt,IG_URL=LINKS.ig;
var PF_TGI='<svg viewBox="0 0 24 24"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>',
PF_YTI='<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
PF_IGI='<svg viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>',
PF_GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
PF_HIS='<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
PF_CLOUD='<svg viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.75 4.75 0 0 1-.5 9.5z"/></svg>',
PF_USER='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
PF_OUT='<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
PF_TG='<svg viewBox="0 0 24 24"><path d="M21.5 4.3 2.9 11.5c-.9.4-.9 1.2-.2 1.4l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.9 5.7c.3-1.3-.5-1.8-1.4-1.4zM8.6 13.7l9.6-6c.5-.3.9-.1.5.2l-7.9 7.1-.3 3.3z"/></svg>',
PF_DC='<svg viewBox="0 0 24 24"><path d="M19.3 5.4A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.4C2 9.3 1.3 13.1 1.6 16.8a16.7 16.7 0 0 0 5 2.5l1.1-1.7c-.6-.2-1.2-.5-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.7 16.7 0 0 0 5-2.500c.4-4.300-.7-8.100-3.100-11.400zM8.700 14.600c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.600 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>';
function pfTitle(t,href){return '<div class="pf-sh"><h2>'+t+'</h2><span class="pf-all" data-a="'+href+'">See all'+CHEV.replace('class="chv"','class="pf-chv"')+'</span></div>'}
function pfContinue(){
var items=Object.keys(S.cw||{}).map(function(k){var a=by(+k);return a?{a:a,c:S.cw[k]}:null}).filter(Boolean).sort(function(x,y){return (y.c.t||0)-(x.c.t||0)}).slice(0,12);
var cards=items.map(function(o){var a=o.a,n=cwNext(o.c,a);if(!n)return '';var se=a.seasons[n.s],ep=se&&se.eps[n.e];if(!ep)return '';
var pc=Math.max(3,Math.min(100,Math.round(n.p/EPL*100))),img=a.s||a.p,bg=img?' style="background-image:url('+esc(img)+')"':'';
return '<div class="pf-cw" data-a="watch" data-i="'+a.id+'" data-s="'+n.s+'" data-e="'+n.e+'"><div class="pf-cwi"'+bg+'><span class="pf-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="pf-bar"><i style="width:'+pc+'%"></i></span></div><b>'+esc(a.t)+'</b><small>S'+se.n+' · E'+ep.n+'</small></div>'}).join('');
return pfTitle('Continue watching','pf_hist')+(cards?'<div class="pf-row">'+cards+'</div>':'<div class="pf-empty">Nothing here yet. Start an anime and it will show up here.</div>');
}
function pfMyList(){
var ids=Object.keys(S.list||{}).map(Number).filter(function(i){return by(i)}).slice(0,12);
var cards=ids.map(function(i){var a=by(i);return '<div class="pf-pst" data-a="info" data-i="'+a.id+'" role="button" aria-label="'+esc(a.t)+'"><div class="pf-pi c'+a.c+'"'+(a.p?' style="background-image:url('+esc(a.p)+')"':'')+'></div></div>'}).join('');
return pfTitle('My List','pf_list')+(cards?'<div class="pf-row pf-rowp">'+cards+'</div>':'<div class="pf-empty">Your list is empty. Add anime from any title page.</div>');
}
function renderProfile(){
if(!S.user){renderAuth();if($('swp'))renderSwp();return}
var p=P(),un=(S.user&&S.user.n&&!S.user.admin)?S.user.n:(p.un||'');
var titles=Object.keys(S.cw||{}).filter(function(k){return by(+k)}).length,inList=Object.keys(S.list||{}).filter(function(k){return by(+k)}).length;
$('p4').innerHTML='<div class="pf"><div class="pfi">'
+'<div class="pf-card"><div class="pf-who"><div class="pf-av'+(profAv(p)?'':' ini')+'" data-a="avedit" style="'+(profAv(p)?avStyle(profAv(p)):'')+'">'+(profAv(p)?'':esc((p.n||'?').charAt(0).toUpperCase()))+'</div><div class="pf-nm"><b>'+esc(p.n)+'</b>'+(un?'<small>@'+esc(un)+'</small>':'')+'</div></div>'
+'<div class="pf-stats"><div class="pf-st"><b>'+titles+'</b><span>Titles watched</span></div><div class="pf-st"><b>'+fmtWT(watchSecs())+'</b><span>Watch time</span></div><div class="pf-st"><b>'+inList+'</b><span>In My List</span></div></div></div>'
+pfContinue()+pfMyList()
+'<h2 class="pf-h2">Settings</h2><div class="pf-box">'

+'<div class="pf-r pf-go" data-a="pf_hist"><span class="pf-ri">'+PF_HIS+'</span><div class="pf-rt"><b>Watch history</b></div>'+CHEV.replace('class="chv"','class="pf-chv"')+'</div>'
+'<div class="pf-r pf-go" data-a="pf_acct"><span class="pf-ri">'+PF_USER+'</span><div class="pf-rt"><b>Account &amp; profile</b></div>'+CHEV.replace('class="chv"','class="pf-chv"')+'</div>'
+'</div>'
+'<h2 class="pf-h2">Community</h2>'
+'<a class="pf-link" href="'+TG_URL+'" target="_blank" rel="noopener"><span class="pf-lk pf-tgi">'+PF_TGI+'</span><b>Join Telegram</b></a>'
+'<a class="pf-link" href="'+YT_URL+'" target="_blank" rel="noopener"><span class="pf-lk pf-yti">'+PF_YTI+'</span><b>Join YouTube</b></a>'
+'<a class="pf-link" href="'+IG_URL+'" target="_blank" rel="noopener"><span class="pf-lk pf-igi">'+PF_IGI+'</span><b>Follow Instagram</b></a>'
+'<div class="pf-out" data-a="auth">'+PF_OUT+'<b>'+(S.user?'Sign out':'Log in')+'</b></div></div></div>';
renderAcct();if($('swp'))renderSwp();
}
/* the old profile rows now live on their own "Account" screen (gear icon / Account & profile) */
function renderAcct(){
var el=$('acct');if(!el)return;var p=P();
el.innerHTML='<div class="bk" data-a="back">‹</div><div class="pgb">'
+prow('switch','Switch Profile','','chev')+prow('pin','Profile Pin','','tg',!!p.pin)
+'<div class="pr-sec">'+esc(p.n)+'</div>'
+prow('cr','Content Restrictions',S.cr||'All','chev')+prow('al','Audio Language',S.al||'Hindi','chev')+prow('cc','Closed Captions','','tg',S.cc!==false)
+'<div class="pr-sec">Membership</div>'
+prow('sub','Subscription','Free','chev')+prow('dev','Devices','','chev')+prow('ph','Phone',maskPhone(),'chev')+prow('pw','Change Password','','chev')
+'<div class="pr-sec">Privacy</div>'
+prow('frz','Freeze Account',S.frozen?'Frozen':'','chev')+prow('delacc','Delete My Account','','chev')
+(S.user&&S.user.admin?'<div class="pr-sec">Admin</div>'+prow('admin','Admin Mode','','chev'):'')
+'<div class="pr-sec">About</div>'+prow('terms','Terms & Policy','','chev')+'</div>';
}
var PK={};
function acctOf(){var u=S.user&&S.user.n.toLowerCase();return (S.accts||[]).filter(function(x){return x.u.toLowerCase()==u})[0]}
function sha(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
function profAct(a,t){
if(a=='pf_acct'){renderAcct();openScreen('acct');return}
if(a=='pf_hist'){try{sessionStorage.setItem('kurosaw_lt','hist')}catch(e){}location.href='mylist.html';return}
if(a=='pf_list'){try{sessionStorage.setItem('kurosaw_lt','watch')}catch(e){}location.href='mylist.html';return}
if(a=='cr')pick('Content Restrictions',['All','13+','16+','18+'],S.cr||'All',function(v){S.cr=v;save();renderProfile()});
else if(a=='al')pick('Audio Language',['Hindi','English','Japanese'],S.al||'Hindi',function(v){S.al=v;save();renderProfile()});
else if(a=='cc'){S.cc=(S.cc===false);save();renderProfile()}
else if(a=='pk'){closeM();PK.cb(t.dataset.v)}
else if(a=='sub')openPage('Subscription','<div class="pcard"><small>Current plan</small><b>Free</b><p>Watch the full catalog at no cost.</p></div><div class="pcard dim"><small>Premium</small><b>Coming soon</b><p>Paid plans are not available yet.</p></div>');
else if(a=='dev'){var ua=navigator.userAgent,d=/iPhone|iPad/.test(ua)?'iPhone / iPad':/Android/.test(ua)?'Android phone':/Windows/.test(ua)?'Windows PC':/Mac/.test(ua)?'Mac':'This device';
var br=/Edg\//.test(ua)?'Edge':/OPR\//.test(ua)?'Opera':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'Browser';
openPage('Devices','<div class="pcard"><small>This device · Active now</small><b>'+d+'</b><p>'+br+'</p></div><p class="phint">Your account is stored on this device, so only this device is listed.</p>')}
else if(a=='ph')openPage('Phone','<label>Current phone</label><div class="pcard"><b>'+esc(S.phone?maskPhone():'Not added')+'</b></div><label>New phone number</label><input class="in" id="m1" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 9876543210"><div class="pbtn" data-a="pph">Save phone</div>');
else if(a=='pph'){var v=$('m1').value.replace(/\s/g,'');if(!/^\+?\d{8,15}$/.test(v))return toast('Enter a valid phone number');UserData.call('phone',{phone:v}).then(function(){S.phone=v;save();renderProfile();back();toast('Phone updated')}).catch(function(x){toast(x.message)})}
else if(a=='pw'){
if(S.user&&S.user.admin)openPage('Change Password','<p class="phint">The admin password is managed by the site owner and cannot be changed here.</p>');
else openPage('Change Password','<label>Current password</label><input class="in" id="m1" type="password" autocomplete="current-password" placeholder="Enter your current password"><label>New password</label><input class="in" id="m2" type="password" autocomplete="new-password" placeholder="6+ characters"><label>Confirm new password</label><input class="in" id="m3" type="password" autocomplete="new-password" placeholder="Re-enter the new password"><div class="pbtn" data-a="ppw">Change password</div>')}
else if(a=='ppw'){var cur=$('m1').value,n1=$('m2').value,n2=$('m3').value;
if(!cur)return toast('Enter your current password');
if(n1.length<6)return toast('New password needs 6+ characters');
if(n1!=n2)return toast('Passwords do not match');
if(n1==cur)return toast('New password must be different');
UserData.call('change_password',{current:cur,password:n1}).then(function(){back();toast('Password changed')}).catch(function(x){toast(x.message)})}
else if(a=='terms')openPage('Terms & Policy',termsBody());
else if(a=='frz')sheet(S.frozen?'Unfreeze Account':'Freeze Account','<div class="hint">'+(S.frozen?'Your account will be active again.':'Your account is paused: you are logged out here. Log in again any time to continue.')+'</div>',function(){
if(S.frozen){S.frozen=false;save();refreshAuth();toast('Account unfrozen')}else{UserData.flush().then(function(){return UserData.call('logout')}).catch(function(){}).then(function(){clearUserState();refreshAuth();toast('Account frozen. Log in to use it again')})}
},S.frozen?'Unfreeze':'Freeze');
else if(a=='delacc')sheet('Delete My Account','<div class="hint">This permanently deletes your account and all its data from the server. Type DELETE and enter your password to confirm.</div><input class="in" id="m1" placeholder="DELETE"><input class="in" id="m2" type="password" autocomplete="current-password" placeholder="Your password" style="margin-top:10px">',function(){
if($('m1').value.trim()!='DELETE'){toast('Type DELETE to confirm');return false}
var pw=$('m2').value;if(!pw){toast('Enter your password');return false}
UserData.call('delete',{password:pw}).then(function(){clearUserState();location.reload()}).catch(function(x){toast(x.message)});return false;
},'Delete');
}
function renderSwp(){
var av=['linear-gradient(160deg,#f0b46a,#4a3320)','linear-gradient(160deg,#7c4dff,#2a1a5e)','linear-gradient(160deg,#3fb6e4,#10303d)','linear-gradient(160deg,#e43f9a,#3a1028)'];
$('swp').innerHTML='<div class="sw-h"></div><div class="bk" data-a="back">‹</div><div class="sw-top">Switch Profile</div><div class="sw-b">'
+S.profiles.map(function(p,k){return '<div class="sw-i" data-a="spx" data-i="'+k+'"><div class="sw-av'+(k==S.cur?' cur':'')+'" style="'+avStyle(profAv(p))+'">'+avText(profAv(p),p.n)+'</div><b>'+esc(p.n)+'</b>'+(p.pin?'<small>PIN protected</small>':'')+'</div>'}).join('')
+'<div class="sw-i" data-a="newp"><div class="sw-av sw-add">+</div><b>Add Profile</b></div></div>'
+'<div class="sw-f"><div class="sw-btn" data-a="mprof">Manage profiles</div><div class="sw-lo" data-a="auth">'+(S.user?'Log Out':'Log In')+'</div></div>';
}
function swAct(a,i){
if(a=='spx'){
var pr=S.profiles[i];
if(i==S.cur){back();return}
var done=function(){S.cur=i;save();renderProfile();back();toast('Switched to '+pr.n)};
if(pr.pin)sheet('Enter PIN',pinBox(),function(){if($('m1').value!=pr.pin){toast('Wrong PIN');return false}done()},'Unlock');
else done();
}
else if(a=='mprof')sheet('Manage profiles',S.profiles.map(function(p,k){return '<div class="opt" style="display:flex;align-items:center;gap:8px"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">'+esc(p.n)+'</span><span class="b g" data-a="mpr" data-i="'+k+'">Rename</span><span class="b g" data-a="mpd" data-i="'+k+'">Delete</span></div>'}).join(''));
else if(a=='mpr'){
closeM();
sheet('Rename profile','<input class="in" id="m1" value="'+esc(S.profiles[i].n)+'">',function(){var v=$('m1').value.trim();if(!v)return false;S.profiles[i].n=v;save();renderProfile();toast('Profile renamed')},'Save');
}
else if(a=='mpd'){
if(S.profiles.length<2){toast('You need at least one profile');return}
closeM();
sheet('Delete profile?','<div class="hint">'+esc(S.profiles[i].n)+' will be removed.</div>',function(){
S.profiles.splice(i,1);if(i<S.cur)S.cur--;else if(i==S.cur)S.cur=0;
save();renderProfile();toast('Profile deleted');
},'Delete');
}
}



/* ---------- Edit Profile + Edit Avatar (Crunchyroll-style sheets) ----------
   Avatars: photos from images/avatars/ (listed in AVSETS at the top of core.js).
   An avatar value is 'i:<folder/file.webp>'. */
var ED={n:'',un:'',av:'',sel:''};
var ICO_BACK='<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',ICO_PEN='<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',ICO_CK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var UA=['Silent','Crimson','Lucky','Mystic','Neon','Shadow','Swift','Cosmic','Iron','Azure','Wild','Lunar'],UNN=['Fox','Samurai','Ronin','Kitsune','Ninja','Dragon','Wolf','Hawk','Panda','Tiger','Otaku','Sensei'];
function epEnsure(){
var app=$('app');
['epf'].forEach(function(id){if(!$(id)){var d=document.createElement('div');d.className='screen epsheet';d.id=id;app.insertBefore(d,$('modal'))}});
}
function epAvLocked(){return !!P().un}
function epDirty(){
var n=ED.n.trim(),ok=!!n&&n.length<=24;
var chg=(n&&n!=P().n)||ED.av!=profAv(P())||(!epAvLocked()&&ED.un);
var unOk=epAvLocked()||!ED.un||/^[A-Za-z0-9_]{3,20}$/.test(ED.un);
return ok&&unOk&&!!chg;
}
function epSync(){
var b=$('epsave');if(b)b.classList.toggle('dis',!epDirty());
var h=$('epuh');if(h){var bad=!epAvLocked()&&ED.un&&!/^[A-Za-z0-9_]{3,20}$/.test(ED.un);h.classList.toggle('bad',!!bad);h.textContent=epAvLocked()?"Your username is set and can't be changed.":bad?'Use 3-20 letters, numbers or underscores.':"This will be used to leave ratings. It can't be changed later!"}
}
function epHero(id,av,name,pen){
return '<div class="ep-hero">'+'<div class="av ep-av nop" id="'+id+'" style="'+avStyle(av)+'">'+avText(av,name)+'</div><b id="'+id+'n">'+esc(name)+'</b></div>';
}
function openEditProfile(){
if(!S.user)return;
epEnsure();var p=P();
ED={n:p.n,un:p.un||'',av:profAv(p),sel:''};
$('epf').innerHTML='<div class="ep-h"></div><div class="ep-top"><span class="ep-bk" data-a="back">'+ICO_BACK+'</span><b>Edit Profile</b><span class="ep-sp"></span></div>'
+'<div class="ep-body">'+epHero('epav',ED.av,ED.n,true)
+'<div class="ep-form"><div class="ep-f"><input id="epn" maxlength="24" placeholder=" " autocomplete="off" value="'+esc(ED.n)+'"><span class="ep-l">Profile Name</span></div>'
+'<p class="ep-hint">This is seen within your household, and can be changed anytime.</p>'
+'<div class="ep-f ep-u"><input id="epu" maxlength="20" placeholder=" " autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(ED.un)+'"'+(epAvLocked()?' readonly':'')+'><span class="ep-l">Username</span>'+(epAvLocked()?'':'<span class="ep-rand" data-a="ep_rand">RANDOMIZE</span>')+'</div>'
+'<p class="ep-hint" id="epuh"></p></div></div>'
+'<div class="ep-foot"><div class="ep-save dis" id="epsave" data-a="ep_save">Save</div></div><div class="ep-ld" id="epld"><i></i></div>';
epSync();openScreen('epf');
}
function epRefreshHero(){
var h=$('epav');if(h){h.setAttribute('style',avStyle(ED.av));h.textContent=avText(ED.av,ED.n)}
var nn=$('epavn');if(nn)nn.textContent=ED.n;
}
function epAct(a,t){
if(a=='ep_rand'){ED.un=UA[Math.floor(Math.random()*UA.length)]+UNN[Math.floor(Math.random()*UNN.length)]+(10+Math.floor(Math.random()*90));var u=$('epu');if(u)u.value=ED.un;epSync()}
else if(a=='ep_save'){
if(!epDirty())return;
var ld=$('epld');if(ld)ld.classList.add('on');
setTimeout(function(){
var p=P();p.n=ED.n.trim();p.av=ED.av;if(!p.un&&ED.un)p.un=ED.un;
save();renderProfile();renderSwp();authLbl();
if(ld)ld.classList.remove('on');back();toast('Profile updated');
},750);
}
}
document.addEventListener('input',function(e){
var t=e.target;
if(t.id=='epn'){ED.n=t.value;var nn=$('epavn');if(nn)nn.textContent=ED.n||P().n;var h=$('epav');if(h)h.textContent=avText(ED.av,ED.n||P().n);epSync()}
else if(t.id=='epu'&&!epAvLocked()){ED.un=t.value.trim();epSync()}
});
function pageInit(){renderSwp();renderProfile()}
