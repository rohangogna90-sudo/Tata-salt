/* Kurosaw - news.js
   News page - its own code only. */
function renderNews(){
var adm=S.user&&S.user.admin;
var form=adm?'<div class="admin glass"><b>Admin — Post news</b><input class="in" id="nt" placeholder="Title"><input class="in" id="nb" placeholder="Write the article..."><span class="b" data-a="pub">Publish</span></div>':'<div class="note glass">Only admins can post news.</div>';
var items=S.news.map(function(n,k){return '<div class="news glass"><div class="p c'+n.c+'"></div><div style="flex:1;min-width:0"><b>'+esc(n.t)+'</b><div class="d">'+esc(n.b)+'</div><small>Admin · '+esc(n.w)+'</small></div>'+(adm?'<span class="x" data-a="del" data-i="'+k+'">✕</span>':'')+'</div>'}).join('');
items=NEWS.slice(0,40).map(ncard2).join('')+items;
$('news').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="ch">News</div><div style="padding-top:14px">'+form+items+'</div>';renderHomeNews();
}

function pageInit(){renderNews();fetchNews()}
