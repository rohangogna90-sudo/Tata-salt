/* Kurosaw - home.js
   Home page - its own code only. */
function renderHome(){
var hero=heroHTML();
$('p0').innerHTML='<div class="lg hmhd"><div class="lg-top"><img class="lg-logo" src="images/logo.png" alt="Kurosaw" data-a="tab" data-i="0"><div class="lg-pill"><span class="lg-ib" data-a="tab" data-i="2" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span><span class="lg-ib" data-a="tab" data-i="4" aria-label="Profile and settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></span></div></div></div><div class="slider"><div class="hs" id="hs">'+hero+'</div><div class="dots" id="dots">'+heroDots()+'</div></div>'
+'<div id="rows"></div><div id="hnews"></div>'+siteFoot();
var hs=$('hs');
hs.addEventListener('scroll',function(){var n=Math.round(hs.scrollLeft/hs.clientWidth);document.querySelectorAll('#dots i').forEach(function(d,j){d.classList.toggle('on',j===n)})});
setInterval(function(){var c=hs.children.length||1;hs.scrollTo({left:((Math.round(hs.scrollLeft/hs.clientWidth)+1)%c)*hs.clientWidth,behavior:'smooth'})},4500);
}
var R={tab:'all',page:1,rl:null},PS=8,NX=0;
var SC={sel:new Date()};SC.sel.setHours(0,0,0,0);
var MO=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],DY=['MON','TUE','WED','THU','FRI','SAT','SUN'];
function sameDay(a,b){return a.toDateString()==b.toDateString()}
function monday(d){var x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function renderSched(){
var e=$('sched');if(!e)return;
var today=new Date();today.setHours(0,0,0,0);
var diff=Math.round((monday(SC.sel)-monday(today))/6048e5);
var wt=[[-1,'Previous Week'],[0,'This Week'],[1,'Next Week']].map(function(w){return '<span data-a="sweek" data-i="'+w[0]+'" class="'+(diff==w[0]?'on':'')+'">'+w[1]+'</span>'}).join('');
var m=monday(SC.sel),strip='';
for(var k=0;k<7;k++){var d=new Date(m);d.setDate(m.getDate()+k);strip+='<div data-a="sdate" data-t="'+d.getTime()+'" class="'+(sameDay(d,SC.sel)?'on':'')+'"><small>'+MO[d.getMonth()]+' '+('0'+d.getDate()).slice(-2)+'</small>'+DY[k]+'</div>'}
var y=SC.sel.getFullYear(),mo=SC.sel.getMonth(),dim=new Date(y,mo+1,0).getDate(),grid='',off=(new Date(y,mo,1).getDay()+6)%7;
for(var z=0;z<off;z++)grid+='<span></span>';
for(var q=1;q<=dim;q++){var dd=new Date(y,mo,q);grid+='<span data-a="sdate" data-t="'+dd.getTime()+'" class="'+(sameDay(dd,SC.sel)?'on':'')+'">'+q+'</span>'}
var seed=SC.sel.getDate()+SC.sel.getMonth()*31;
var cards=['01:00 AM','08:00 AM','15:00 PM'].map(function(t,k){var a=A[(seed*3+k*5)%A.length];var ep=(seed+k)%a.e+1;return '<div class="sc"><b>'+t+'</b><div class="sn">'+esc(a.t)+'</div><span class="pbtn2" data-a="info" data-i="'+a.id+'">▶ episode '+ep+'</span></div>'}).join('');
e.innerHTML='<div class="rh"><div class="sh">Estimated Schedule</div><small class="now">Now: '+new Date().toLocaleString()+'</small></div><div class="cal"><div class="wt2">'+wt+'</div><div class="dstrip"><span data-a="sshift" data-i="-1">‹</span>'+strip+'<span data-a="sshift" data-i="1">›</span></div><div class="mgrid">'+grid+'</div></div><div class="scs">'+cards+'</div>';
}
var HERO=[{i:299,t:'Black Clover',s:'images/slider/s1.jpg'},{i:228,t:'The Remarried Empress',s:'images/slider/s2.jpg'},{i:455,t:'Overgeared',s:'images/slider/s3.jpg'},{i:263,t:'Guardian: The Lonely and Great God',s:'images/slider/s4.jpg'},{i:54,t:'Psyren',s:'images/slider/s5.jpg'},{i:338,t:'Rich Girl Caretaker',s:'images/slider/s6.jpg'}];
function heroHTML(){return HERO.map(function(h){var ok=h.i&&by(h.i);var wa=ok?'data-a="watch" data-i="'+h.i+'"':'data-a="none"';var fa=ok?'data-a="add" data-i="'+h.i+'"':'data-a="none"';var la=ok?'data-a="info" data-i="'+h.i+'"':'data-a="none"';return '<div class="hero"><div class="hc" role="img" aria-label="'+esc(h.t)+'" style="background-image:url('+h.s+');background-size:cover;background-position:center"></div><div class="hbt"><span class="hfav" '+fa+'>Favorite</span><span class="hwn" '+wa+'>&#9654; Watch now</span><span class="hlm" '+la+'>Learn more</span></div></div>'}).join('')}
function heroDots(){return HERO.map(function(x,k){return '<i'+(k==0?' class="on"':'')+'></i>'}).join('')}
function refreshHero(){var hs=$('hs');if(!hs)return;hs.innerHTML=heroHTML();$('dots').innerHTML=heroDots();hs.scrollLeft=0;syncAdd()}
/* ---------- Featured Collections ---------- */
var COLLS=[{t:'The Best<br>Mystical Anime',g:'Fantasy',n:'The Best Mystical Anime'},{t:'Top 20<br>Romance Anime',g:'Romance',n:'Top 20 Romance Anime',max:20},{t:'The Best<br>Classic Animes',g:'Adventure',n:'The Best Classic Animes'}];
function collList(c){var l=A.filter(function(a){return a.gs.indexOf(c.g)>=0&&a.p}).sort(function(a,b){return b.r-a.r});return c.max?l.slice(0,c.max):l}
function openColl(k){var c=COLLS[k];if(!c)return;var l=collList(c);
$('coll').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="cph"><h2>'+c.n+'</h2><div class="cps">'+l.length+' anime · '+c.g+'</div></div>'
+(l.length?'<div class="pgrid cpg">'+l.map(function(a){return card2(a)}).join('')+'</div>':'<div class="nvid2">No anime in this collection yet.</div>');
$('coll').scrollTop=0;openScreen('coll')}
/* Special For You: only these anime, in this order (ids from anime.json) */
var SPECIAL_IDS=[299,454,54,16,28,263,228,39,80,288,287,315];
/* ---------- Trending Now: exactly these titles, in this order (matched by title; missing ones are skipped) ---------- */
var TRENDING=['Overgeared','Classroom of the Elite','Psyren','Devils\' Crest','Dragon Ball Super: Beerus','The Exiled Heavy Knight Knows How to Game the System','The Detective Is Already Dead','The Iceblade Sorcerer Shall Rule the World','The Apothecary Diaries','High School DxD'];
function trendList(){
var nk=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'')};
return TRENDING.map(function(n){var k=nk(n);return A.filter(function(a){return nk(a.t)==k})[0]}).filter(Boolean);
}
/* ---------- Fandub row (below Trending Now): matched by title, missing ones are skipped ---------- */
var FANDUB=['Tokyo Revengers','Shikimori\'s Not Just a Cutie','The Dangers in My Heart','Black Clover','My Girlfriend\'s Friend','Rich Girl Caretaker','Wise Man\'s Grandchild','Charlotte','Miss Kuroitsu From the Monster Development Department','The Fragrant Flower Blooms with Dignity','The Eminence in Shadow'];
function fandubList(){
var nk=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'')};
return FANDUB.map(function(n){var k=nk(n);return A.filter(function(a){return nk(a.t)==k})[0]}).filter(Boolean);
}
function renderRows(){
var cs=function(l){return l.map(function(a){return card2(a)}).join('')};
var tr=trendList();if(!tr.length)tr=newest(14);
var colls=COLLS.map(function(c,ci){
var ps=collList(c).slice(0,3);
var fan=[0,1,2].map(function(k){var a=ps[k];return '<i class="c'+(k*2+1)+'"'+(a?' style="background-image:url('+esc(a.p)+');background-size:cover;background-position:center"':'')+'></i>'}).join('');
return '<div class="col2" data-a="coll" data-k="'+ci+'"><div>'+c.t+'</div><div class="fan">'+fan+'</div></div>';
}).join('');
$('rows').innerHTML='<section><div class="sh">Special For You</div><div class="row">'+cs(SPECIAL_IDS.map(by).filter(Boolean))+'</div></section>'
+'<section><div class="sh">Featured Collections</div><div class="row">'+colls+'</div></section>'
+'<section><div class="sh">Trending Now</div><div class="row">'+cs(tr.slice(0,14))+'</div></section>'
+'<section><div class="sh">Fandub</div><div class="row">'+cs(fandubList())+'</div></section>'
+'<section id="cw"></section>'
+'<section><div class="sh">Most Popular</div><div class="pgrid">'+cs(topRated(12))+'</div></section>';
renderCW();
}

function renderPlats(){var e=$('plats');if(!e)return;e.innerHTML='<section><div class="sh">Studios &amp; Platforms</div><div class="row">'+PLATFORMS.map(function(p){return '<div class="tile '+p.id+'" data-a="plat" data-p="'+p.id+'">'+platBrand(p.id)+'</div>'}).join('')+'</div></section>'}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-a=plat]');if(t)location.href='platform.html?p='+t.dataset.p});
function pageInit(){renderHome();renderRows();renderHomeNews();renderSched();fetchNews();if(location.hash=='#sched')setTimeout(function(){var e=$('sched');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},450)}

/* ---------- Continue Watching (below Trending Now) ---------- */
function renderCW(){
var e=$('cw');if(!e)return;
var items=Object.keys(S.cw||{}).map(function(k){var a=by(+k);return a?{a:a,c:S.cw[k]}:null}).filter(Boolean)
.sort(function(x,y){return (y.c.t||0)-(x.c.t||0)}).slice(0,12);
var cards=items.map(function(o){
var a=o.a,n=cwNext(o.c,a);if(!n)return '';
var se=a.seasons[n.s],ep=se.eps[n.e];if(!ep)return '';
var left=Math.max(1,Math.round((EPL-n.p)/60)),pc=Math.max(2,Math.min(100,Math.round(n.p/EPL*100)));
var img=a.s||a.p,bg=img?' style="background-image:url('+esc(img)+')"':'';
var lbl=(a.seasons.length>1?'S'+se.n+' · ':'')+'Episode '+ep.n;
return '<div class="cwc" data-a="watch" data-i="'+a.id+'" data-s="'+n.s+'" data-e="'+n.e+'"'+bg+'>'
+'<div class="cwd" data-a="cwmenu" data-i="'+a.id+'"><i></i><i></i><i></i></div>'
+'<div class="cwb"><div class="cwpl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>'
+'<div class="cwt"><b>'+esc(a.t)+'</b><small>'+esc(lbl)+'</small></div><span class="cwm">'+left+'m left</span></div>'
+'<div class="cwp"><i style="width:'+pc+'%"></i></div></div>';
}).join('');
e.innerHTML='<div class="sh">Continue Watching</div><div class="row">'+(cards||'<div class="cwe">Nothing here yet. Start watching an anime and it will show up here so you can continue.</div>')+'</div>';
}
