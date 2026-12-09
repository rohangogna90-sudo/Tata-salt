/* Kurosaw - list.js
   My Lists page: Watchlist | Lists (custom lists) | History - its own code only. */
var LT='watch',HM=false,LV=-1;
function ic(p,c){return '<svg viewBox="0 0 24 24" class="'+(c||'')+'">'+p+'</svg>'}
var I_SRCH=ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),I_X=ic('<path d="M6 6l12 12M18 6L6 18"/>'),I_BK=ic('<path d="M15 5l-7 7 7 7"/>');
var I_DOTS='<svg viewBox="0 0 24 24" class="dots3"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';
/* girl watching TV illustration */
var TV='<img class="ltv" src="images/watchlist-girl.webp" alt="">';
function fdate(t){return new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function nItems(n){return n+' Item'+(n==1?'':'s')}
function findList(id){return S.lists.filter(function(l){return l.id==id})[0]}
function emptyState(title,sub,btn){return '<div class="lemp">'+TV+'<h3>'+title+'</h3><p>'+sub+'</p>'+btn+'</div>'}
function browseBtn(){return '<span class="lbtn" data-a="tab" data-i="2">Browse All</span>'}
function animeCard(a,i,rmAct){
return '<div class="lcd" data-a="info" data-i="'+i+'"><div class="lgp p c'+a.c+'"'+ps(a)+'><span class="lx" data-a="'+rmAct+'" data-i="'+i+'" aria-label="Remove">'+I_X+'</span></div><div class="lcn">'+esc(a.t)+'</div><div class="lcm">'+lang(a)+'</div></div>';
}
function histItems(){
return Object.keys(S.cw||{}).map(function(k){var a=by(+k),c=S.cw[k];if(!a||!a.seasons[c.s])return null;var se=a.seasons[c.s],ep=se.eps[c.e];if(!ep)return null;return {a:a,c:c,se:se,ep:ep}}).filter(Boolean).sort(function(x,y){return (y.c.t||0)-(x.c.t||0)});
}
function renderList(){
var h='',body='';
if(LT=='watch'){
var ids=Object.keys(S.list).filter(function(i){return by(+i)});
body=ids.length?'<div class="lgrid">'+ids.map(function(i){return animeCard(by(+i),i,'rm')}).join('')+'</div>'
:emptyState('Your Watchlist needs some love.','Let\u2019s fill it up with awesome anime.',browseBtn());
}else if(LT=='lists'){
var L=S.lists.slice().sort(function(a,b){return b.u-a.u});
body='<div class="lrow"><span class="lcnt">'+S.lists.length+'/'+MAXL+' Lists</span><span class="llnk" data-a="lnew">Create New List</span></div>'
+(L.length?L.map(function(l){return '<div class="lcard" data-a="lopen" data-i="'+l.id+'"><div class="lct"><b>'+esc(l.n)+'</b><small>'+nItems(l.items.length)+' \u2022 Updated on '+fdate(l.u)+'</small></div><span class="lmn" data-a="lmenu" data-i="'+l.id+'" aria-label="List options">'+I_DOTS+'</span></div>'}).join('')
:emptyState('You have no lists yet.','Create a list to keep your favourite anime organised.','<span class="lbtn" data-a="lnew">Create New List</span>'));
}else{
var H=histItems();
body=H.length?'<div class="lrow">'+(HM?'<span class="llnk dng" data-a="hclear">Clear all</span><span class="llnk" data-a="hman">Done</span>':'<span></span><span class="llnk" data-a="hman">Manage</span>')+'</div><div class="hgrid">'+H.map(function(o){
var done=(o.c.p||0)>=EPL*.92,left=Math.max(1,Math.round((EPL-(o.c.p||0))/60)),pc=done?100:Math.max(3,Math.min(100,Math.round((o.c.p||0)/EPL*100)));
var img=o.a.s||o.a.p,bg=img?ps2(img):'';
var multi=o.a.seasons.length>1;
return '<div class="hcd" data-a="watch" data-i="'+o.a.id+'" data-s="'+o.c.s+'" data-e="'+o.c.e+'"><div class="hth c'+o.a.c+'"'+bg+'><span class="hlb">'+(done?'Watched':left+'m left')+'</span><span class="hbar"><i style="width:'+pc+'%"></i></span>'+(HM?'<span class="hx" data-a="hrm" data-i="'+o.a.id+'" aria-label="Remove">'+I_X+'</span>':'')+'</div><div class="hsr">'+esc(o.a.t)+'</div><div class="hep">Episode '+o.ep.n+'</div><div class="hin">'+(multi?'Season '+o.se.n+' \u2022 ':'')+lang(o.a)+'</div></div>'}).join('')+'</div>'
:emptyState('No watch history yet.','Start watching and your episodes will show up here.',browseBtn());
}
var tabs=[['watch','Watchlist'],['lists','Lists'],['hist','History']].map(function(t){return '<span class="'+(LT==t[0]?'on':'')+'" data-a="ltab" data-t="'+t[0]+'">'+t[1]+'</span>'}).join('');
$('p1').innerHTML='<div class="lh"><h1>My Lists</h1><span class="lsr" data-a="tab" data-i="2" aria-label="Search">'+I_SRCH+'</span></div><div class="ltabs">'+tabs+'</div><div class="lbody">'+body+'</div>';
renderListScreen();
}
/* ---------- full-screen pages: create list / list details ---------- */
function showCreate(){
$('lsc').innerHTML='<div class="lsh"><span class="lbk" data-a="back" aria-label="Close">'+I_X+'</span><b>Create List</b></div><div class="lcf"><label>List Name</label><input class="lin" id="lnm" maxlength="40" autocomplete="off" autocapitalize="sentences"><span class="lbtn dis" id="lmk" data-a="lmk">Create list</span></div>';
LV=-2;openScreen('lsc');setTimeout(function(){var f=$('lnm');if(f)f.focus()},350);
}
var MAXI=100,LAQ='';
function lmeta(a){var n=a.sn||1,e=a.e||1;return a.type=='movie'?'Movie':n+(n==1?' Season, ':' Seasons, ')+e+(e==1?' Episode':' Episodes')}
function lthumb(a){return '<div class="lrt c'+a.c+'"'+ps(a)+'></div>'}
function renderListScreen(){
var el=$('lsc');if(!el||LV<0)return;
var l=findList(LV);if(!l){LV=-1;return}
var items=l.items.filter(function(i){return by(+i)});
var body=items.length?'<div class="lbar"><span>'+items.length+'/'+MAXI+' Items</span><span class="llnk lplus" data-a="lsearch"><b>+</b> ADD SERIES</span></div><div class="lirs" id="lirs">'+items.map(function(i){var a=by(+i);
return '<div class="lir" data-i="'+i+'"><span class="lrh" aria-label="Reorder"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><div class="lrm" data-a="info" data-i="'+i+'">'+lthumb(a)+'<div class="lri"><b>'+esc(a.t)+'</b><small>'+lmeta(a)+'</small><small>'+lang(a)+'</small></div></div><span class="lmn" data-a="lrow" data-i="'+i+'" aria-label="Options">'+I_DOTS+'</span></div>'}).join('')+'</div>'
:emptyState('Your list is empty.','Add to this list by searching for a series or from an anime\u2019s page.','<span class="lbtn" data-a="lsearch">Search for anime</span><div class="lhelp">Need help? Start with our <a data-a="lpop">popular anime</a>.</div>');
el.innerHTML='<div class="lsh"><span class="lbk" data-a="back" aria-label="Back">'+I_BK+'</span><b>'+esc(l.n)+'</b><span class="lmn" data-a="lmenu" data-i="'+l.id+'" aria-label="List options">'+I_DOTS+'</span></div><div class="lbody">'+body+'</div>';
}
/* ---------- Add series screen (search + tap + to add) ---------- */
var LAHINT='<div class="lahint">'+I_SRCH+'<p>Start typing in the search field to find a series to add to your list.</p></div>';
function showAdd(){
var l=findList(LV);if(!l)return;LAQ='';
$('lad').innerHTML='<div class="lsh"><span class="lbk" data-a="back" aria-label="Back">'+I_BK+'</span><div class="lasb">'+I_SRCH+'<input id="laq" placeholder="Search" autocomplete="off" enterkeyhint="search"></div></div><div class="lbody" id="lares">'+LAHINT+'</div>';
openScreen('lad');setTimeout(function(){var f=$('laq');if(f)f.focus()},350);
}
function renderAddRes(){
var box=$('lares');if(!box)return;
var l=findList(LV),q=LAQ.trim().toLowerCase();
if(!q){box.innerHTML=LAHINT;return}
var r=A.filter(function(a){return a.t.toLowerCase().indexOf(q)>=0||(a.alt||'').indexOf(q)>=0});
r.sort(function(a,b){return (a.t.toLowerCase().indexOf(q)==0?0:1)-(b.t.toLowerCase().indexOf(q)==0?0:1)});
box.innerHTML=r.length?r.slice(0,40).map(function(a){var has=l&&l.items.some(function(x){return String(x)==String(a.id)});
return '<div class="lir lar">'+lthumb(a)+'<div class="lri"><b>'+esc(a.t)+'</b><small>'+lmeta(a)+'</small><small>'+lang(a)+'</small></div><span class="lpl'+(has?' on':'')+'" data-a="ladd1" data-i="'+a.id+'" aria-label="Add">'+(has?'\u2713':'+')+'</span></div>'}).join(''):'<div class="lahint"><p>No anime found for \u201C'+esc(LAQ.trim())+'\u201D.</p></div>';
}
function openList(id){LV=id;renderListScreen();openScreen('lsc')}
function touchList(l){l.u=Date.now();save()}
function listMenu(id){
var l=findList(id);if(!l)return;
$('modal').innerHTML='<div class="mb" data-a="mclose"><div class="mc glass" data-a="none"><h3>'+esc(l.n)+'</h3><div class="mopt" data-a="lren" data-i="'+id+'">Rename list</div><div class="mopt dng" data-a="ldel" data-i="'+id+'">Delete list</div><div class="mr"><span class="b g" data-a="mclose">Close</span></div></div></div>';
}
function listAct(a,i,t){
var D=t&&t.dataset||{};
if(a=='ltab'){LT=D.t;HM=false;renderList()}
else if(a=='lnew'){
if(S.lists.length>=MAXL)return toast('You can create up to '+MAXL+' lists');
closeM();showCreate()}
else if(a=='lmk'){
var nm=($('lnm').value||'').trim();if(!nm)return;
if(S.lists.some(function(l){return l.n.toLowerCase()==nm.toLowerCase()}))return toast('You already have a list with that name');
var l={id:Date.now(),n:nm,items:[],u:Date.now()};
S.lists.push(l);save();
toast(nm+' successfully created');
LV=l.id;LT='lists';renderList();renderListScreen()
}
else if(a=='lopen')openList(+i);
else if(a=='lmenu'){listMenu(+i)}
else if(a=='lren'){var l=findList(+i);if(!l)return;
sheet('Rename list','<input class="in" id="m1" maxlength="40" value="'+esc(l.n)+'">',function(){var v=($('m1').value||'').trim();if(!v){toast('Enter a list name');return false}
if(S.lists.some(function(x){return x!==l&&x.n.toLowerCase()==v.toLowerCase()})){toast('You already have a list with that name');return false}
l.n=v;touchList(l);renderList();toast('List renamed')},'Save')}
else if(a=='ldel'){var l=findList(+i);if(!l)return;
sheet('Delete list?','<p class="lnone">\u201C'+esc(l.n)+'\u201D will be deleted. This cannot be undone.</p>',function(){S.lists=S.lists.filter(function(x){return x!==l});save();var wasOpen=LV==l.id;if(wasOpen){LV=-1;back()}renderList();toast('List deleted')},'Delete')}
else if(a=='lirm'){closeM();var l=findList(LV);if(!l)return;l.items=l.items.filter(function(x){return String(x)!=String(i)});touchList(l);renderList();toast('Removed from list')}
else if(a=='lsearch'){var cl=findList(LV);if(cl&&cl.items.length>=MAXI)return toast('A list can hold up to '+MAXI+' items');showAdd()}
else if(a=='ladd1'){var l=findList(LV);if(!l)return;var has=l.items.some(function(x){return String(x)==String(i)});
if(has){l.items=l.items.filter(function(x){return String(x)!=String(i)});toast('Removed from list')}
else{if(l.items.length>=MAXI)return toast('A list can hold up to '+MAXI+' items');l.items.push(+i);toast('Added to list')}
touchList(l);renderAddRes();renderListScreen();renderList()}
else if(a=='lrow'){var a2=by(+i);if(!a2)return;$('modal').innerHTML='<div class="mb" data-a="mclose"><div class="mc glass" data-a="none"><h3>'+esc(a2.t)+'</h3><div class="mopt dng" data-a="lirm" data-i="'+i+'">Remove from list</div><div class="mr"><span class="b g" data-a="mclose">Close</span></div></div></div>'}
else if(a=='lpop'){var top=A.slice().sort(function(x,y){return y.r-x.r})[0];if(top)openInfo(top.id)}
else if(a=='hman'){HM=!HM;renderList()}
else if(a=='hrm'){if(S.cw)delete S.cw[i];save();renderList();if(typeof renderCW=='function')renderCW()}
else if(a=='hclear'){sheet('Clear history?','<p class="lnone">This removes all your watch history and Continue Watching.</p>',function(){S.cw={};save();HM=false;renderList();toast('History cleared')},'Clear')}
}
document.addEventListener('input',function(e){
if(e.target.id!='lnm')return;
var b=$('lmk');if(b)b.classList.toggle('dis',!e.target.value.trim());
});
document.addEventListener('keydown',function(e){if(e.key=='Enter'&&e.target.id=='lnm')listAct('lmk')});
document.addEventListener('input',function(e){if(e.target.id=='laq'){LAQ=e.target.value;renderAddRes()}});
/* drag a row by its handle to reorder the list */
document.addEventListener('pointerdown',function(e){
var h=e.target.closest&&e.target.closest('.lrh');if(!h)return;
var row=h.closest('.lir'),wrap=row.parentNode,l=findList(LV);if(!l)return;
e.preventDefault();
var rows=[].slice.call(wrap.children),from=rows.indexOf(row),rects=rows.map(function(r){var b=r.getBoundingClientRect();return {t:b.top,h:b.height}}),y0=e.clientY;
row.classList.add('drag');try{h.setPointerCapture(e.pointerId)}catch(x){}
function mv(ev){row.style.transform='translateY('+(ev.clientY-y0)+'px)'}
function up(ev){
h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);
var c=rects[from].t+rects[from].h/2+(ev.clientY-y0),to=0;
rects.forEach(function(r,k){if(k!=from&&r.t+r.h/2<c)to++});
row.classList.remove('drag');row.style.transform='';
if(to!=from){
var ids=rows.map(function(r){return r.dataset.i});var m=ids.splice(from,1)[0];ids.splice(to,0,m);
var rest=l.items.filter(function(x){return !by(+x)});
l.items=ids.map(function(x){return +x}).concat(rest);touchList(l);
}
renderListScreen();renderList();
}
h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
});
function pageInit(){try{var t=sessionStorage.getItem('kurosaw_lt');if(t){sessionStorage.removeItem('kurosaw_lt');LT=t}}catch(e){}renderList()}
