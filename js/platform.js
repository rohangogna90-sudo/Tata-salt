/* Kurosaw - platform.js
   Platform page: shows our titles for the platform chosen on Home (platform.html?p=netflix). */
var PN=24;
function platId(){var m=/[?&]p=([\w-]+)/.exec(location.search);return m?m[1]:''}
function renderPlat(){
 var id=platId(),p=PLATFORMS.filter(function(x){return x.id==id})[0];
 if(!p){location.replace('index.html');return}
 var L=platItems(id);
 document.title=p.name+' - Kurosaw';
 $('plat').innerHTML='<div class="bk glass" data-a="back">‹</div><div class="ptop"><div class="tile big '+p.id+'">'+platBrand(p.id)+'</div><div class="pcount">'+L.length+' title'+(L.length==1?'':'s')+' on Kurosaw</div></div>'
 +'<div class="grid">'+(L.length?L.slice(0,PN).map(function(a){return card2(a)}).join('')+(L.length>PN?'<div class="more" data-a="pmore" style="grid-column:1/3">Load more ('+(L.length-PN)+' left)</div>':''):'<div class="empty" style="grid-column:1/3">No titles here yet</div>')+'</div>';
}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-a=pmore]');if(t){PN+=24;renderPlat()}});
function pageInit(){renderPlat()}
