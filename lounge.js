/* Kurosaw - lounge.js
   Lounge page: resume hero, Continue watching, saved list, Watch history link and a "Can't decide?" random picker. */
function lgI(p,c){return '<svg viewBox="0 0 24 24" class="'+(c||'')+'">'+p+'</svg>'}
var LI={
play:'<path d="M7 4.5v15l12-7.5z"/>',
mark:'<path d="M6 3h12v18l-6-5-6 5z"/>',
spark:'<path d="M11 3l1.9 5.6L18.5 10.5 12.9 12.4 11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"/><path d="M19 3v4M17 5h4M19 16v4M17 18h4"/>',
his:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
dice:'<rect x="3" y="9" width="12" height="12" rx="3"/><path d="M7 13.5h.01M11 17.5h.01M7 17.5h.01"/><path d="M12.5 4.5l3.8-1.6 4.7 4.6-2.2 4.5"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
chv:'<path d="M9 6l6 6-6 6"/>',
srch:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
tg:'<path d="M21.5 4.3 2.9 11.5c-.9.4-.9 1.2-.2 1.4l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.9 5.7c.3-1.3-.5-1.8-1.4-1.4zM8.6 13.7l9.6-6c.5-.3.9-.1.5.2l-7.9 7.1-.3 3.3z"/>',
dc:'<path d="M19.3 5.4A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.4C2 9.3 1.3 13.1 1.6 16.8a16.7 16.7 0 0 0 5 2.5l1.1-1.7c-.6-.2-1.2-.5-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.7 16.7 0 0 0 5-2.5c.4-4.3-.7-8.1-3.1-11.4zM8.7 14.6c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/>'
};
var LG={st:'ready',cur:null,busy:false};
function lgTime(){var h=new Date().getHours();return h<12?'GOOD MORNING':h<18?'GOOD AFTERNOON':'GOOD EVENING'}
function lgKind(a){return a.e==1?'Movie':'Series'}
function lgCW(){
return Object.keys(S.cw||{}).map(function(k){var a=by(+k);if(!a)return null;var n=cwNext(S.cw[k],a);if(!n)return null;var se=a.seasons[n.s],ep=se&&se.eps[n.e];if(!ep)return null;return {a:a,c:S.cw[k],n:n,se:se,ep:ep}}).filter(Boolean).sort(function(x,y){return (y.c.t||0)-(x.c.t||0)}).slice(0,12);
}
function lgSaved(){return Object.keys(S.list||{}).map(function(k){return by(+k)}).filter(Boolean)}
function lgPool(){
var seen={},out=[];
function add(a){if(a&&!seen[a.id]){seen[a.id]=1;out.push(a)}}
lgCW().forEach(function(o){add(o.a)});lgSaved().forEach(add);
if(out.length<6)topRated(24).forEach(add);
return out;
}
function lgHero(cw){
var o=cw[0],a=o?o.a:topRated(1)[0];if(!a)return '';
var btn=o?'<div class="lg-btn lg-white" data-a="watch" data-i="'+a.id+'" data-s="'+o.n.s+'" data-e="'+o.n.e+'">'+lgI(LI.play,'fill')+'Resume</div>':'<div class="lg-btn lg-white" data-a="watch" data-i="'+a.id+'" data-s="0" data-e="0">'+lgI(LI.play,'fill')+'Watch now</div>';
var hi=a.s||a.p;
return '<div class="lg-hero'+(hi?' hi':'')+'"'+(hi?' style="--hi:url('+esc(hi)+')"':'')+'><small>'+lgTime()+'</small><b>'+esc(a.t)+'</b><span>'+lgKind(a)+'</span>'+btn+'</div>';
}
function lgSec(icon,title,sub,right){
return '<div class="lg-sh"><div class="lg-st">'+lgI(LI[icon],'lg-red')+'<h2>'+title+'</h2></div><div class="lg-sub">'+sub+'</div>'+(right||'')+'</div>';
}
function lgCont(cw){
var cards=cw.map(function(o){
var a=o.a,img=a.s||a.p,left=Math.max(1,Math.round((EPL-o.n.p)/60));
return '<div class="lg-cw" data-a="watch" data-i="'+a.id+'" data-s="'+o.n.s+'" data-e="'+o.n.e+'"><div class="lg-cwi"'+(img?' style="background-image:url('+esc(img)+')"':'')+'><span class="lg-x" data-a="lg_rm" data-i="'+a.id+'" aria-label="Remove">'+lgI(LI.x)+'</span></div><b>S'+o.se.n+' · E'+o.ep.n+'</b>'+(o.n.p>0?'<small>'+left+'m left</small>':'')+'</div>';
}).join('');
return lgSec('play','Continue watching','Pick up exactly where you left off.')+(cards?'<div class="lg-row">'+cards+'</div>':'<div class="lg-empty">Nothing here yet. Start an anime and it will show up here.</div>');
}
function lgSavedHTML(){
var l=lgSaved(),n=l.length;
var head=lgSec('mark','Your saved list',n+' saved title'+(n==1?'':'s'),'<span class="lg-open" data-a="tab" data-i="1">Open full list'+lgI(LI.chv)+'</span>');
var cards=l.slice(0,12).map(function(a){return '<div class="lg-pst" data-a="info" data-i="'+a.id+'" role="button" aria-label="'+esc(a.t)+'"><div class="lg-pi c'+a.c+'"'+(a.p?' style="background-image:url('+esc(a.p)+')"':'')+'></div></div>'}).join('');
return head+(cards?'<div class="lg-row lg-rowp">'+cards+'</div>':'<div class="lg-empty">Nothing saved yet. Add anime to My List and they show up here.</div>');
}
function lgSpinHTML(){
var a=LG.cur,st=LG.st,img=a&&st!='ready'?(a.s||a.p):'';
var lab=st=='spin'?'SHUFFLING':st=='done'?"TONIGHT'S PICK":'READY TO SPIN';
var btns=st=='spin'?'<div class="lg-btn lg-red-b lg-dim"><i class="lg-spn"></i>Spinning…</div>'
:st=='done'?'<div class="lg-btn lg-red-b" data-a="lg_spin">'+lgI(LI.dice)+'Spin again</div><div class="lg-btn lg-white" data-a="watch" data-i="'+a.id+'" data-s="'+lgNext(a).s+'" data-e="'+lgNext(a).e+'">'+lgI(LI.play,'fill')+'Watch now</div>'
:'<div class="lg-btn lg-red-b" data-a="lg_spin">'+lgI(LI.dice)+'Pick random</div>';
return '<div class="lg-pick"><div class="lg-pimg"'+(img?' style="background-image:url('+esc(img)+')"':'')+'>'+(img?'':lgI(LI.spark,'lg-ph'))+'</div><div class="lg-pbody"><small>'+lab+'</small><b>'+(a?esc(a.t):'')+'</b><span>'+(a?lgKind(a):'')+'</span>'+btns+'</div></div>';
}
function lgNext(a){var c=(S.cw||{})[a.id],n=c&&cwNext(c,a);return n?{s:n.s,e:n.e}:{s:0,e:0}}
function renderSpin(){var e=$('lgspin');if(e)e.innerHTML=lgSpinHTML()}
function lgSpin(){
if(LG.busy)return;var pool=lgPool();if(!pool.length)return toast('Nothing to pick from yet');
LG.busy=true;LG.st='spin';var i=0,steps=14,last=LG.cur&&LG.cur.id;
(function step(){
var a,tries=0;do{a=pool[Math.floor(Math.random()*pool.length)];tries++}while(pool.length>1&&a.id==last&&tries<8);
last=a.id;LG.cur=a;
if(++i>=steps){LG.st='done';LG.busy=false;renderSpin();return}
renderSpin();setTimeout(step,70+i*i*1.6);
})();
}
function renderLounge(){
var cw=lgCW();
$('p3').innerHTML='<div class="lg"><div class="lg-top"><img class="lg-logo" src="images/logo.png" alt="Kurosaw" data-a="tab" data-i="0"><div class="lg-pill"><span class="lg-ib" data-a="tab" data-i="2" aria-label="Search">'+lgI(LI.srch)+'</span><span class="lg-ib" data-a="tab" data-i="4" aria-label="Profile and settings">'+lgI(LI.gear)+'</span></div></div>'
+'<div class="lg-in">'+lgHero(cw)+lgCont(cw)+lgSavedHTML()
+'<div class="lg-his" data-a="lg_hist"><span class="lg-hi">'+lgI(LI.his)+'</span><div><b>Watch history</b><small>Every anime and episode you\'ve watched</small></div>'+lgI(LI.chv,'lg-hc')+'</div></div>'
+'<div class="lg-line"></div><div class="lg-in">'+lgSec('spark',"Can't decide?",'Spin a random pick from your progress and saved list.')
+'<div id="lgspin">'+'</div></div>'
+'<div class="lg-line lg-l2"></div><div class="lg-foot"><div class="lg-fl"><img src="images/logo.png" alt="Kurosaw"><span class="lg-fd"></span><span class="lg-so" data-a="flink">'+lgI(LI.tg)+'</span><span class="lg-so" data-a="flink">'+lgI(LI.dc)+'</span></div><p>Anime — discover what to watch without the clutter.</p></div></div>';
if(!LG.cur){var p=lgPool();LG.cur=cw[0]?cw[0].a:p[0]||null}
renderSpin();
}
document.addEventListener('click',function(e){
var t=e.target.closest&&e.target.closest('[data-a^=lg_]');if(!t)return;
var a=t.dataset.a,i=+t.dataset.i;
if(a=='lg_rm'){if(S.cw)delete S.cw[i];save();renderLounge();toast('Removed from Continue Watching')}
else if(a=='lg_spin')lgSpin();
else if(a=='lg_hist'){try{sessionStorage.setItem('kurosaw_lt','hist')}catch(x){}location.href='mylist.html'}
});
function pageInit(){renderLounge()}
