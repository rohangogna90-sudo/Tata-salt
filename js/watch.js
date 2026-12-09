/* watch.html: opens the player screen for ?id= (optional &s=season index, &e=episode index) */
function pageInit(){
var q=new URLSearchParams(location.search),id=+q.get('id');
if(!by(id)){location.replace('index.html');return}
showWatch(id,+q.get('e')||0,+q.get('s')||0);
stack.length=0; /* so the back button returns to the previous page */
document.title=by(id).t+' - Kurosaw';
}
