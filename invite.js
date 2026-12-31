import {config} from './config.js';
const $=id=>document.getElementById(id), token=new URLSearchParams(location.search).get('i') || new URLSearchParams(location.search).get('token');
const demo=new URLSearchParams(location.search).has('demo'); let guest;
async function rpc(name,body){const r=await fetch(`${config.url}/rest/v1/rpc/${name}`,{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw Error('No se pudo completar la operación.');return r.json()}
$('waze').href='https://www.waze.com/ul?q=Los%20Cebollines%20zona%209%20Guatemala';
function fiesta(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate)return;
 const layer=document.createElement('div');
 layer.setAttribute('aria-hidden','true');
 Object.assign(layer.style,{position:'fixed',inset:'0',pointerEvents:'none',overflow:'hidden',zIndex:'9999'});
 document.body.append(layer);
 const rect=$('unseal').getBoundingClientRect(), colors=['#852c38','#355a43','#c58b30','#b85d39','#f1d7a0'];
 for(let i=0;i<85;i++){
  const p=document.createElement('span'), angle=Math.random()*Math.PI*2, distance=100+Math.random()*Math.min(innerWidth,600), x=Math.cos(angle)*distance, y=-100-Math.random()*innerHeight*.65, spin=Math.random()*1000-500;
  Object.assign(p.style,{position:'absolute',left:rect.left+rect.width/2+'px',top:rect.top+rect.height*.35+'px',width:8+Math.random()*9+'px',height:12+Math.random()*10+'px',background:colors[i%colors.length],borderRadius:i%3===0?'50%':'2px'});
  layer.append(p);
  p.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:'translate('+x*.65+'px,'+y+'px) rotate('+spin*.5+'deg)',opacity:1,offset:.32},{transform:'translate('+x+'px,'+innerHeight+'px) rotate('+spin+'deg)',opacity:0}],{duration:1900+Math.random()*1000,easing:'cubic-bezier(.15,.65,.45,1)',fill:'forwards'});
 }
 setTimeout(()=>layer.remove(),3000);
}
function reveal(){ fiesta(); $('unseal').classList.add('opening'); $('unseal').disabled=true; $('unseal2').disabled=true; setTimeout(()=>{ $('unseal').hidden=true; $('unseal2').hidden=true; $('welcome').hidden=false; $('welcome').classList.add('reveal'); $('welcome').focus(); },matchMedia('(prefers-reduced-motion: reduce)').matches?0:850); }
$('continue-invitation').onclick=()=>{ $('intro').hidden=true; $('invitation').hidden=false; $('invitation').classList.add('reveal'); window.scrollTo(0,0); };
$('unseal').onclick=$('unseal2').onclick=reveal;
function tick(){const d=Math.max(0,Math.floor((new Date('2027-02-06T18:00:00-06:00').getTime()-Date.now())/1000));const values=[Math.floor(d/86400),Math.floor(d/3600)%24,Math.floor(d/60)%60,d%60];values.forEach((v,i)=>{const el=$('count-'+i);const next=String(v).padStart(2,'0');if(el.textContent!==next)el.textContent=next;});$('count-finished').hidden=d!==0;}tick();setInterval(tick,1000);
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('section-arrive');observer.unobserve(entry.target);}}},{threshold:0.12});document.querySelectorAll('#invitation section:not(#rsvp)').forEach(el=>observer.observe(el));}
function showReceipt(response,count){$('form').hidden=true;$('rsvp-receipt').hidden=false;$('receipt-title').textContent=`¡Gracias, ${guest.name}!`;$('receipt-text').textContent=response==='yes'?`Nos alegra celebrar contigo. Asistentes confirmados: ${count}.`:'Gracias por avisarnos. Te tendremos presente con mucho cariño.';if(demo)$('receipt-text').textContent+=' (Demostración: no se guardó la respuesta.)';$('rsvp-guest').textContent=`Lugares reservados: ${guest.seats}`;}
$('edit-rsvp').onclick=()=>{$('rsvp-receipt').hidden=true;$('form').hidden=false;$('answer').focus();};
function open(){if(!guest){$('status').textContent='Abre tu enlace personalizado para confirmar.';return}$('rsvp').hidden=false;$('rsvp-guest').textContent=`${guest.name} · Lugares reservados: ${guest.seats}`;$('rsvp').scrollIntoView({behavior:'smooth'})};$('open').onclick=$('open2').onclick=open;
$('answer').onchange=()=>{$('quantity').hidden=$('answer').value==='no'};
try{guest=demo?{name:'Mely (demostración)',seats:3}:token?await rpc('get_invitation',{p_token:token}):null;if(guest){$('welcome-name').textContent=`¡Hola, ${guest.name}!`;$('welcome-seats').textContent=guest.seats===1?'Hemos reservado un lugar para ti.':`Hemos reservado ${guest.seats} lugares para ti y tus acompañantes.`;$('greeting').textContent=`¡Hola, ${guest.name}!`;$('seats').textContent=`Hemos reservado ${guest.seats} lugar(es) para ti.`;for(let i=1;i<=guest.seats;i++)$('number').add(new Option(i,i));$('number').value=guest.seats;if(guest.response){$('answer').value=guest.response;$('number').value=guest.attending||guest.seats;$('message').value=guest.message||'';$('answer').onchange();showReceipt(guest.response,guest.attending||0)}}else $('status').textContent='Invitación sin código válido.'}catch(e){$('status').textContent=e.message}
$('form').onsubmit=async e=>{e.preventDefault();if(!guest)return;const count=$('answer').value==='yes'?Number($('number').value):0;if($('answer').value==='yes'&&(!Number.isInteger(count)||count<1||count>Number(guest.seats))){$('status').textContent='Selecciona una cantidad válida de asistentes.';return;}$('submit').disabled=true;try{if(!demo)await rpc('save_rsvp',{p_token:token,p_response:$('answer').value,p_attending:$('answer').value==='yes'?Number($('number').value):0,p_message:$('message').value});$('status').textContent=demo?'Demostración: no se guardó ninguna respuesta.':'¡Gracias! Tu respuesta ha sido registrada.';showReceipt($('answer').value,count)}catch(e){$('status').textContent=e.message}finally{$('submit').disabled=false}};
