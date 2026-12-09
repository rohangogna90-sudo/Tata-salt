/* Kurosaw - search.js
   Search page - its own code only. */
/* ---- Search API ---- */
var AI=[],AQ=0,apiWarned=false;
var SQ={q:'',loading:false,t:0};
S.recent=S.recent||[];
function saveRecent(q){q=(q||'').trim();if(q.length<2)return;S.recent=[q].concat((S.recent||[]).filter(function(x){return x.toLowerCase()!=q.toLowerCase()})).slice(0,8);save()}
function renderSrchScreen(){
SQ.q='';SQ.loading=false;SV.s=SV.m=0;AI=[];
$('srch').innerHTML='<div class="sbar open"><svg viewBox="0 0 24 24" data-a="back"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><input id="sq" placeholder="Search" autocomplete="off"><svg viewBox="0 0 24 24" data-a="sqclear"><path d="M6 6l12 12M18 6L6 18"/></svg></div><div id="sres"></div>';
renderSrchRes();
}
$('app').addEventListener('input',function(e){
if(e.target.id!='sq')return;
SQ.q=e.target.value;AI=[];SQ.err='';SV.s=SV.m=0;clearTimeout(SQ.t);
if(!SQ.q.trim()){SQ.loading=false;renderSrchRes();return}
SQ.loading=true;renderSrchRes();
SQ.t=setTimeout(function(){SQ.loading=false;renderSrchRes()},500);
});
$('app').addEventListener('keydown',function(e){if(e.target.id=='sq'&&e.key=='Enter'){saveRecent(SQ.q);e.target.blur()}});
function srchTrigger(q){var i=$('sq');if(i)i.value=q;SQ.q=q;AI=[];SV.s=SV.m=0;SQ.loading=true;renderSrchRes();clearTimeout(SQ.t);SQ.t=setTimeout(function(){SQ.loading=false;renderSrchRes()},400)}
var SV={s:0,m:0};
function ssec(title,list,key){
var more=key&&list.length>5&&!SV[key];
return '<div class="ssh"><span>'+title+'</span>'+(more?'<span class="va" data-a="vall" data-k="'+key+'">View All</span>':'')+'</div>'+(key&&!SV[key]?list.slice(0,5):list).map(srow).join('');
}
/* ---------- Genre page (opens when a Search tile is tapped) ---------- */
var GN=24,GCUR='',GIMG={Fantasy:1,Action:2,Comedy:3,Adventure:4,Drama:5,Romance:6,'K-Drama':7,Supernatural:8,'*':9};
function openGenre(g,keep){
if(!keep)GN=24;GCUR=g;
var all=g=='*',l=A.filter(function(a){return a.p&&(all||a.gs.indexOf(g)>=0)}).sort(function(a,b){return b.r-a.r});
var nm=all?'All Anime':g,im=GIMG[g]?'images/genres/g'+GIMG[g]+'.jpg':'';
$('coll').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="cph gph"'+(im?' style="background-image:linear-gradient(rgba(var(--pgbg-rgb,14,14,16),.35),var(--pgbg,#0e0e10)),url('+im+')"':'')+'><h2>'+esc(nm)+'</h2><div class="cps">'+l.length+' anime'+(all?'':' · '+esc(g))+'</div></div>'
+(l.length?'<div class="pgrid cpg">'+l.slice(0,GN).map(function(a){return card2(a)}).join('')+'</div>'+(l.length>GN?'<div class="more" data-a="gmore">Load more ('+(l.length-GN)+' left)</div>':''):'<div class="nvid2">No anime in this genre yet.</div>');
if(!keep)$('coll').scrollTop=0;
openScreen('coll')}
var SXG=['Fantasy','Action','Comedy','Adventure','Drama','Romance','K-Drama','Supernatural'];
S.t=S.t||'All';
function sxCard(a){return '<div class="sxp c'+a.c+'" data-a="info" data-i="'+a.id+'" role="button" aria-label="'+esc(a.t)+'"'+(a.p?' style="background-image:url('+esc(a.p)+')"':'')+'></div>'}
function sxMenu(){
var m=$('sxm');if(!m)return;
function it(k,v,on){return '<div data-sx="'+k+'" data-v="'+esc(v)+'"'+(on?' class="sel"':'')+'>'+esc(v=='*'?'All genres':v)+'</div>'}
m.innerHTML='<h6>TYPE</h6>'+['All','Series','Movie'].map(function(v){return it('t',v,S.t==v&&!S.g)}).join('')+'<h6>GENRE</h6>'+SXG.map(function(v){return it('g',v,S.g==v)}).join('');
}
/* ---------- Search results: Top result + More like this (shown while typing) ---------- */
var SXT=0,SXL=[],SXC='#sp',SXO=null;
/* No "Load more" button: the next 20 anime are added automatically while you scroll down, on the same page */
function sxWatch(){
if(SXO){SXO.disconnect();SXO=null}
var e=$('sxend');if(!e||!window.IntersectionObserver)return;
SXO=new IntersectionObserver(function(en){if(en[0]&&en[0].isIntersecting)sxNext()},{rootMargin:'700px 0px'});
SXO.observe(e);
}
function sxNext(){
var c=document.querySelector(SXC),e=$('sxend');if(!c||!e)return;
var from=SN;SN+=20;
var h=SXL.slice(from,SN).map(sxCard).join('');
if(c.contains(e))e.insertAdjacentHTML('beforebegin',h);else c.insertAdjacentHTML('beforeend',h);
if(SN>=SXL.length){e.remove();if(SXO){SXO.disconnect();SXO=null}}
else if(SXO){SXO.unobserve(e);SXO.observe(e)}
}
function sxStatus(a){var st=String(a.status||'').toLowerCase();return st=='ongoing'?'Airing':(st?a.status:'')}
function sxMeta(a){
var m=[];
m.push(a.type=='movie'?'Movie':(a.e||1)+((a.e||1)==1?' episode':' episodes'));
var st=sxStatus(a);if(st)m.push(st);
var s=m.join(' \u00b7 ');
if(a.r>0)s+=' \u2022 '+a.r+' \u2605';
return s;
}
function sxResults(L){
var top=L[0],seen={};seen[top.id]=1;
var more=L.slice(1);
var list=more,shown=list.slice(0,SN);SXL=list;SXC='.sxmg';
return '<div class="sxr">'
+'<div class="sxh">TOP RESULT</div>'
+'<div class="sxtop"><div class="sxtp c'+top.c+'" data-a="info" data-i="'+top.id+'" role="button" aria-label="'+esc(top.t)+'"'+(top.p?' style="background-image:url('+esc(top.p)+')"':'')+'></div>'
+'<div class="sxti" data-a="info" data-i="'+top.id+'"><b>'+esc(top.t)+'</b>'+(top.y?'<span class="sxy">'+esc(top.y)+'</span>':'')+'<span class="sxmt">'+esc(sxMeta(top))+'</span></div></div>'
+'<div class="sxgo" data-a="watch" data-i="'+top.id+'" role="button"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>Start watching</div>'
+(shown.length?'<div class="sxh sxh2">MORE RESULTS</div><div class="sxmg">'+shown.map(sxCard).join('')+'</div>'+(list.length>SN?'<div class="sxend" id="sxend"></div>':''):'')
+'</div>';
}
function sxSkel(){
var sp=$('sp');if(!sp)return;
var t=$('sxt');if(t)t.style.display='none';
sp.innerHTML='<div class="sxr sxk"><div class="sxh sxkb" style="width:120px;height:14px"></div><div class="sxtop"><div class="sxtp sxkb"></div><div class="sxti"><i class="sxkb" style="width:70%;height:22px"></i><i class="sxkb" style="width:30%;height:16px"></i><i class="sxkb" style="width:55%;height:14px"></i></div></div><div class="sxgo sxkb"></div><div class="sxmg" style="margin-top:34px"><div class="sxp sxkb"></div><div class="sxp sxkb"></div><div class="sxp sxkb"></div></div></div>';
}
function srchSoon(){
clearTimeout(SXT);
var bar=document.querySelector('.sxbar');if(bar)bar.classList.toggle('has',!!(S.q||'').length);
if(!(S.q||'').trim()){renderSearch();return}
sxSkel();SXT=setTimeout(renderSearch,380);
}
function renderSearch(){
var q=(S.q||'').trim().toLowerCase();
var L=A.filter(function(a){
if(S.g&&a.gs.indexOf(S.g)<0)return false;
if(S.t=='Series'&&a.type=='movie')return false;
if(S.t=='Movie'&&a.type!='movie')return false;
return !q||a.t.toLowerCase().indexOf(q)>=0||(a.alt||'').indexOf(q)>=0});
if(!q)L=L.slice().sort(function(a,b){return (b.r||0)-(a.r||0)});
else L.sort(function(a,b){return (a.t.toLowerCase().indexOf(q)==0?0:1)-(b.t.toLowerCase().indexOf(q)==0?0:1)});
var sp=$('sp');
if(sp){
if(q&&L.length)sp.innerHTML=sxResults(L);
else{SXL=L;SXC='#sp';sp.innerHTML=L.length?L.slice(0,SN).map(sxCard).join('')+(L.length>SN?'<div class="sxend" id="sxend"></div>':''):'<div class="empty" style="grid-column:1/-1">No anime found</div>'}
sxWatch();
}
var t=$('sxt');if(t){t.textContent=S.g?S.g.toUpperCase():(S.t=='Series'?'SERIES':(S.t=='Movie'?'MOVIES':'TRENDING NOW'));t.style.display=q?'none':''}
var ft=$('sxft');if(ft)ft.textContent=S.g||S.t;
var bar=document.querySelector('.sxbar');if(bar)bar.classList.toggle('has',!!(S.q||'').length);
sxMenu();
}
(function(){
var f=$('sxf'),m=$('sxm');if(!f||!m)return;
f.addEventListener('click',function(e){e.stopPropagation();m.classList.toggle('on')});
m.addEventListener('click',function(e){
var d=e.target.closest('[data-sx]');if(!d)return;e.stopPropagation();
if(d.dataset.sx=='t'){S.t=d.dataset.v;S.g=''}else{S.g=S.g==d.dataset.v?'':d.dataset.v;if(S.g)S.t='All'}
SN=20;m.classList.remove('on');renderSearch();
var pg=$('p2');if(pg)pg.scrollTop=0;
});
document.addEventListener('click',function(e){if(!e.target.closest('#sxm'))m.classList.remove('on')});
$('sxx').addEventListener('click',function(){clearTimeout(SXT);S.q='';$('q').value='';SN=20;renderSearch();$('q').focus()});
$('q').addEventListener('keydown',function(e){if(e.key=='Enter'){saveRecent(S.q);clearTimeout(SXT);renderSearch();this.blur()}});
})();
function srow(a){
var ser=a.type!='movie',sn=a.sn||1;
var meta=ser?sn+(sn>1?' Seasons, ':' Season, ')+a.e+' Episodes':'Movie';
return '<div class="sr" data-a="sinfo" data-i="'+a.id+'"><div class="sth c'+a.c+'"'+(a.s?ps2(a.s):ps(a))+'></div><div class="sin"><b>'+esc(a.t)+'</b><div class="smeta">'+meta+'</div><div class="skind"><span class="sty">'+(ser?'Series':'Movie')+'</span><span>◆ '+lang(a)+'</span></div></div><div class="d3" data-a="more" data-i="'+a.id+'"><i></i><i></i><i></i></div></div>';
}
function renderSrchRes(){
var box=$('sres');if(!box)return;
var raw=SQ.q.trim(),q=raw.toLowerCase();
if(!q){
var R=S.recent||[];
box.innerHTML=R.length?'<div class="rsh"><b>Recent Searches</b><span class="va" data-a="rclear">Clear</span></div>'+R.map(function(t,k){return '<div class="rsi"><span data-a="rpick" data-i="'+k+'">'+esc(t)+'</span><svg viewBox="0 0 24 24" data-a="rdel" data-i="'+k+'"><path d="M6 6l12 12M18 6L6 18"/></svg></div>'}).join(''):'<div class="empty">Search for anime by title.</div>';
return;
}
if(SQ.loading){box.innerHTML='<div class="spin"></div>';return}
var L=A.filter(function(a){return a.t.toLowerCase().indexOf(q)>=0||a.alt.indexOf(q)>=0});
L.sort(function(a,b){return (a.t.toLowerCase().indexOf(q)==0?0:1)-(b.t.toLowerCase().indexOf(q)==0?0:1)});
if(!L.length){box.innerHTML='<div class="empty">No results for "'+esc(raw)+'"</div>';return}
var ser=L.filter(function(a){return a.type!='movie'}),mov=L.filter(function(a){return a.type=='movie'});
box.innerHTML=ssec('Top Results',L.slice(0,3))+(ser.length?ssec('Series',ser,'s'):'')+(mov.length?ssec('Movies',mov,'m'):'');
}
if($('q'))$('q').addEventListener('input',function(){S.q=this.value;SN=20;srchSoon()});

function pageInit(){SN=20;renderSearch()}
