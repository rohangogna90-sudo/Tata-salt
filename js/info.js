/* info.html: shows your original info screen for ?id= */
function pageInit(){
var id=+new URLSearchParams(location.search).get('id');
if(!by(id)){location.replace('index.html');return}
showInfo(id);
stack.length=0; /* so the back button returns to the previous page */
document.title=by(id).t+' - Kurosaw';
}
