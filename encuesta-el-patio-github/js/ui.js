/* ---------- Ambiente y efectos ---------- */
var h='';
for(var k=0,N=innerWidth<700?12:24;k<N;k++)h+='<i style="left:'+(Math.random()*100)+'%;width:'+(3+Math.random()*6)+'px;height:'+(3+Math.random()*6)+'px;animation-duration:'+(14+Math.random()*18)+'s;animation-delay:-'+(Math.random()*24)+'s"></i>';
$('#fx').innerHTML=h;
function tw(a,b,ms,fn){var t0=performance.now();(function s(t){var p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);fn(a+(b-a)*e);if(p<1)requestAnimationFrame(s)})(t0)}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},2200)}
document.addEventListener('pointerdown',function(e){var b=e.target.closest('button,.btn');if(!b||b.disabled)return;var r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},650)});
QS('.card').forEach(function(c){var q=0,ex,ey;c.addEventListener('pointermove',function(e){ex=e.clientX;ey=e.clientY;if(q)return;q=requestAnimationFrame(function(){q=0;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(ex-r.left)+'px');c.style.setProperty('--my',(ey-r.top)+'px')})},{passive:true})});
function burst(el){try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;for(var i=0;i<10;i++){var n=document.createElement('i'),a=i/10*6.283,d=28+Math.random()*28;n.className='spk';n.style.left=cx+'px';n.style.top=cy+'px';document.body.appendChild(n);n.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) scale(0)',opacity:0}],{duration:600,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=(function(x){return function(){x.remove()}})(n)}}
$('#theme').onclick=function(){var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':!matchMedia('(prefers-color-scheme:light)').matches;r.dataset.theme=dark?'light':'dark'};

function pills(id,n,o,type){$('#'+id).innerHTML=o.map(function(t){return '<label><input type="'+(type||'radio')+'" name="'+n+'" value="'+t+'"><span>'+t+'</span></label>'}).join('')}
pills('visita','visita',VIS);pills('compania','compania',COM);buildDishes();
$('#rates').innerHTML=RATES.map(function(r){
 var b=FACES.map(function(e,i){return '<label><input type="radio" name="'+r[0]+'" value="'+(i+1)+'" aria-label="'+r[1]+': '+SAY[i]+'"><span>'+e+'</span></label>'}).join('');
 return '<fieldset class="field" data-f="'+r[0]+'"><legend>'+r[1]+'</legend><div class="rate">'+b+'</div><p class="say" id="s-'+r[0]+'"></p><p class="err" role="alert"></p></fieldset>'}).join('');
$('#stepper').innerHTML=STP.map(function(s,i){return '<li><button type="button" data-i="'+i+'"><b>'+(i+1)+'</b><span>'+s+'</span></button></li>'}).join('');
$('#stepper').onclick=function(e){var b=e.target.closest('button');if(b&&!finished&&+b.dataset.i<cur)show(+b.dataset.i)};

