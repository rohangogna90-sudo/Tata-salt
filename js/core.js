/* Kurosaw - core.js
   Shared by every page: state, anime data loading, cards, menu, login, info + watch screens, admin, tab navigation. */
/* Kurosaw - main script. Data comes from anime.json (see README.txt). */
var $=function(i){return document.getElementById(i)};
var STAR='<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>';
var A=[],BYID={},ORIG={},SN=24,W={i:0,e:0,rg:0,s:0};

var S={list:{},news:[],
profiles:[{n:'Guest',pin:''}],cur:0,user:null};
try{var sv=JSON.parse(localStorage.getItem('kurosaw_v3'));if(sv)for(var k in sv)S[k]=sv[k]}catch(e){}
S.news=(S.news||[]).filter(function(n){return ['Chainsaw Man movie gets a new trailer','Winter 2027 anime lineup announced','Hunter x Hunter returns with new season'].indexOf(n.t)<0});
S.f=(function(){try{var x=sessionStorage.getItem('kurosaw_f');sessionStorage.removeItem('kurosaw_f');return x||'All'}catch(e){return 'All'}})();S.q='';S.g='';
function save(){S._lt=Date.now();try{localStorage.setItem('kurosaw_v3',JSON.stringify(S))}catch(e){}try{UserData.sync(S)}catch(e){}}
function ps(a){return a.p?' style="background-image:url('+esc(a.p)+');background-size:cover;background-position:center"':''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function P(){return S.profiles[S.cur]||S.profiles[0]}
function card(a){return '<div class="pcw" data-a="info" data-i="'+a.id+'"><div class="p c'+a.c+'"'+(a.p?' style="background-image:url('+esc(a.p)+');background-size:cover"':'')+'></div><div class="pt2">'+esc(a.t)+'</div><div class="pl2"><span>'+lang(a)+'</span></div></div>'}
function row(t,ids){return '<section><div class="sh">'+t+'</div><div class="row">'+ids.map(function(i){return card(by(i))}).join('')+'</div></section>'}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},1800)}

/* ---------- Community links + social icons (footer, lounge, profile) ---------- */
var LINKS={tg:'https://t.me/kurosaw_in_net',yt:'https://youtube.com/@kurosaw-in-net?si=ARJNjbSLpJdEqh93',ig:'https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=uwhfrvm'};
var SOCP={tg:'M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z',yt:'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',ig:'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z'};
function socIcons(){return ['tg','yt','ig'].map(function(k){return '<a class="lg-so" href="'+LINKS[k]+'" target="_blank" rel="noopener" aria-label="'+k+'"><svg viewBox="0 0 24 24"><path d="'+SOCP[k]+'"/></svg></a>'}).join('')}
function siteFoot(){return '<div class="lg"><div class="lg-foot hm-foot"><div class="lg-fl"><img src="images/logo.png" alt="Kurosaw"><span class="lg-fd"></span>'+socIcons()+'</div><p>Anime \u2014 discover what to watch without the clutter.</p></div></div>'}
/* ---------- Profile avatars (gradient letter avatars + crops of catalog art) ---------- */
var AVSETS=[];
var AVALL=[];AVSETS.forEach(function(s){s[1].forEach(function(f){AVALL.push(f)})});
/* An avatar value is 'i:<folder/file.webp>' (a photo in images/avatars/). Older saved values (gradients / art crops) are mapped to a photo. */
function avNorm(av){return ''}
function avStyle(av){return 'background:#2b2b31'}
function avText(av,name){return String(name||'?').trim().charAt(0).toUpperCase()}
function profAv(p){return ''}
function syncTabAv(){var b=document.querySelector('.tb[data-i="4"]');if(!b)return;var ex=b.querySelector('.tbav'),sv=b.querySelector('svg');if(ex)ex.remove();if(sv)sv.style.display=''}
function authLbl(){var lb=$('authb');
if(lb)lb.style.display=S.user?'none':'';
var na=document.querySelector('.tbxa');if(na)na.style.display=S.user?'none':'';
syncTabAv()}
function syncAdd(){document.querySelectorAll('[data-a=add]').forEach(function(b){b.textContent=b.classList.contains('hfav')?(S.list[b.dataset.i]?'\u2605 Favorited':'Favorite'):(S.list[b.dataset.i]?'✓ In My List':'+ My List')})}

function card2(a){return '<div class="pcw" data-a="info" data-i="'+a.id+'"><div class="pc c'+a.c+'"'+(a.p?' style="background-image:url('+esc(a.p)+')"':'')+'></div><div class="pt2">'+esc(a.t)+'</div><div class="pl2"><span>'+lang(a)+'</span></div></div>'}
function settings(){
sheet('Settings','<div class="opt" data-a="setauto" style="display:flex;justify-content:space-between;align-items:center">Autoplay next episode <span class="tg'+(S.auto===false?'':' on')+'"></span></div><div class="opt" data-a="clearlist">Clear My List</div><div class="opt" data-a="resetall">Reset all app data</div>');
}
var ADT='edit';
function openAdmin(){if(!(S.user&&S.user.admin))return toast('Admins only');renderAdmin();openScreen('adm')}
var ASQ='';
function selA(id,extra){
var q=id=='aid'?ASQ.trim().toLowerCase():'';
var L=A.slice().sort(function(x,y){return x.t.localeCompare(y.t)}).filter(function(x){return !q||x.t.toLowerCase().indexOf(q)>=0||(x.alt||'').indexOf(q)>=0});
return '<select class="in" id="'+id+'"'+(extra||'')+'>'+(L.length?L.map(function(x){return '<option value="'+x.id+'">'+esc(x.t)+(x.custom?' (added)':'')+'</option>'}).join(''):'<option value="">No anime found</option>')+'</select>';
}
function asCount(){var s=$('aid');return ASQ.trim()&&s?(s.value===''?'No anime found':s.options.length+' found'):''}
function renderAdmin(){
var tabs=[['edit','Edit'],['ep','Episode'],['season','Season'],['new','New anime'],['slider','Slider'],['manage','Manage']];
var tb='<div class="atabs">'+tabs.map(function(t){return '<span class="'+(ADT==t[0]?'on':'')+'" data-a="admtab" data-t="'+t[0]+'">'+t[1]+'</span>'}).join('')+'</div>';
var body='';
if(ADT=='edit')body='<label>Anime</label>'+selA('aid')+'<label>Poster URL</label><input class="in" id="apu" placeholder="https://.../poster.jpg"><label>Slider URL (wide image)</label><input class="in" id="asu" placeholder="https://.../wide-image.jpg"><label>Trailer URL</label><input class="in" id="atu" placeholder="https://youtube.com/watch?v=..."><div class="pbn" data-a="asave">Save</div><div class="pbc" data-a="areset">Reset this anime</div>';
else if(ADT=='ep')body='<label>Anime</label>'+selA('aid')+'<label>Season number</label><input class="in" id="aes" type="number" inputmode="numeric" value="1" min="1"><label>Episode number</label><input class="in" id="aen" type="number" inputmode="numeric" placeholder="e.g. 13" min="1"><label>Episode / player URL</label><input class="in" id="aeu" placeholder="https://.../embed/..."><div class="hint">If the season number does not exist yet, it is created.</div><div class="pbn" data-a="aep">Add episode</div>';
else if(ADT=='season')body='<label>Anime</label>'+selA('aid')+'<label>New season number</label><input class="in" id="ans" type="number" inputmode="numeric" placeholder="e.g. 2" min="1"><label>Episode URLs (one per line, in order)</label><textarea class="in" id="ansu" rows="7" placeholder="https://.../ep1&#10;https://.../ep2"></textarea><div class="pbn" data-a="asn">Add season</div>';
else if(ADT=='new')body='<label>Title</label><input class="in" id="nt1" placeholder="Anime title"><label>Year</label><input class="in" id="nt2" type="number" inputmode="numeric" placeholder="2026"><label>Genres (comma separated)</label><input class="in" id="nt3" placeholder="Action, Fantasy"><label>Rating (0-10)</label><input class="in" id="nt4" type="number" step="0.1" placeholder="8.0"><label>Description</label><textarea class="in" id="nt5" rows="4"></textarea><label>Poster URL</label><input class="in" id="nt6"><label>Slider URL (wide image)</label><input class="in" id="nt7"><label>Trailer URL</label><input class="in" id="nt8"><label>Studio</label><input class="in" id="nt9"><label>Status</label><select class="in" id="nt10"><option>Ongoing</option><option>Completed</option></select><label>Age group</label><input class="in" id="nt11" placeholder="13+"><label>Language</label><input class="in" id="nt12" value="Hindi Dub"><label>First episode URL (optional)</label><input class="in" id="nt13"><div class="pbn" data-a="anew">Add anime</div>';
else if(ADT=='slider'){var cur=(S.hl&&S.hl.length?S.hl:heroIds());body='<div class="hint">Home slider ('+(S.hl&&S.hl.length?'your picks':'automatic')+'). Titles need a Slider URL to appear.</div><div class="admlist">'+(cur.map(function(i){var x=by(i);return x?'<div><span>'+esc(x.t)+'</span><b data-a="ahlrm" data-i="'+i+'">✕</b></div>':''}).join('')||'<div><span>Empty</span></div>')+'</div><label>Add to slider</label>'+selA('aid')+'<div class="pbn" data-a="ahladd">Add to slider</div><div class="pbc" data-a="ahlreset">Back to automatic</div>'}
else if(ADT=='manage'){
var ca=(S.newA||[]).map(function(c){return '<div><span>'+esc(c.t)+'</span><b data-a="adelA" data-i="'+c.id+'">Delete</b></div>'}).join('');
var ce=(S.eadd||[]).map(function(x,k){var an=by(x.id);return '<div><span>'+esc(an?an.t:x.id)+' · S'+x.s+' E'+x.n+'</span><b data-a="adelE" data-i="'+k+'">Remove</b></div>'}).join('');
body='<div class="hint">Anime you added</div><div class="admlist">'+(ca||'<div><span>None yet</span></div>')+'</div><div class="hint" style="margin-top:16px">Episodes you added</div><div class="admlist">'+(ce||'<div><span>None yet</span></div>')+'</div><div class="hint" style="margin-top:16px">Everything is saved in this browser only.</div>'}
var sb=body.indexOf('id="aid"')>=0?'<div class="asr"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input class="in" id="asq" type="text" placeholder="Search anime…" value="'+esc(ASQ)+'" autocomplete="off" autocapitalize="off" spellcheck="false">'+(ASQ?'<span class="asx" data-a="asclr">✕</span>':'')+'</div><div class="asn" id="asn"></div>':'';
$('adm').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="ch">Admin Mode</div>'+sb+tb+'<div class="admb">'+body+'</div>';
if($('asn'))$('asn').textContent=asCount();
}
function admDone(msg){save();applyOv();renderRows();renderSearch();renderList();refreshHero();renderBento();renderAdmin();toast(msg)}
function urlOk(v){return /^https?:\/\//i.test(v)}
function admAct(a,t){
if(a=='admtab'){ADT=t.dataset.t;renderAdmin();$('adm').scrollTop=0;return}
if(a=='asclr'){ASQ='';renderAdmin();return}
if(a=='ahlrm'){S.hl=(S.hl||heroIds()).filter(function(i){return i!=+t.dataset.i});admDone('Removed from slider');return}
if(a=='ahlreset'){S.hl=[];admDone('Slider is automatic again');return}
if(a=='adelA'){var id=+t.dataset.i;S.newA=(S.newA||[]).filter(function(c){return c.id!=id});S.eadd=(S.eadd||[]).filter(function(x){return x.id!=id});S.hl=(S.hl||[]).filter(function(i){return i!=id});if(S.ov)delete S.ov[id];var ix=A.findIndex(function(x){return x.id==id});if(ix>=0)A.splice(ix,1);delete BYID[id];delete ORIG[id];delete S.list[id];admDone('Anime deleted');return}
if(a=='adelE'){(S.eadd||[]).splice(+t.dataset.i,1);admDone('Episode removed');return}
if(a=='anew'){
var g=function(k){return ($(k)||{}).value||''}.bind(null);
var ti=g('nt1').trim();if(!ti)return toast('Enter a title');
var P=g('nt6').trim(),Sl=g('nt7').trim(),Tr=g('nt8').trim(),Eu=g('nt13').trim();
if([P,Sl,Tr,Eu].some(function(v){return v&&!urlOk(v)}))return toast('URLs must start with http:// or https://');
var id=Math.max.apply(null,[100000].concat(A.map(function(x){return x.id}),(S.newA||[]).map(function(c){return c.id})))+1;
var c={id:id,t:ti,y:+g('nt2')||'',gs:g('nt3').split(',').map(function(x){return x.trim()}).filter(Boolean),r:Math.max(0,Math.min(10,+g('nt4')||0)),d:g('nt5').trim(),p:P,s:Sl,tr:Tr,studio:g('nt9').trim(),status:g('nt10'),age:g('nt11').trim(),lang:g('nt12').trim()||'hindi dub',type:'series',seasons:[{n:1,eps:Eu?[{n:1,u:Eu}]:[]}]};
S.newA=S.newA||[];S.newA.push(c);buildCustom();ADT='manage';admDone('Added: '+ti);return}
var x=by(+($('aid')||{}).value);
if(!x)return toast('Pick an anime');var id2=x.id;
if(a=='asave'){
var p=$('apu').value.trim(),sl=$('asu').value.trim(),tr=$('atu').value.trim();
if([p,sl,tr].some(function(v){return v&&!urlOk(v)}))return toast('URLs must start with http:// or https://');
if(!p&&!sl&&!tr)return toast('Add a poster, slider or trailer URL');
S.ov=S.ov||{};var o=S.ov[id2]||{};if(p)o.p=p;if(sl)o.s=sl;if(tr)o.tr=tr;S.ov[id2]=o;
var keep=$('aid').value;admDone('Saved: '+x.t);$('aid').value=keep;return}
if(a=='areset'){if(S.ov)delete S.ov[id2];var k2=$('aid').value;admDone('Reset: '+x.t);$('aid').value=k2;return}
if(a=='aep'){
var sn=+$('aes').value,en=+$('aen').value,u=$('aeu').value.trim();
if(!(sn>0)||!(en>0))return toast('Enter season and episode numbers');
if(!urlOk(u))return toast('URL must start with http:// or https://');
S.eadd=S.eadd||[];S.eadd=S.eadd.filter(function(z){return !(z.id==id2&&z.s==sn&&z.n==en)});S.eadd.push({id:id2,s:sn,n:en,u:u});
var k3=$('aid').value;admDone('Episode '+en+' added to '+x.t);$('aid').value=k3;return}
if(a=='asn'){
var sn2=+$('ans').value,ul=$('ansu').value.split(/\r?\n/).map(function(v){return v.trim()}).filter(Boolean);
if(!(sn2>0))return toast('Enter the season number');
if(!ul.length)return toast('Add at least one episode URL');
if(ul.some(function(v){return !urlOk(v)}))return toast('Every URL must start with http:// or https://');
S.eadd=S.eadd||[];S.eadd=S.eadd.filter(function(z){return !(z.id==id2&&z.s==sn2)});
ul.forEach(function(v,i){S.eadd.push({id:id2,s:sn2,n:i+1,u:v})});
var k4=$('aid').value;admDone('Season '+sn2+' added ('+ul.length+' episodes)');$('aid').value=k4;return}
}

function closePop(){var p=$('pop');if(p)p.innerHTML=''}
function showPop(i,btn){
var a=by(i);if(!a)return;
var ar=$('app').getBoundingClientRect(),r=btn.getBoundingClientRect();
var w=Math.round(ar.width*.54),h=4*52;
var left=Math.max(0,Math.min(r.right-ar.left-w,ar.width-w));
var top=r.bottom-ar.top+6;
if(top+h>ar.height-10)top=Math.max(8,r.top-ar.top-h-6);
$('pop').innerHTML='<div class="pov" data-a="popclose"></div><div class="popm" data-a="none" style="left:'+left+'px;top:'+top+'px;width:'+w+'px"><div data-a="pa" data-k="add" data-i="'+i+'">'+(S.list[i]?'Remove from Watchlist':'Add to Watchlist')+'</div><div data-a="pa" data-k="watch" data-i="'+i+'">Watch Now</div><div data-a="pa" data-k="share" data-i="'+i+'">Share</div><div data-a="pa" data-k="done" data-i="'+i+'">Mark as Watched</div></div>';
}
function popAct(k,i){
var a=by(i);closePop();if(!a)return;
if(k=='add'){if(S.list[i]){delete S.list[i];toast('Removed from My List')}else{S.list[i]='Plan to Watch';toast('Added to My List')}save();renderList();syncAdd()}
else if(k=='watch')openWatch(i,0);
else if(k=='cwrm'){if(S.cw)delete S.cw[i];save();renderCW();toast('Removed from Continue Watching')}
else if(k=='cwinfo')openInfo(i);
else if(k=='done'){S.list[i]='Completed';save();renderList();syncAdd();toast('Marked as watched')}
else if(k=='share'){
var txt=a.t+' on Kurosaw';
try{
if(navigator.share)navigator.share({title:a.t,text:txt,url:location.href}).catch(function(){});
else if(navigator.clipboard)navigator.clipboard.writeText(txt+' '+location.href).then(function(){toast('Link copied')},function(){toast('Could not share')});
else toast('Sharing is not available here');
}catch(e){toast('Could not share')}
}
}
/* ---------- Login / Create account (demo: accounts live in this browser) ---------- */
var AT='login';
delete S.accts;
function openAuth(tab){AT=tab||'login';if(!S.user&&$('p4'))$('p4').innerHTML='';openScreen('authp');renderAuth()}
function renderAuth(){
var inl=!S.user&&stack.indexOf('authp')<0,tg=inl?'p4':'authp';
if(inl)$('authp').innerHTML='';else if(!S.user&&$('p4'))$('p4').innerHTML='';
var su=AT=='signup';
var eye='<svg class="ac-eye" data-a="aeye" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var apple='<svg viewBox="0 0 24 24" fill="#000"><path d="M16.4 12.7c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.1-.8c-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-4zM14.1 5.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.6 2.8-1.4z"/></svg>';
var goog='<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.2z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4.1 5.6-4.1z"/></svg>';
var title=su?'Create An Account':'Log In';
var h='<div class="ac-bg"></div><div class="ac-card"><div class="ac-x" data-a="back"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></div><h2 class="ac-t">'+title+'</h2>';
if(su){
h+='<label class="ac-l">Name</label><input class="ac-in" id="au_u" placeholder="Your name" autocomplete="username" maxlength="20" autocapitalize="off">'
+'<label class="ac-l">Password</label><div class="ac-pw"><input class="ac-in" id="au_p" type="password" placeholder="Choose your password" autocomplete="new-password">'+eye+'</div>'
+'<label class="ac-l">Confirm password</label><div class="ac-pw"><input class="ac-in" id="au_p2" type="password" placeholder="Re-enter your password" autocomplete="new-password">'+eye+'</div>'
+'<div class="aerr" id="aerr"></div><div class="ac-btn" data-a="asignup">Sign Up</div>'
+'<div class="ac-f">By signing up you agree to<br><span data-a="aterms">Terms &amp; Privacy</span></div>'
+'<div class="ac-f" style="margin-top:14px">Already have an account? <span data-a="atab" data-t="login">Log In</span></div>';
}else{
h+=''+'<label class="ac-l">Name</label><input class="ac-in" id="au_u" placeholder="Your name" autocomplete="username" autocapitalize="off">'
+'<label class="ac-l">Password</label>'
+'<div class="ac-pw"><input class="ac-in" id="au_p" type="password" placeholder="Enter your password" autocomplete="current-password">'+eye+'</div>'
+'<div class="aerr" id="aerr"></div><div class="ac-btn" data-a="alogin">Log In</div>'
+'<div class="ac-f">Don\'t have an account? <span data-a="atab" data-t="signup">Sign Up</span></div>'
+'';
}
$(tg).innerHTML=h+'</div>';
}
function aerr(m){var e=$('aerr');if(e)e.textContent=m}
/* Server data -> this browser. A brand-new account starts clean: name = their Name, username = their username, NO profile picture. */
function applyServerData(u,data){
if(data&&data.profiles&&data.profiles.length){for(var k in data){if(k!='user'&&k!='accts')S[k]=data[k]}}
else{S.profiles=[{n:u.name||u.u,pin:''}];S.cur=0;S.list={};S.lists=[];S.cw={};S.recent=[];S.wt=0}
if(!S.profiles||!S.profiles.length)S.profiles=[{n:u.name||u.u,pin:''}];
if(!(S.cur>=0&&S.cur<S.profiles.length))S.cur=0;
var p=S.profiles[S.cur];if(!p.un)p.un=u.u;
if(u.phone)S.phone=u.phone;S.frozen=false;
}
/* log out on this device: remove the user's data from the browser (it stays safe on the server) */
function clearUserState(){
S.user=null;S.list={};S.lists=[];S.cw={};S.recent=[];S.wt=0;S.profiles=[{n:'Guest',pin:''}];S.cur=0;
['phone','ov','eadd','newA','hl','_lt'].forEach(function(k){delete S[k]});
try{localStorage.setItem('kurosaw_v3',JSON.stringify(S))}catch(e){}
}
function finishLogin(r){
applyServerData(r.user,r.data);
S.user={n:r.user.u,admin:!!r.user.admin};
save();back();refreshAuth();toast('Welcome, '+(P().n||r.user.u));
}
function doSignup(){
var u=$('au_u').value.trim(),p=$('au_p').value,p2=$('au_p2').value;
if(!/^[A-Za-z0-9_]{3,20}$/.test(u))return aerr('Name: 3-20 letters, numbers or underscore');
if(u.toLowerCase()=='admin')return aerr('This name is reserved');
if(p.length<6)return aerr('Password needs 6+ characters');
if(p!==p2)return aerr('Passwords do not match');
aerr('');UserData.call('register',{name:u,username:u,password:p}).then(finishLogin).catch(function(x){aerr(x.message)});
}
function doLogin(){
var id=$('au_u').value.trim(),p=$('au_p').value;
if(!id||!p)return aerr('Enter your name and password');
aerr('');UserData.call('login',{id:id,password:p}).then(finishLogin).catch(function(x){aerr(x.message)});
}
$('app').addEventListener('keydown',function(e){if(e.key=='Enter'&&/^au_/.test(e.target.id)){AT=='signup'?doSignup():doLogin()}});
/* ---------- Robust loaders for news + search API (tries your own server first, then direct) ---------- */
function tryFetch(list,i,errs,parse){
if(i>=list.length)return Promise.reject(errs);
var u=list[i],name=u.indexOf('http')==0?u.split('/')[2]:u.split('?')[0];
return fetch(u).then(function(r){
if(!r.ok)return r.text().then(function(t){var m='';try{m=JSON.parse(t).error}catch(e){}throw new Error('HTTP '+r.status+(m?' - '+m:''))});
return r.text();
}).then(function(t){return parse?parse(t):t}).catch(function(e){errs.push(name+': '+(e&&e.message||'blocked'));return tryFetch(list,i+1,errs,parse)});
}
function refreshAuth(){authLbl();renderNews();renderProfile();renderSwp();renderComm()}

var stack=[];
function openScreen(n){if(stack.indexOf(n)<0){stack.push(n);$(n).classList.add('open')}}
function back(){if(document.body.classList.contains('pfsb')){exitPfs();return}var n=stack.pop();if(!n){if(document.body.dataset.sub){if(history.length>1&&document.referrer)history.back();else location.href='index.html'}return}$(n).classList.remove('open');if(n=='watch'){setTimeout(function(){$('watch').innerHTML=''},500)}if(n=='authp'){$('authp').innerHTML='';renderProfile()}}
function dur(){return by(W.i).e==1?5400:1440}
function fmt(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function updPlayer(){
if(!$('sf'))return;
$('sf').style.width=(W.pos*100)+'%';
$('tm').textContent=fmt(W.pos*dur())+' / '+fmt(dur());
$('pbtn').textContent=$('pctl').textContent=W.play?'❚❚':'▶';
}
function tick(){
if(!W.play)return;
W.pos+=.25/dur();
if(W.pos>=1){if(W.e<by(W.i).e&&S.auto!==false){W.e++;W.pos=0;renderWatch();toast('Next: Episode '+W.e)}else{W.pos=1;W.play=false}}
updPlayer();
}

var SH={};
function sheet(title,body,ok,label){
$('modal').innerHTML='<div class="mb" data-a="mclose"><div class="mc glass" data-a="none"><h3>'+title+'</h3>'+body+'<div class="mr"><span class="b g" data-a="mclose">'+(label?'Cancel':'Close')+'</span>'+(label?'<span class="b" data-a="mok">'+label+'</span>':'')+'</div></div></div>';
SH.ok=ok;
var f=$('m1');if(f)setTimeout(function(){f.focus()},50);
}
function closeM(){$('modal').innerHTML=''}
/* Full-screen page (Email, Password, Terms & Policy ...). Created on demand so every page can use it. */
var SITE_CONTACT='';/* put your support e-mail here, e.g. support@yourdomain.com */
function openPage(title,body){
var el=$('acc');if(!el){el=document.createElement('div');el.className='screen';el.id='acc';$('app').appendChild(el)}
el.innerHTML='<div class="bk" data-a="back">‹</div><div class="pgt">'+esc(title)+'</div><div class="pgb">'+body+'</div>';
el.scrollTop=0;openScreen('acc');
}
function termsBody(){
var ct=SITE_CONTACT?'<p>Contact: <b>'+esc(SITE_CONTACT)+'</b></p>':'';
return '<p class="phint">Last updated: December 5, 2026</p>'
+'<h3>Terms of Use</h3>'
+'<p><b>1. Acceptance.</b> By using Kurosaw you agree to these terms. If you do not agree, please stop using the service.</p>'
+'<p><b>2. Who can use it.</b> You must be at least 13 years old. Some titles are rated 16+ or 18+ and are shown according to the Content Restrictions you choose in your profile.</p>'
+'<p><b>3. Your account.</b> You are responsible for keeping your password safe and for everything done through your account. Do not share your login with others.</p>'
+'<p><b>4. Community conduct.</b> Be respectful. Do not post spam, hate, harassment, illegal content or other people’s private information. We may remove content or suspend accounts that break these rules.</p>'
+'<p><b>5. Content and copyright.</b> Kurosaw does not upload or store video files. Episodes are played from third-party services. Titles, artwork and trademarks belong to their respective owners. If you are a rights holder and want something removed, contact us and we will review it promptly.</p>'
+'<p><b>6. Availability.</b> The service is provided “as is”. We do not guarantee that it will always be available, error-free or that every episode will play.</p>'
+'<p><b>7. Changes.</b> We may update these terms and the features of Kurosaw from time to time. Continued use means you accept the updated terms.</p>'
+'<h3>Privacy Policy</h3>'
+'<p><b>What we keep.</b> Your name, optional phone number, profile names and avatars, watch list, settings and community activity. Passwords are stored only as a one-way hash, never as plain text.</p>'
+'<p><b>Where it is kept.</b> This data is saved in your browser on this device. Clearing your browser data or using “Delete My Account” removes it.</p>'
+'<p><b>How we use it.</b> Only to run Kurosaw: signing you in, remembering your list and preferences, and showing your profile. We do not sell your personal information.</p>'
+'<p><b>Third parties.</b> Video players and images are loaded from other websites, which may set their own cookies or collect usage data under their own policies.</p>'
+'<p><b>Your choices.</b> You can edit your phone and password, freeze your account or delete it at any time from your Profile.</p>'
+'<p><b>Children.</b> Kurosaw is not intended for children under 13.</p>'
+ct
+'<div class="opt" data-a="mi" data-m="report">Report a problem</div>';
}
var PAGES=['index.html','mylist.html','search.html','lounge.html','profile.html'];
var PAGE_I=+(document.body.dataset.page||-1);
function go(i){if(i===PAGE_I){var p=document.querySelector('.pg');if(p)p.scrollTo({top:0,behavior:'smooth'});return}location.href=PAGES[i]||PAGES[0]}
function setOn(i){var fb=$('fab');if(fb)fb.style.display=i===3?'flex':'none';document.querySelectorAll('.pg').forEach(function(p){p.classList.toggle('act',i>=0)});document.querySelectorAll('.tb').forEach(function(t,j){t.classList.toggle('on',i===j)})}
function pinBox(){return '<input class="in" id="m1" type="password" inputmode="numeric" maxlength="4" placeholder="4-digit PIN">'}
function auth(){
if(S.user){UserData.flush().then(function(){return UserData.call('logout')}).catch(function(){}).then(function(){clearUserState();refreshAuth();toast('Logged out')});return}
openAuth('login');
}

$('app').addEventListener('click',function(e){
var t=e.target.closest('[data-a]');if(!t)return;
var a=t.dataset.a,i=+t.dataset.i;
if(a=='info')openInfo(i);
else if(a=='add'){if(S.list[i]){delete S.list[i];toast('Removed from My List')}else{S.list[i]='Plan to Watch';toast('Added to My List')}save();renderList();syncAdd()}
else if(a=='watch')openWatch(i,+t.dataset.e||0,+t.dataset.s||0);
else if(a=='back')back();
else if(a=='cwmenu')showCwPop(i,t);
else if(a=='tab')go(i);
else if(a=='coll'){openColl(+t.dataset.k)}
else if(a=='gen'){openGenre(t.dataset.g)}
else if(a=='gmore'){GN+=24;openGenre(GCUR,true)}
else if(a=='glogin')openAuth('login');
else if(a=='gsignup')openAuth('signup');
else if(a=='chip'){S.f=t.dataset.f;renderList()}
else if(a=='cyc'){S.list[i]=STS[(STS.indexOf(S.list[i])+1)%4];save();renderList()}
else if(a=='rm'){delete S.list[i];save();renderList();syncAdd();toast('Removed from My List')}
else if(a=='auth')auth();
else if(a=='gprof')go(4);
else if(a=='pub'){
if(!(S.user&&S.user.admin))return toast('Admins only');
var ti=$('nt').value.trim(),bo=$('nb').value.trim();
if(!ti)return toast('Add a title');
S.news.unshift({t:ti,b:bo,w:'Just now',c:Math.floor(Math.random()*6)+1});save();renderNews();toast('News published');
}
else if(a=='del'){if(S.user&&S.user.admin){S.news.splice(i,1);save();renderNews();toast('News deleted')}}
else if(a=='avedit')openEditProfile();
else if(a=='switch'){renderSwp();openScreen('swp')}
else if(a=='sp'){
closeM();var pr=S.profiles[i];
if(pr.pin&&i!=S.cur)sheet('Enter PIN',pinBox(),function(){if($('m1').value!=pr.pin){toast('Wrong PIN');return false}S.cur=i;save();renderProfile();toast('Switched to '+pr.n)},'Unlock');
else{S.cur=i;save();renderProfile();toast('Switched to '+pr.n)}
}
else if(a=='newp'){closeM();sheet('New profile','<input class="in" id="m1" placeholder="Profile name">',function(){var v=$('m1').value.trim();if(!v)return false;S.profiles.push({n:v,pin:''});save();renderProfile();toast('Profile created')},'Create')}
else if(a=='pin'){
if(P().pin)sheet('Turn off PIN',pinBox(),function(){if($('m1').value!=P().pin){toast('Wrong PIN');return false}P().pin='';save();renderProfile();toast('PIN removed')},'Turn off');
else sheet('Set PIN',pinBox(),function(){var v=$('m1').value;if(!/^\d{4}$/.test(v)){toast('Use exactly 4 digits');return false}P().pin=v;save();renderProfile();toast('PIN set')},'Save');
}
else if(a=='rtab'){R.tab=t.dataset.t;R.page=1;if(R.tab=='rand')R.rl=null;renderRecent()}
else if(a=='rpage'){R.page=i;renderRecent()}
else if(a=='nexp'){NX=(NX==i?-1:i);renderHomeNews()}
else if(a=='sdate'){SC.sel=new Date(+t.dataset.t);renderSched()}
else if(a=='sweek'){var td=new Date();td.setHours(0,0,0,0);td.setDate(td.getDate()+7*i);SC.sel=td;renderSched()}
else if(a=='sshift'){var nd=new Date(SC.sel);nd.setDate(nd.getDate()+7*i);SC.sel=nd;renderSched()}
else if(a=='flink')toast('Link coming soon');
else if(a=='send')sendChat();
else if(a=='tgskip'||a=='tgnext'){var kk=a=='tgskip'?'askip':'anext';S[kk]=!S[kk];save();togUpd()}
else if(a=='setauto'){S.auto=(S.auto===false);save();settings()}
else if(a=='clearlist'){S.list={};save();renderList();syncAdd();toast('My List cleared')}
else if(a=='resetall'){closeM();sheet('Reset all app data?','<div class="hint">This clears your list, profiles, news and login on this device.</div>',function(){try{localStorage.removeItem('kurosaw_v3')}catch(e){}location.reload()},'Reset')}
else if('cr,al,cc,pk,sub,dev,em,ph,pw,pem,pph,ppw,terms,frz,delacc,pf_acct,pf_hist,pf_list'.split(',').indexOf(a)>=0)profAct(a,t);
else if('spx,mprof,mpr,mpd'.split(',').indexOf(a)>=0)swAct(a,i);
else if(a.indexOf('ep_')==0)epAct(a,t);
else if(a=='more')showPop(i,t);
else if(a=='popclose')closePop();
else if(a=='pa'){popAct(t.dataset.k,i)}
else if(a=='mopen'){closeM();openInfo(i)}
else if(a=='madd'){closeM();if(S.list[i]){delete S.list[i];toast('Removed from My List')}else{S.list[i]='Plan to Watch';toast('Added to My List')}save();renderList();syncAdd()}
else if(a=='vall'){SV[t.dataset.k]=1;renderSrchRes()}
else if(a=='sopen'){renderSrchScreen();openScreen('srch');setTimeout(function(){var x=$('sq');if(x)x.focus()},420)}
else if(a=='sinfo'){saveRecent(SQ.q);openInfo(i)}
else if(a=='rclear'){S.recent=[];save();renderSrchRes()}
else if(a=='rpick')srchTrigger(S.recent[i]);
else if(a=='rdel'){S.recent.splice(i,1);save();renderSrchRes()}
else if(a=='sqclear'){SQ.q='';SQ.loading=false;clearTimeout(SQ.t);var sx=$('sq');if(sx){sx.value='';sx.focus()}renderSrchRes()}
else if(a=='sback'){S.q='';AI=[];$('q').value='';renderSearch();$('sbar').classList.remove('open');$('shead').style.display=''}
else if(a=='gclr'){S.g='';renderSearch()}
else if(a=='sclear'){S.q='';AI=[];SV.s=SV.m=0;$('q').value='';renderSearch();$('q').focus()}
else if('newpost,cpsub,cflt,livechat,lcsend,popen,pup,pdn,cup,cdn,crep,vrep,smenu,ccat,csend,csignin'.split(',').indexOf(a)>=0)commAct(a,i,t);
else if('addlist,ltog,lnewp'.split(',').indexOf(a)>=0)listCoreAct(a,i,t);
else if('ltab,lnew,lmk,lopen,lmenu,lren,ldel,lirm,lsearch,lpop,hman,hrm,hclear,ladd1,lrow'.split(',').indexOf(a)>=0)listAct(a,i,t);
else if(a=='admin')openAdmin();
else if(['admtab','asclr','asave','areset','aep','asn','anew','ahladd','ahlrm','ahlreset','adelA','adelE'].indexOf(a)>=0){if(a=='ahladd'){var hx=by(+($('aid')||{}).value);if(!hx)return toast('Pick an anime');if(!hx.s)return toast('This anime has no Slider URL yet. Add one in Edit first.');var hl=(S.hl&&S.hl.length?S.hl:heroIds()).filter(function(i){return i!=hx.id});hl.push(hx.id);S.hl=hl.slice(-10);admDone('Added to slider')}else admAct(a,t)}
else if(a=='nws')openArticle(i);
else if(a=='atab'){AT=t.dataset.t;renderAuth()}
else if(a=='alogin')doLogin();
else if(a=='asignup')doSignup();
else if(a=='hnav'){var hh=$('hs'),cc=hh.children.length||1,nn=(Math.round(hh.scrollLeft/hh.clientWidth)+(+t.dataset.d)+cc)%cc;hh.scrollTo({left:nn*hh.clientWidth,behavior:'smooth'})}
else if(a=='asoc')toast(t.dataset.p+' sign-in is not set up yet');
else if(a=='aterms')openPage('Terms & Policy',termsBody());
else if(a=='aeye'){var pw=$('au_p');if(pw){var sh=pw.type=='password';pw.type=sh?'text':'password';t.classList.toggle('on',sh)}}
else if(a=='smore'){SN+=24;renderSearch()}
else if(a=='wrange'){W.rg=i;renderWatch()}
else if(a=='wseason'){W.s=i;W.e=0;W.rg=0;renderWatch()}
else if(a=='mclose')closeM();
else if(a=='mok'){var rr=SH.ok();if(rr&&rr.then)rr.then(function(v){if(v!==false)closeM()});else if(rr!==false)closeM()}
else if(a=='ep')setEp(+t.dataset.e);
else if(a=='play'){W.play=!W.play;if(W.pos>=1)W.pos=0;updPlayer()}
else if(a=='prev')setEp(W.e-1);
else if(a=='next')setEp(W.e+1);
else if(a=='seek'){var r=t.getBoundingClientRect();W.pos=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));updPlayer()}
else if(a=='like'||a=='dislike'){
var A0=by(W.i),S0=A0.seasons[W.s],E0=S0.eps[W.e],k0=A0.id+'-'+S0.n+'-'+(E0?E0.n:0),v=a=='like'?1:-1;
S.react=S.react||{};if(S.react[k0]==v){delete S.react[k0];v=0}else S.react[k0]=v;save();
var bl=document.querySelector('#watch [data-a=like]'),bd=document.querySelector('#watch [data-a=dislike]');
if(bl){bl.classList.toggle('on',v==1);var n1=bl.querySelector('.lkn');if(n1)n1.textContent=v==1?1:0}if(bd){bd.classList.toggle('on',v==-1);var n2=bd.querySelector('.lkn');if(n2)n2.textContent=v==-1?1:0}
toast(v==1?'You liked this episode':v==-1?'You disliked this episode':'Removed')}
else if(a=='share'){var A2=by(+t.dataset.i)||{};var sd={title:A2.t||'Kurosaw',text:'Watch '+(A2.t||'this anime')+' on Kurosaw',url:location.href};
if(navigator.share){navigator.share(sd).catch(function(){})}else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(sd.url).then(function(){toast('Link copied')},function(){toast('Could not share')})}else toast('Sharing not supported')}
else if(a=='wrm'){var dd=$('wdesc');dd.classList.toggle('open');t.textContent=dd.classList.contains('open')?'Show less':'Read more'}
else if(a=='fs'){var el=document.querySelector('.pl');if(!el)return;
if(el.classList.contains('pfs')){exitPfs();return}
var fe=document.fullscreenElement||document.webkitFullscreenElement;
if(fe){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(x){}return}
var rq=el.requestFullscreen||el.webkitRequestFullscreen,ok=false;
if(rq){try{var pr=rq.call(el);ok=true;if(pr&&pr.then)pr.then(function(){try{screen.orientation.lock('landscape').catch(function(){})}catch(x){}},function(){enterPfs(el)})}catch(x){ok=false}}
if(!ok)enterPfs(el)}
});
/* =====================================================================
   DATABASE (anime.json)  -  everything on the site comes from this file
   ===================================================================== */
function by(i){return BYID[i]}
function cleanTitle(t){
return String(t||'').replace(/\s*\([^)]*\b(?:season|hindi|dub)[^)]*\)/ig,'').replace(/\s+(?:season|s)\s*\d+\s*$/i,'').replace(/\s+\d+(?:st|nd|rd|th)\s+season\s*$/i,'').replace(/\s+/g,' ').trim();
}
function seasonNum(t){
var m=String(t).match(/season\s*(\d+)/i)||String(t).match(/(\d+)(?:st|nd|rd|th)\s+season/i)||String(t).match(/\(s(\d+)\)/i);
return m?+m[1]:null;
}
/* Every season of one show in anime.json is merged into ONE entry (seasons are listed inside it). */
function setDB(list){
var map={},order=[];
list.forEach(function(x){
var key=x.type=='movie'?'m'+x.id:cleanTitle(x.title).toLowerCase();
if(!map[key]){map[key]=[];order.push(key)}
map[key].push(x);
});
A=order.map(function(key,k){
var g=map[key].slice().sort(function(a,b){return a.id-b.id});
var used={};g.forEach(function(x){x._n=seasonNum(x.title);if(x._n)used[x._n]=1});
var nx=1;g.forEach(function(x){if(!x._n){while(used[nx])nx++;x._n=nx;used[nx]=1}});
g.sort(function(a,b){return a._n-b._n||a.id-b.id});
var seasons=g.map(function(x){
var eps=x.eps?x.eps.map(function(n){return {n:n}}):(x.episodes||[]).map(function(e){return {n:e.episodeNumber,u:e.streamingUrl}});
return {n:x._n,id:x.id,eps:eps,e:x.totalEpisodes||eps.length||0};
});
var f=g[0],gs=Array.isArray(f.genre)?f.genre:(f.genre?[f.genre]:[]);
var alt=[];g.forEach(function(x){alt.push(x.title);(x.alternativeTitles||[]).forEach(function(t){alt.push(t)})});
var rs=g.map(function(x){return x.rating||0}).filter(Boolean);
var pick=function(k){for(var i=0;i<g.length;i++){if(g[i][k])return g[i][k]}return ''};
var total=seasons.reduce(function(n,s){return n+s.e},0);
var r=rs.length?Math.round(rs.reduce(function(a,b){return a+b},0)/rs.length*10)/10:0;
return {id:f.id,ids:g.map(function(x){return x.id}),t:cleanTitle(f.title)||f.title,alt:alt.join(' ').toLowerCase(),y:f.year||'',g:gs[0]||'',gs:gs,r:r,e:total||1,d:pick('description'),p:pick('posterUrl'),s:pick('sliderUrl'),tr:pick('trailerUrl'),type:f.type||'series',studio:pick('studio'),status:g.some(function(x){return x.status=='Ongoing'})?'Ongoing':(f.status||''),age:pick('ageGroup'),lang:f.language||'hindi dub',trending:g.some(function(x){return x.trending}),featured:g.some(function(x){return x.featured}),seasons:seasons,eps:seasons[0].eps,sn:seasons.length,c:k%6+1};
});
BYID={};A.forEach(function(a){a.ids.forEach(function(i){BYID[i]=a})});
ORIG={};A.forEach(function(a){ORIG[a.id]={p:a.p,s:a.s,tr:a.tr,seasons:a.seasons}});
buildCustom();
}
function loadDB(cb){
function fail(e){
var box=document.querySelector('.pg')||document.body;
box.innerHTML='<div class="empty">Could not load the catalog ('+esc(e&&e.message||'error')+').<br><br>The server may be waking up. Wait a few seconds, then <a href="" onclick="location.reload();return false" style="color:var(--pu,#a78bfa)">try again</a>.</div>';
}
/* The catalog comes only from the Render API (js/config.js). The small list is cached in the browser so repeat visits open instantly; episode links are fetched when the player opens. */
function viaApi(){
var KEY='ks_list_v2',cached=null,touched=false;
try{cached=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
['pointerdown','keydown','touchstart','wheel'].forEach(function(ev){window.addEventListener(ev,function(){touched=true},{once:true,passive:true})});
/* always ask the server whether the list changed (an unchanged list is only a tiny 304 reply) */
function fetchList(){return fetch(window.API_BASE+'/api/list',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}).then(function(t){var l=JSON.parse(t);if(!Array.isArray(l))throw new Error('bad reply');return {t:t,l:l}})}
if(cached&&typeof cached.t=='string'){
var old=null;try{old=JSON.parse(cached.t)}catch(e){}
if(Array.isArray(old)&&old.length){
cb(old);
/* new data found while the page is already showing the old list: save it, and if the visitor has not touched anything yet (and is not watching), reload quietly once */
fetchList().then(function(x){
if(x.t===cached.t)return;
try{localStorage.setItem(KEY,JSON.stringify({t:x.t,at:Date.now()}))}catch(e){}
var w=document.getElementById('watch'),watching=w&&w.classList.contains('open')||/watch\.html/.test(location.pathname);
if(!touched&&!watching&&!sessionStorage.getItem('ks_rl')){sessionStorage.setItem('ks_rl','1');location.reload()}
}).catch(function(){});
return}
}
fetchList().then(function(x){try{localStorage.setItem(KEY,JSON.stringify({t:x.t,at:Date.now()}))}catch(e){}cb(x.l)},fail);
}
if(!window.API_BASE){fail(new Error('API address is missing in js/config.js'));return}
UserData.init().then(viaApi,viaApi);
}
/* Admin-added anime (kept in this browser) */
function buildCustom(){
(S.newA||[]).forEach(function(c,k){
if(BYID[c.id])return;
var ss=(c.seasons||[]).map(function(x){return {n:x.n,id:c.id,eps:(x.eps||[]).slice(),e:(x.eps||[]).length}});
if(!ss.length)ss=[{n:1,id:c.id,eps:[],e:0}];
var o={id:c.id,ids:[c.id],t:c.t,alt:String(c.t).toLowerCase(),y:c.y||'',g:(c.gs||[])[0]||'',gs:c.gs||[],r:c.r||0,e:0,d:c.d||'',p:c.p||'',s:c.s||'',tr:c.tr||'',type:c.type||'series',studio:c.studio||'',status:c.status||'',age:c.age||'',lang:c.lang||'hindi dub',trending:false,featured:false,seasons:ss,eps:ss[0].eps,sn:ss.length,c:(k+3)%6+1,custom:1};
o.e=ss.reduce(function(n,x){return n+x.e},0)||1;
A.push(o);BYID[c.id]=o;ORIG[c.id]={p:o.p,s:o.s,tr:o.tr,seasons:ss};
});
}
function applyOv(){A.forEach(function(a){var o=(S.ov||{})[a.id]||{},g=ORIG[a.id];
a.p=o.p||g.p;a.s=o.s||g.s;a.tr=o.tr||g.tr;
var ss=g.seasons.map(function(x){return {n:x.n,id:x.id,eps:x.eps.slice(),e:x.e}});
(S.eadd||[]).filter(function(x){return x.id==a.id}).forEach(function(x){
var q=ss.filter(function(z){return z.n==x.s})[0];
if(!q){q={n:x.s,id:a.id,eps:[],e:0};ss.push(q)}
q.eps=q.eps.filter(function(z){return z.n!=x.n});q.eps.push({n:x.n,u:x.u});
});
ss.forEach(function(q){q.eps.sort(function(m,n){return m.n-n.n});q.e=Math.max(q.e,q.eps.length)});
ss.sort(function(m,n){return m.n-n.n});
a.seasons=ss;a.sn=ss.length;a.e=ss.reduce(function(n,x){return n+x.e},0)||1;a.eps=ss[0].eps;
})}
function lang(a){return String(a.lang||'hindi dub').replace(/\b\w/g,function(c){return c.toUpperCase()})}
function ps2(u){return ' style="background-image:url('+esc(u)+');background-size:cover;background-position:center"'}
function seedKey(id,seed){var x=(id*2654435761+seed*40503)>>>0;x^=x>>>13;x=(x*1274126177)>>>0;return x}
function dayShuffle(list){var d=new Date(),seed=d.getFullYear()*372+d.getMonth()*31+d.getDate();return list.map(function(a){return {a:a,k:seedKey(a.id,seed)}}).sort(function(p,q){return p.k-q.k}).map(function(p){return p.a})}
function topRated(n){return A.slice().sort(function(a,b){return b.r-a.r||(b.y||0)-(a.y||0)}).slice(0,n)}
function newest(n){return A.slice().sort(function(a,b){return (b.y||0)-(a.y||0)||b.id-a.id}).slice(0,n)}
function forYou(n){
var f=A.filter(function(a){return a.featured});if(f.length>=6)return f.slice(0,n);
var gs={},has=false;
Object.keys(S.list).forEach(function(i){var a=by(+i);if(a)a.gs.forEach(function(g){gs[g]=(gs[g]||0)+1;has=true})});
var pool=A.filter(function(a){return !S.list[a.id]});
if(has)return pool.map(function(a){var sc=0;a.gs.forEach(function(g){sc+=gs[g]||0});return {a:a,s:sc+a.r/10}}).sort(function(p,q){return q.s-p.s}).slice(0,n).map(function(p){return p.a});
return dayShuffle(pool).slice(0,n);
}
function heroIds(){
if(S.hl&&S.hl.length){var m=S.hl.map(function(i){return by(i)}).filter(function(a){return a&&a.s});if(m.length)return m.map(function(a){return a.id})}
var w=A.filter(function(a){return a.s&&a.featured});
if(w.length<3)w=A.filter(function(a){return a.s&&a.trending});
if(w.length<3)w=newest(60).filter(function(a){return a.s});
return dayShuffle(w).slice(0,5).map(function(a){return a.id});
}

function renderBento(){/* tiles are fixed (poster backgrounds) - labels set in index.html */}
/* ---------- Info page ---------- */

/* ---------- custom lists: "Add to a list" (works from any page; the lists themselves are shown on My Lists) ---------- */
S.lists=S.lists||[];var MAXL=10;
function addToListSheet(i){
var a=by(i);if(!a)return;
var rows=S.lists.map(function(l){var on=l.items.map(String).indexOf(String(i))>=0;return '<div class="mopt lopt" data-a="ltog" data-i="'+i+'" data-l="'+l.id+'"><span>'+esc(l.n)+'</span><span class="lck'+(on?' on':'')+'">'+(on?'\u2713':'')+'</span></div>'}).join('');
$('modal').innerHTML='<div class="mb" data-a="mclose"><div class="mc glass" data-a="none"><h3>Add to list</h3>'+(rows||'<p class="lnone">You have no lists yet.</p>')+'<div class="mopt lnewrow" data-a="lnewp" data-i="'+i+'">+ Create new list</div><div class="mr"><span class="b g" data-a="mclose">Done</span></div></div></div>';
}
function listCoreAct(a,i,t){
var D=t&&t.dataset||{};
if(a=='addlist')addToListSheet(+i);
else if(a=='ltog'){var l=S.lists.filter(function(x){return x.id==D.l})[0];if(!l)return;var k=String(D.i),x=l.items.map(String).indexOf(k);
if(x>=0){l.items.splice(x,1);toast('Removed from '+l.n)}else{l.items.push(k);toast('Added to '+l.n)}
l.u=Date.now();save();renderList();addToListSheet(+D.i)}
else if(a=='lnewp'){
if(S.lists.length>=MAXL)return toast('You can create up to '+MAXL+' lists');
var aid=String(D.i);
sheet('New list','<input class="in" id="m1" maxlength="40" placeholder="List name">',function(){var v=($('m1').value||'').trim();if(!v){toast('Enter a list name');return false}
if(S.lists.some(function(x){return x.n.toLowerCase()==v.toLowerCase()})){toast('You already have a list with that name');return false}
S.lists.push({id:Date.now(),n:v,items:[aid],u:Date.now()});save();renderList();toast('Added to '+v)},'Create')}
}
function openInfo(i){
var a=by(i);if(!a)return;
var sim=A.filter(function(x){return x.id!=i&&x.gs.some(function(g){return a.gs.indexOf(g)>=0})}).map(function(x){return {x:x,n:x.gs.filter(function(g){return a.gs.indexOf(g)>=0}).length}}).sort(function(u,v){return v.n-u.n||v.x.r-u.x.r}).slice(0,15).map(function(o){return o.x});
var gen=a.gs.map(function(g){return '<span class="gch">'+esc(g)+'</span>'}).join('');
$('info').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="ib c'+a.c+'"'+(a.s?ps2(a.s):ps(a))+'></div><div class="ic"><div class="ihd"><div class="ip p c'+a.c+'"'+ps(a)+'></div><div class="itx"><h2>'+esc(a.t)+'</h2><div class="meta">'+a.y+' · '+lang(a)+' '+STAR+'<b>'+a.r+'</b></div></div></div><div class="gchs">'+gen+'</div><div class="btns"><span class="b" data-a="watch" data-i="'+i+'" data-e="0">▶ Watch Now</span><span class="b g" data-a="add" data-i="'+i+'"></span><span class="b g" data-a="share" data-i="'+i+'"><svg viewBox="0 0 24 24" class="shi"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg> Share</span></div><div class="addl" data-a="addlist" data-i="'+i+'">+ Add to a list</div><div class="idet"><div><span>Studio</span><b>'+esc(a.studio||'-')+'</b></div><div><span>Status</span><b>'+esc(a.status||'-')+'</b></div><div><span>Age</span><b>'+esc(a.age||'-')+'</b></div></div><div class="d full">'+esc(a.d)+'</div>'+(a.seasons.length>1?'<div class="sh">Seasons</div><div class="sns">'+a.seasons.map(function(x,k){return '<div class="sni" data-a="watch" data-i="'+i+'" data-e="0" data-s="'+k+'"><b>Season '+x.n+'</b><span>'+x.e+' episodes</span><i>▶</i></div>'}).join('')+'</div>':'')+'<div class="sh">Recommendation</div><div class="row">'+sim.map(function(x){return card(x)}).join('')+'</div></div>';
$('info').scrollTop=0;syncAdd();openScreen('info');
}
/* ---------- Watch page (real embedded player from streamingUrl) ---------- */
function openWatch(i,idx,si){
var a=by(i);if(!a)return;
W.i=a.id;W.s=Math.max(0,Math.min(si||0,a.seasons.length-1));
var n=a.seasons[W.s].eps.length;
W.e=Math.max(0,Math.min(idx||0,Math.max(0,n-1)));W.rg=Math.floor(W.e/60);
renderWatch();$('watch').scrollTop=0;openScreen('watch');
}
function renderWatch(){
cwTouch();
var a=by(W.i),se=a.seasons[W.s],n=se.eps.length,ep=se.eps[W.e],multi=a.seasons.length>1;
var player=ep?'<iframe '+(window.AD_VIDEO?'data-src':'src')+'="'+esc(ep.u)+'" allowfullscreen webkitallowfullscreen mozallowfullscreen allow="autoplay *; fullscreen *; picture-in-picture *; encrypted-media *; accelerometer; gyroscope" referrerpolicy="no-referrer" frameborder="0" scrolling="no"></iframe>'+(window.AD_VIDEO?adHTML():'<div class="ldr'+(/jumpshare/i.test(ep.u||'')?' fast':'')+'"><div class="ld"><i></i><i></i><i></i></div></div>')+'<div class="pfsbtn" data-a="fs"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></div>':'<div class="nvid">No episodes available yet.</div>';
var sc='';
if(multi)sc='<div class="chips" style="padding-top:8px">'+a.seasons.map(function(x,k){return '<span data-a="wseason" data-i="'+k+'" class="'+(k==W.s?'on':'')+'">Season '+x.n+'</span>'}).join('')+'</div>';
var pages=Math.ceil(n/60),rg='';
if(pages>1)for(var k=0;k<pages;k++)rg+='<span data-a="wrange" data-i="'+k+'" class="'+(k==W.rg?'on':'')+'">'+(k*60+1)+'-'+Math.min(n,(k+1)*60)+'</span>';
var eps='';for(var j=W.rg*60;j<Math.min(n,(W.rg+1)*60);j++)eps+='<span data-a="ep" data-e="'+j+'" class="'+(j==W.e?'on':'')+'">'+se.eps[j].n+'</span>';
var rk=a.id+'-'+se.n+'-'+(ep?ep.n:0),rv=(S.react||{})[rk]||0;
var ic={up:'<svg viewBox="0 0 24 24"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>',dn:'<svg viewBox="0 0 24 24"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>'};
var ag=String(a.age||'16+').replace(/^(U\/A\s*)?/,''),dsc=String(a.d||''),
ic2={dl:'<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg>',mo:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>'};
$('watch').innerHTML=(a.s?'<div class="wbg" style="background-image:url('+esc(a.s)+')"></div>':'')+'<div class="bk glass" data-a="back">‹</div><div class="pl">'+player+'</div>'
+togBar()
+'<div class="wt wt3"><div class="wsr">'+esc(a.t)+'</div>'
+'<div class="wmeta"><span class="wage">U/A '+esc(ag)+'</span><span class="wdot">◆</span><span>'+lang(a)+'</span></div>'
+'<div class="wact"><span class="lkb2'+(rv==1?' on':'')+'" data-a="like">'+ic.up+'<b class="lkn">'+(rv==1?1:0)+'</b></span><span class="lkb2 dis'+(rv==-1?' on':'')+'" data-a="dislike">'+ic.dn+'<b class="lkn">'+(rv==-1?1:0)+'</b></span><i class="wsp"></i></div>'
+'<div class="wdesc" id="wdesc">'+esc(dsc)+'</div><span class="wrm" data-a="wrm">Read more</span></div>'
+'<div class="epbx"><div class="epbh"><span>'+(multi?'Season '+se.n+' · ':'')+'Episode '+(ep?ep.n:'-')+' of '+n+'</span></div>'+sc+(rg?'<div class="chips" style="padding-top:6px">'+rg+'</div>':'')+'<div class="eps">'+eps+'</div></div>';
adStart();
}


/* ---------- video ad shown while the player opens (replaces the loading dots). Video, link and timing: js/config.js ---------- */
var AD_I={
 play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="#fff"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="#fff"/></svg>',
 vol:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z" fill="#fff"/><path d="M15.5 8.5a5 5 0 010 7M18.2 5.8a9 9 0 010 12.4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z" fill="#fff"/><path d="M16 9l5 6M21 9l-5 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
 next:'<svg viewBox="0 0 24 24"><path d="M5 5v14l10.5-7z" fill="#fff"/><path d="M19 5v14" stroke="#fff" stroke-width="2.6"/></svg>',
 link:'<svg viewBox="0 0 24 24" fill="none" stroke="#f5b942" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>'
};
function adHTML(){
var lk=window.AD_LINK||'',tx=window.AD_LINK_TEXT||lk.replace(/^https?:\/\//,'').replace(/\/$/,'');
return '<div class="ldr ad"><video class="adv" playsinline webkit-playsinline preload="auto" src="'+esc(window.AD_VIDEO)+'"></video>'
+(lk?'<a class="adlink" href="'+esc(lk)+'" target="_blank" rel="noopener noreferrer"><b>'+esc(window.AD_LINK_LABEL||'Visit now!')+'</b><span>'+AD_I.link+'<em>'+esc(tx)+'</em></span></a>':'')
+'<button type="button" class="adskip" disabled></button>'
+'<div class="adbar"><i></i></div>'
+'<div class="adctl"><button type="button" class="adpp" aria-label="Play or pause"></button><button type="button" class="adm" aria-label="Sound on or off"></button><span class="adt">00:00 / 00:00</span><span class="adleft"></span></div></div>';
}
function adStart(){
var l=document.querySelector('#watch .ldr.ad');if(!l)return;
var pl=l.parentNode,f=pl.querySelector('iframe'),v=l.querySelector('video'),sk=l.querySelector('.adskip'),pp=l.querySelector('.adpp'),mm=l.querySelector('.adm'),
 fill=l.querySelector('.adbar i'),tt=l.querySelector('.adt'),lf=l.querySelector('.adleft'),
 wait=(+window.AD_SKIP_AFTER>=0?+window.AD_SKIP_AFTER:10)*1000,loadAt=(+window.AD_LOAD_AT>=0?+window.AD_LOAD_AT:0)*1000,t0=Date.now(),done=false,ready=false,tm=0,started=false,loadedAt=0,fast=/jumpshare/i.test((f&&f.getAttribute('data-src'))||'');
function fm(x){x=Math.max(0,Math.round(x||0));return('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2)}
/* the real video loads in the background while the ad plays, so it is ready when the ad ends */
function startLoad(){
 if(started||!f)return;var u=f.getAttribute('data-src');if(!u)return;started=true;
 f.addEventListener('load',function(){loadedAt=Date.now()},{once:true});
 f.removeAttribute('data-src');f.src=u;
}
function dots(){l.className='ldr'+(fast?' fast':'');l.innerHTML='<div class="ld"><i></i><i></i><i></i></div>'}
function end(){
 if(done)return;done=true;clearInterval(tm);try{v.pause()}catch(e){}
 pl.classList.remove('adon');
 startLoad();
 if(loadedAt){
  /* already loaded during the ad: show the dots only for what is left of the short start-up wait */
  var left=(fast?400:7000)-(Date.now()-loadedAt);
  if(left<=200){if(l.parentNode)l.parentNode.removeChild(l);return}
  dots();setTimeout(function(){l.classList.add('off')},left);return;
 }
 /* not loaded yet: normal loading dots until it is */
 dots();
}
function upd(){
 if(!document.body.contains(l)){clearInterval(tm);return}
 if(!started&&Date.now()-t0>=loadAt)startLoad();
 var rem=Math.ceil((wait-(Date.now()-t0))/1000);
 if(rem>0)sk.textContent='Skip ad in '+rem;
 else if(!ready){ready=true;sk.disabled=false;sk.innerHTML='<span>Skip Ad</span>'+AD_I.next}
 if(ready&&!done&&S.askip){end();return}
 var d=v.duration;
 if(d&&isFinite(d)){fill.style.width=Math.min(100,v.currentTime/d*100)+'%';tt.textContent=fm(v.currentTime)+' / '+fm(d);lf.innerHTML='Ad - <b>'+fm(d-v.currentTime)+'</b>'}
 pp.innerHTML=v.paused?AD_I.play:AD_I.pause;mm.innerHTML=v.muted?AD_I.mute:AD_I.vol;
}
pl.classList.add('adon');
sk.onclick=end;v.onended=end;v.onerror=end;
pp.onclick=function(){if(v.paused){var q;try{q=v.play()}catch(e){}if(q&&q.catch)q.catch(function(){})}else v.pause();upd()};
mm.onclick=function(){v.muted=!v.muted;upd()};
tm=setInterval(upd,250);upd();if(loadAt<=0)startLoad();
var p;try{p=v.play()}catch(e){}
if(p&&p.catch)p.catch(function(){v.muted=true;var q;try{q=v.play()}catch(e){}if(q&&q.catch)q.catch(end);upd()});
}
document.addEventListener('load',function(e){var f=e.target;if(!f||f.tagName!=='IFRAME')return;var l=f.parentNode&&f.parentNode.querySelector('.ldr');if(l&&!l.classList.contains('ad')){clearTimeout(l._t);l._t=setTimeout(function(){l.classList.add('off')},l.classList.contains('fast')?400:7000)}},true);
function enterPfs(el){el.classList.add('pfs');document.body.classList.add('pfsb');var x=document.createElement('div');x.className='pfx';x.textContent='✕';x.setAttribute('data-a','fs');el.appendChild(x);
var locked=false;try{var pr=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');if(pr&&pr.then){pr.then(function(){locked=true;el.classList.remove('pfr')},function(){})}}catch(e){}
setTimeout(function(){if(el.classList.contains('pfs')&&!locked&&window.innerHeight>window.innerWidth)el.classList.add('pfr')},250)}
function exitPfs(){var el=document.querySelector('.pl');if(el){el.classList.remove('pfs');el.classList.remove('pfr');var x=el.querySelector('.pfx');if(x)x.remove()}document.body.classList.remove('pfsb');try{screen.orientation.unlock()}catch(e){}}
/* ---------- toggles under the player: Auto Skip Ads / Auto Next ---------- */
function togBar(){
return '<div class="wtg" id="wtg"><span data-a="tgskip">Auto Skip Ads <b class="'+(S.askip?'on':'')+'">'+(S.askip?'On':'Off')+'</b></span><span data-a="tgnext">Auto Next <b class="'+(S.anext?'on':'')+'">'+(S.anext?'On':'Off')+'</b></span></div>';
}
function togUpd(){var w=document.getElementById('wtg');if(w)w.outerHTML=togBar()}
/* Auto Next: the embedded player tells us (postMessage) when the video ends, then we open the next episode.
   Only works if the embed host sends such messages; it is checked against the player iframe so other pages cannot trigger it. */
function playerEnded(m){
if(m==null)return false;
var W_=/^(ended|end|complete|completed|finished|videoended|video_ended|playbackended|onended|playerended|player_ended|video\.ended)$/;
if(typeof m=='string'){var l=m.toLowerCase();if(W_.test(l))return true;try{m=JSON.parse(m)}catch(e){return /["']?(event|type|name|action)["']?\s*[:=]\s*["']?(ended|complete|completed|finished|videoended|video_ended)/i.test(l)}}
if(!m||typeof m!='object')return false;
var ev=String(m.event||m.type||m.name||m.action||m.message||m.status||'').toLowerCase();
if(W_.test(ev))return true;
if((ev=='onstatechange'||ev=='statechange')&&(m.info===0||m.data===0||(m.data&&m.data.state===0)||m.state===0))return true;
if(m.ended===true||(m.data&&m.data.ended===true))return true;
var o=(m.data&&typeof m.data=='object')?m.data:m,ct=+(o.currentTime||o.time||o.position),du=+(o.duration||o.dur);
if(ct>0&&du>60&&du-ct<=1.2)return true;
return false;
}
window.addEventListener('message',function(e){
if(!S.anext||!$('watch')||!$('watch').classList.contains('open'))return;
var f=document.querySelector('#watch .pl iframe');if(!f||e.source!==f.contentWindow)return;
if(!playerEnded(e.data))return;
var now=Date.now();if(W.anAt&&now-W.anAt<8000)return;W.anAt=now;
var a=by(W.i),last=W.s>=a.seasons.length-1&&W.e>=a.seasons[W.s].eps.length-1;
if(last){toast('No more episodes');return}
setEp(W.e+1);toast('Next episode');
});
function setEp(j){
var a=by(W.i),n=a.seasons[W.s].eps.length;
if(j<0){if(W.s>0){W.s--;W.e=Math.max(0,a.seasons[W.s].eps.length-1)}else return toast('This is the first episode')}
else if(j>=n){if(W.s<a.seasons.length-1){W.s++;W.e=0}else return toast('No more episodes')}
else W.e=j;
W.rg=Math.floor(W.e/60);renderWatch();
}
/* ---------- Continue Watching ----------
   The embedded player is another website, so it cannot tell us the exact playback time.
   We remember the last season + episode opened and estimate time watched while the watch page is open and visible. */
var EPL=1440;/* assumed episode length in seconds (24 min) */
function cwTouch(){
var a=by(W.i);if(!a)return;S.cw=S.cw||{};var o=S.cw[a.id],same=o&&o.s==W.s&&o.e==W.e;
S.cw[a.id]={s:W.s,e:W.e,p:same?(o.p||0):0,t:Date.now()};save();
}
function cwNext(c,a){
var s=c.s,e=c.e,p=c.p||0;
if(!a.seasons[s])return null;
if(p>=EPL*.92){var n=a.seasons[s].eps.length;if(e+1<n){e++;p=0}else if(s+1<a.seasons.length){s++;e=0;p=0}else return null}
return {s:s,e:e,p:Math.min(p,EPL)};
}
function showCwPop(i,btn){
var ar=$('app').getBoundingClientRect(),r=btn.getBoundingClientRect();
var w=Math.min(Math.round(ar.width*.6),300),h=3*52;
var left=Math.max(0,Math.min(r.right-ar.left-w,ar.width-w));
var top=r.bottom-ar.top+6;if(top+h>ar.height-10)top=Math.max(8,r.top-ar.top-h-6);
$('pop').innerHTML='<div class="pov" data-a="popclose"></div><div class="popm" data-a="none" style="left:'+left+'px;top:'+top+'px;width:'+w+'px"><div data-a="pa" data-k="cwrm" data-i="'+i+'">Remove from Continue Watching</div><div data-a="pa" data-k="watch" data-i="'+i+'">Watch from Episode 1</div><div data-a="pa" data-k="cwinfo" data-i="'+i+'">Show Details</div></div>';
}
(function(){
var tk=0;
setInterval(function(){
var w=$('watch');
if(w&&w.classList.contains('open')&&!document.hidden&&W.i&&S.cw&&S.cw[W.i]){var c=S.cw[W.i];c.p=Math.min(EPL,(c.p||0)+5);c.t=Date.now();S.wt=(S.wt||0)+5;if(++tk%3==0)save()}
},5000);
document.addEventListener('visibilitychange',function(){if(document.hidden)save()});
window.addEventListener('pagehide',save);
var _back=back;back=function(){_back.apply(this,arguments);renderCW()};
})();

function navHead(){var tb=document.querySelector('.tabbar');if(!tb||tb.querySelector('.tbxl'))return;
tb.insertAdjacentHTML('afterbegin','<div class="tbxl"><img src="images/logo.png" alt="Kurosaw" data-a="tab" data-i="0"></div>');
tb.insertAdjacentHTML('beforeend','<div class="tbxr"><small class="tbxa" data-a="auth">Log In</small></div>')}
function boot(){navHead();applyOv();if(window.pageInit)pageInit();authLbl();syncAdd();setOn(PAGE_I);warmTabs()}
/* smoothness: fetch the other tab pages quietly in the background so switching tabs opens instantly */
function warmTabs(){
if(PAGE_I<0)return;
var go_=function(){try{if(!(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')))return;
var sc=document.createElement('script');sc.type='speculationrules';
sc.textContent=JSON.stringify({prefetch:[{urls:PAGES.filter(function(x,i){return i!==PAGE_I}),eagerness:'eager'}]});
document.head.appendChild(sc)}catch(e){}};
if(window.requestIdleCallback)requestIdleCallback(go_,{timeout:2500});else setTimeout(go_,1500);
}

/* wait until every script of the page (core + page js) has loaded before starting */
function startApp(){loadDB(function(list){setDB(list);boot()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startApp);else startApp();


/* No-op stand-ins for functions that live in a page's own script. A page script loaded after this file replaces them. */
['renderRows','renderSearch','renderList','listAct','renderListScreen','refreshHero','renderBento','renderNews','renderProfile','renderSwp','renderComm','renderHomeNews','renderSched','renderCW','openEditProfile','epAct','renderChat','renderSrchRes','renderSrchScreen','fetchNews','openGenre','openColl','openArticle','commAct','profAct','swAct','sendChat','saveRecent','srchTrigger','renderRecent'].forEach(function(n){if(!window[n])window[n]=function(){}});

$('app').addEventListener('input',function(e){
if(e.target.id!='asq')return;
ASQ=e.target.value;var s=$('aid');if(!s)return;
var tmp=document.createElement('div');tmp.innerHTML=selA('aid');s.innerHTML=tmp.firstChild.innerHTML;
if($('asn'))$('asn').textContent=asCount();
var x=document.querySelector('#adm .asx');if(!ASQ&&x)x.remove();
if(ASQ&&!x){var w=document.querySelector('#adm .asr');if(w)w.insertAdjacentHTML('beforeend','<span class="asx" data-a="asclr">✕</span>')}
});

/* Poster safety net: if a poster link is dead / blocked, show the title on a gradient instead of an empty grey box */
(function(){
var T=null;
function chk(){
document.querySelectorAll('.p[style*="url("],.pc[style*="url("]').forEach(function(el){
if(el.dataset.pchk)return;el.dataset.pchk=1;
var m=/url\(["']?([^"')]+)["']?\)/.exec(el.getAttribute('style')||'');if(!m)return;
var u=m[1].replace(/&amp;/g,'&'),im=new Image();im.referrerPolicy='no-referrer';
im.onerror=function(){var s=el.parentNode&&el.parentNode.querySelector('.pt2');el.classList.add('pfail');el.setAttribute('data-t',s?s.textContent:'')};
im.src=u});
}
function sch(){clearTimeout(T);T=setTimeout(chk,300)}
function init(){var a=document.getElementById('app')||document.body;new MutationObserver(sch).observe(a,{childList:true,subtree:true});sch()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Info and watch are now separate pages */
var showInfo=openInfo,showWatch=openWatch;
function ensureUrls(a,cb){
if(!a||!window.API_BASE||a._ul)return cb();
fetch(window.API_BASE+'/api/episodes?ids='+a.ids.join(',')).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(m){
function fill(ss){ss.forEach(function(s){var u=m[s.id]||{};s.eps.forEach(function(e){if(!e.u&&u[e.n])e.u=u[e.n]})})}
fill(a.seasons);if(ORIG[a.id])fill(ORIG[a.id].seasons);
a._ul=1;cb()}).catch(function(){toast('Could not load episode links. Try again.')});
}
var _sw=showWatch;showWatch=function(i,e,s){ensureUrls(by(i),function(){_sw(i,e,s)})};
openInfo=function(i){location.href='info.html?id='+i};
openWatch=function(i,e,s){location.href='watch.html?id='+i+(s?'&s='+s:'')+(e?'&e='+e:'')};

/* ---------- scroll reveal: sections, rows and cards fade up smoothly as they come into view ---------- */
(function(){
var RV='.pg .sh,.pg .row,.pg .pgrid>*,.pg .mgrid>*,.pg .sxp,.pg .sxtop,.pg .sxgo,.pg .sxh,.pg .lrow,.pg .lsh,.pg .pr-sec,.pg .pcard,.pg .news,.pg .note,.pg .lg-row,.pg .lg-pst,.pg .nstat,.pg .item';
if(!window.IntersectionObserver||!window.MutationObserver)return;
try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
document.documentElement.classList.add('kv-ready');
var io=new IntersectionObserver(function(en){
var q=en.filter(function(x){return x.isIntersecting}).sort(function(a,b){var p=a.boundingClientRect,r=b.boundingClientRect;return (Math.round(p.top/10)-Math.round(r.top/10))||(p.left-r.left)});
q.forEach(function(x,i){
var e=x.target,d=Math.min(i,8)*0.07;io.unobserve(e);
e.style.setProperty('--d',d+'s');void e.offsetHeight;e.classList.add('kv-on');
setTimeout(function(){e.classList.remove('kv-off','kv-on');e.style.removeProperty('--d')},1000+d*1000);
});
},{threshold:0,rootMargin:'0px 0px -6% 0px'});
function mark(n){
if(n.nodeType!==1)return;
var l=[];if(n.matches&&n.matches(RV))l.push(n);
if(n.querySelectorAll)Array.prototype.push.apply(l,n.querySelectorAll(RV));
l.forEach(function(e){
if(e._rv)return;e._rv=1;
if(e.parentElement&&e.parentElement.closest('.kv-off'))return;
e.classList.add('kv-off');io.observe(e);
});
}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(mark)})}).observe(document.body,{childList:true,subtree:true});
mark(document.body);
})();
