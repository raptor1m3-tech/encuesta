(function(){
var R=document.documentElement,lite=false,m=null,b=document.getElementById('lite');
try{m=localStorage.getItem('ep_lite')}catch(e){}
var mem=navigator.deviceMemory,cpu=navigator.hardwareConcurrency;
if(m==='1')lite=true;else if(m!=='0'&&((mem&&mem<=2)||(cpu&&cpu<=2)))lite=true;
function apply(){R.classList.toggle('lite',lite);if(b)b.setAttribute('aria-pressed',lite)}
apply();
if(!lite&&m!=='0')setTimeout(function(){var n=0,t0=performance.now();(function s(t){n++;if(t-t0<1500)requestAnimationFrame(s);else if(!document.hidden&&n/((t-t0)/1000)<34){lite=true;apply()}})(t0)},1500);
if(b)b.onclick=function(){lite=!lite;apply();try{localStorage.setItem('ep_lite',lite?'1':'0')}catch(e){}};
})();
