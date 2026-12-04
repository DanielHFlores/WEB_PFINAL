"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=d=>Array.isArray(d)?d:(d.data||d.items||d.asignaturas||d.ofertas||[]);
const uid=o=>typeof o==='object'?o?._id:o;
const label=a=>a?`${a.clave} · ${a.nombre}`:'Asignatura no disponible';
function session(page,admin=false){const u=getCurrentUser();if(!u||!getToken()||(admin?u.tipoUsuario!=='administrador':u.tipoUsuario!=='estudiante')){location.replace('/index.html');return null;}renderNavbar(page);return u;}
function notice(msg,ok=false){$('notice').className='alert '+(ok?'alert-success':'alert-danger');$('notice').textContent=msg;}
const safe=fn=>async(...args)=>{try{await fn(...args);}catch(e){notice(e.message);}};
const write=(url,method,body)=>apiFetch(url,{method,...(body?{body:JSON.stringify(body)}:{})});
function options(a){return a.map(x=>`<option value="${esc(x._id)}">${esc(label(x))}</option>`).join('');}
