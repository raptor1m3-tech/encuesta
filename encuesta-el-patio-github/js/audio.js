/* ---------- Música (audio/sacrificio-tainy.mp3) ---------- */
var au=$('#au'),vol=0,fd,nt,WANT=.6,wantOn=false,lastT=-1,stuck=0;
function setVol(v){vol=v;try{au.volume=v}catch(x){}}
function fade(to,end){clearInterval(fd);fd=setInterval(function(){var d=to-vol;if(Math.abs(d)<.03){setVol(to);clearInterval(fd);if(end)end()}else setVol(vol+(d>0?.03:-.03))},60)}
function note(){if(document.hidden||document.documentElement.classList.contains('lite'))return;var n=document.createElement('span');n.className='note';n.textContent=['♪','♫','♪'][Math.random()*3|0];n.style.left=(4+Math.random()*92)+'%';n.style.setProperty('--dx',(Math.random()*120-60)+'px');n.onanimationend=function(){n.remove()};$('#fx').appendChild(n)}
function paintMus(on){var m=$('#mus');m.setAttribute('aria-pressed',on);document.body.classList.toggle('play',on);m.innerHTML=on?'<span class="eq"><i></i><i></i><i></i><i></i></span>Pausar música':'♪ Poner música';clearInterval(nt);if(on)nt=setInterval(note,1400)}
function resume(){if(!wantOn)return;var p=au.play();if(p&&p.catch)p.catch(function(){})}
function startMus(){wantOn=true;au.preload='auto';setVol(0);var p=au.play();if(p&&p.then)p.then(function(){toast('Sonando: Sacrificio (instrumental), Tainy')},function(){wantOn=false;paintMus(false);toast('No se pudo reproducir. Toca ♪ otra vez')})}
function stopMus(){wantOn=false;paintMus(false);fade(0,function(){if(!wantOn)au.pause()})}
au.addEventListener('play',function(){paintMus(true);fade(WANT)});
au.addEventListener('pause',function(){if(wantOn&&!au.ended)setTimeout(resume,300);else paintMus(false)});
au.addEventListener('stalled',function(){if(wantOn)setTimeout(resume,800)});
au.querySelector('source:last-child').addEventListener('error',function(){wantOn=false;paintMus(false);toast('No encuentro audio/sacrificio-tainy.mp3')});
/* vigilante: si se detiene sola, la reanuda; si se queda atorada, recarga desde donde iba */
setInterval(function(){if(!wantOn)return;if(au.paused){resume();return}
 if(au.currentTime===lastT){if(++stuck>=3){stuck=0;var t=au.currentTime;au.addEventListener('loadedmetadata',function(){try{au.currentTime=t}catch(x){}},{once:true});au.load();resume()}}else{stuck=0;lastT=au.currentTime}},2000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)resume()});
document.addEventListener('pointerdown',function(){if(wantOn&&au.paused)resume()},{passive:true});
$('#mus').onclick=function(){wantOn&&!au.paused?stopMus():startMus()};
try{if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:'Sacrificio (instrumental)',artist:'Tainy',album:'El Patio'});navigator.mediaSession.setActionHandler('play',startMus);navigator.mediaSession.setActionHandler('pause',stopMus)}}catch(x){}
function closeIntro(m){var i=$('#intro');if(!i)return;i.classList.add('out');document.body.classList.remove('lock');setTimeout(function(){i.remove()},800);if(m)startMus()}
$('#inMus').onclick=function(){closeIntro(true)};$('#inSil').onclick=function(){closeIntro(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeIntro(false)});
$('#inMus').focus({preventScroll:true});

