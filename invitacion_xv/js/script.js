var WA=(window.XV&&XV.WA)||'',SU=(window.XV&&XV.SCRIPT_URL)||'';
var sp=document.getElementById('sp'),opened=0;
function op(){if(opened)return;opened=1;sp.classList.add('open');document.getElementById('bx').classList.add('open');setTimeout(function(){sp.classList.add('out');document.body.classList.remove('lock')},2600);setTimeout(function(){sp.style.display='none'},3800);setTimeout(function(){document.getElementById('ci').classList.add('play')},2500)}
document.getElementById('seal').onclick=op;sp.onclick=op;
var fx=document.getElementById('fx'),i,e;
for(i=0;i<20;i++){e=document.createElement('div');e.className='p';e.style.left=Math.random()*100+'%';e.style.setProperty('--dx',(Math.random()*120-60)+'px');e.style.setProperty('--r',Math.random()*720+'deg');e.style.animationDuration=(7+Math.random()*7)+'s';e.style.animationDelay=(-Math.random()*12)+'s';fx.appendChild(e)}
for(i=0;i<24;i++){e=document.createElement('div');e.className='s2';e.style.left=Math.random()*100+'%';e.style.top=Math.random()*100+'%';e.style.animationDelay=Math.random()*3+'s';e.style.animationDuration=(1.8+Math.random()*2)+'s';fx.appendChild(e)}
var T=new Date('2027-01-22T20:00:00-05:00').getTime();
function tick(){var x=Math.max(0,T-Date.now()),p=function(n){return String(n).padStart(2,'0')};document.getElementById('d').textContent=Math.floor(x/864e5);document.getElementById('h').textContent=p(Math.floor(x%864e5/36e5));document.getElementById('m').textContent=p(Math.floor(x%36e5/6e4));document.getElementById('s').textContent=p(Math.floor(x%6e4/1e3))}
tick();setInterval(tick,1000);
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(l){l.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.15});rv.forEach(function(r){io.observe(r)})}else{rv.forEach(function(r){r.classList.add('in')})}
function go(ev){ev.preventDefault();var n=document.getElementById('n').value.trim(),m=document.getElementById('msg');if(n.length<3){m.textContent='Escribe tu nombre (mínimo 3 letras).';return false}
var a=document.querySelector('input[name=a]:checked').value,q=document.getElementById('q').value,t=document.getElementById('t').value.trim(),si=a.indexOf('Sí')==0;
if(!SU){var txt='Hola, soy '+n+'. '+a+(si?'. Asistiremos '+q+' persona(s).':'.')+(t?' Mensaje: '+t:'');m.textContent='Abriendo WhatsApp…';window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank');return false}
var b=document.getElementById('sb');b.disabled=true;m.textContent='Enviando…';
fetch(SU,{method:'POST',body:JSON.stringify({action:'rsvp',nombre:n,asistencia:si?'Sí':'No',personas:si?Number(q):0,mensaje:t})}).then(function(r){return r.json()}).then(function(r){if(!r.ok)throw 0;m.textContent='¡Gracias, '+n.split(' ')[0]+'! Tu respuesta quedó registrada.';document.getElementById('f').reset();b.disabled=false}).catch(function(){m.textContent='No pudimos enviar tu respuesta. Inténtalo de nuevo.';b.disabled=false});
return false}
if(SU){document.getElementById('sb').textContent='Confirmar asistencia'}
