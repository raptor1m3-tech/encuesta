/* ---------- Navegación ---------- */
function show(n){
 cur=n;steps.forEach(function(s,i){s.hidden=i!==n});
 QS('#stepper li').forEach(function(li,i){li.className=i<n?'done':i===n?'act':'';li.querySelector('b').textContent=i<n?'✓':i+1;li.querySelector('button').setAttribute('aria-current',i===n?'step':'false')});
 $('#lab').textContent='Paso '+(n+1)+' de 5: '+steps[n].dataset.n;
 $('#back').disabled=n===0;
 $('#go').textContent=n===4?'Enviar por WhatsApp':'Siguiente';
 if(n===4)ticket();
 if(ready){steps[n].querySelector('h2').focus({preventScroll:true});if(innerWidth<1040)window.scrollTo({top:0,behavior:'smooth'})}
 live();
}
var FOLIO='EP-'+Math.random().toString(36).slice(2,6).toUpperCase();
function ticket(){
 var d=new Date(),rows=[['Folio',FOLIO],['Fecha',d.toLocaleDateString('es-MX')],['Nombre',val('nombre').trim()],['Visitas',val('visita')+', '+val('compania')]].concat(
  RATES.map(function(r){return [r[1],FACES[val(r[0])-1]+' '+SAY[val(r[0])-1]]}),
  [['Pediste',val('platillos')],['Recomienda',val('nps')+' de 10'],['Te gustó',val('gusto').trim()],['A mejorar',val('mejora').trim()]]);
 var dl=$('#sum');dl.innerHTML='';
 rows.forEach(function(r){var a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r[0];b.textContent=r[1];dl.appendChild(a);dl.appendChild(b)});
}
function message(){
 var L=['*Encuesta El Patio* ('+FOLIO+')','','Nombre: '+val('nombre').trim(),'Visitas: '+val('visita')+' / Viene con: '+val('compania'),''];
 RATES.forEach(function(r){L.push(r[1]+': '+val(r[0])+'/5')});
 L.push('','Ha pedido: '+val('platillos'),'Nos recomienda: '+val('nps')+'/10','','Lo que más le gustó:',val('gusto').trim(),'','Qué mejoraría:',val('mejora').trim());
 return L.join('\n');
}
function confetti(){
 var c=$('#cv'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,cols=['#f0b94a','#8cc29c','#f0ebdd','#e07a5f','#23857f'],E=['🌿','✨','🌮','☕','⭐'],P=[],t=0;
 c.style.display='block';
 for(var i=0;i<140;i++)P.push({x:W/2,y:H*.62,vx:(Math.random()-.5)*16,vy:-Math.random()*17-5,s:5+Math.random()*7,c:cols[i%5],r:Math.random()*6,e:i%7===0?E[i%5]:0});
 (function fr(){x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.34;p.vx*=.995;p.x+=p.vx;p.y+=p.vy;p.r+=.18;x.save();x.translate(p.x,p.y);x.rotate(p.r);if(p.e){x.font='20px serif';x.fillText(p.e,-10,8)}else{x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2)}x.restore()});
 if(++t<170)requestAnimationFrame(fr);else{x.clearRect(0,0,W,H);c.style.display='none'}})();
}
$('#back').onclick=function(){if(cur>0)show(cur-1)};
$('#go').onclick=function(){
 if(!check(cur))return;
 if(cur<4){toast('Paso '+(cur+1)+' listo ✓');show(cur+1);return}
 for(var i=0;i<4;i++){if(!check(i)){show(i);check(i);return}}
 if(Date.now()-T0<15000){$('#sendErr').textContent='Vas muy rápido. Tómate unos segundos para releer tus respuestas.';return}
 var url='https://wa.me/'+NUM+'?text='+encodeURIComponent(message());
 $('#wa').href=url;$('#doneH').textContent='Gracias, '+val('nombre').trim().split(/\s+/)[0];
 finished=true;f.hidden=true;$('#done').hidden=false;
 QS('#stepper li').forEach(function(li){li.className='done';li.querySelector('b').textContent='✓'});
 $('#lab').textContent='Listo: tu opinión va en camino';live();
 $('#doneH').focus();
 try{localStorage.removeItem('ep_d')}catch(x){}
 if(f.web.value)return;
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)confetti();
 var w=window.open(url,'_blank');if(w){try{w.opener=null}catch(x){}}else location.href=url;
};
f.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type==='text'){e.preventDefault();$('#go').click()}});
f.addEventListener('submit',function(e){e.preventDefault()});
var SUG={gusto:[['La sazón','Me encantó la sazón de la comida.'],['La atención','La atención del personal fue muy amable.'],['El ambiente','Me gustó mucho el ambiente del lugar.'],['Las porciones','Las porciones son generosas.'],['La rapidez','El servicio fue rápido.'],['El precio','El precio me pareció justo.']],
mejora:[['Más rapidez','Podrían mejorar la rapidez del servicio.'],['Más variedad','Sería bueno tener más variedad en la carta.'],['Más espacio','Haría falta más espacio para sentarse.'],['Los precios','Podrían revisar un poco los precios.'],['Limpieza','Se podría cuidar más la limpieza de las mesas.'],['Nada por ahora','Por ahora no cambiaría nada, todo estuvo muy bien.']]};
Object.keys(SUG).forEach(function(k){var w=f.querySelector('[data-f="'+k+'"]'),d=document.createElement('div');d.className='sugs';d.innerHTML='<small>Toca para escribir más rápido (puedes editar):</small>'+SUG[k].map(function(s,i){return '<button type="button" data-i="'+i+'">'+s[0]+'</button>'}).join('');
d.onclick=function(e){var b=e.target.closest('button');if(!b)return;var t=f[k],x=SUG[k][+b.dataset.i][1];if(t.value.indexOf(x)>-1)return;var v=(t.value.trim()?t.value.trim()+' ':'')+x;if(v.length>t.maxLength){toast('Ya no cabe más texto');return}t.value=v;t.dispatchEvent(new Event('input',{bubbles:true}))};
w.insertBefore(d,w.querySelector('.meta'))});
var tk=document.createElement('div');tk.className='ticks';tk.innerHTML=NPS.map(function(_,i){return '<button type="button" data-i="'+i+'" aria-label="'+i+' de 10">'+i+'</button>'}).join('');
$('#nps').closest('.knob').after(tk);
tk.onclick=function(e){var b=e.target.closest('button');if(!b)return;f.nps.value=b.dataset.i;f.nps.dispatchEvent(new Event('input',{bubbles:true}))};
function syncTicks(){QS('.ticks button').forEach(function(b){b.classList.toggle('on',touched&&b.dataset.i===f.nps.value)})}
var tx=null,ty=0,tt;
f.addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY;tt=e.target},{passive:true});
f.addEventListener('touchend',function(e){if(finished||tx==null||tt.closest('input[type=range],textarea,input[type=text]'))return;var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;tx=null;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.6)return;if(dx<0&&cur<4)$('#go').click();else if(dx>0&&cur>0)show(cur-1)},{passive:true});
f.addEventListener('focusin',function(e){var t=e.target;if(innerWidth<700&&(t.tagName==='TEXTAREA'||t.type==='text'))setTimeout(function(){t.scrollIntoView({block:'center',behavior:'smooth'})},300)});
show(0);ready=true;
