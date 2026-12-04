/* ---------- Validación y control de lenguaje ---------- */
function base(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
var LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s'};
function leet(t){return base(t).replace(/[013457@$]/g,function(c){return LEET[c]})}
var STEM=/^(pendej|verga|chinga|chingo|chingu|mamada|cabron|culer|culo|mierd|joder|jodid|pinche|cagad|cagar|marica|putea|putaz|fuck|shit|bitch|estupid|imbecil|idiota|zorra|bastard|hdtpm|culia|conchat|gilipoll|carajo)/;
var EXACT={puto:1,puta:1,putos:1,putas:1,hdp:1,ptm:1,ctm:1,csm:1,mrd:1,wtf:1,vrg:1};
function hasBad(t){
 var b=leet(t),sp=(b.match(/(?:^|\s)(?:[a-z][\s.\-_*,]+){2,}[a-z](?=\s|$)/g)||[]).map(function(s){return s.replace(/[^a-z]/g,'')});
 return (b.match(/[a-z]+/g)||[]).concat(sp).some(function(w){var c=w.replace(/(.)\1+/g,'$1');return [w,c].some(function(x){return EXACT[x]||STEM.test(x)})});
}
var MASH=/asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert|erty|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm|lkjh|poiu|mnbv/;
function nonsense(n,w){return /(.)\1{3,}/.test(n)||MASH.test(n)||w.some(function(x){return x.length>=4&&(!/[aeiou]/.test(x)||/[bcdfghjklmnpqrstvwxyz]{5,}/.test(x))})}
function textErr(v,minW,minL){
 v=v.trim();if(!v)return 'Este campo es obligatorio.';
 if(hasBad(v))return 'Cuida el lenguaje: no se permiten groserías.';
 if(v.length<minL)return 'Escribe al menos '+minL+' caracteres.';
 var n=base(v),w=n.match(/[a-z]+/g)||[];
 if(w.length<minW)return 'Escribe al menos '+minW+' palabras.';
 if((n.match(/[a-z]/g)||[]).length/n.replace(/\s/g,'').length<.7)return 'Usa más letras y menos números o símbolos.';
 if(nonsense(n,w))return 'Escribe con palabras reales y con sentido.';
 if(w.length>=4&&new Set(w).size/w.length<.5)return 'Evita repetir las mismas palabras.';
 return '';
}
function nameErr(v){
 v=v.trim();if(!v)return 'Este campo es obligatorio.';
 if(!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ '.\-]{1,39}$/.test(v))return 'Usa solo letras, mínimo 2.';
 if(hasBad(v))return 'Cuida el lenguaje: no se permiten groserías.';
 var n=base(v);return nonsense(n,n.match(/[a-z]+/g)||[])?'Escribe tu nombre real.':'';
}
var pick=function(m){return function(v){return v?'':m}};
var MIN={n:[nameErr],g:[function(v){return textErr(v,3,12)}],m:[function(v){return textErr(v,4,20)}]};
var RULES=[
 [['nombre',nameErr],['visita',pick('Elige una opción.')],['compania',pick('Elige una opción.')]],
 RATES.map(function(r){return [r[0],pick('Elige una carita.')]}),
 [['platillos',function(v){return !v?'Elige al menos un platillo.':v.split(', ').length>MAXD?'Elige máximo '+MAXD+'.':''}],['nps',pick('Mueve la barra para contestar.')]],
 [['gusto',MIN.g[0]],['mejora',MIN.m[0]]],[]
];
function val(k){
 if(k==='platillos')return [].map.call(f.querySelectorAll('[name=platillos]:checked'),function(x){return x.value}).join(', ');
 if(k==='nps')return touched?f.nps.value:'';
 return f.elements[k].value;
}
function setErr(k,m){var w=f.querySelector('[data-f="'+k+'"]');w.querySelector('.err').textContent=m;w.classList.remove('bad');if(m){void w.offsetWidth;w.classList.add('bad')}return m}
function check(i){
 var first=null;
 RULES[i].forEach(function(r){var m=setErr(r[0],r[1](val(r[0])));if(m&&!first)first=r[0]});
 if(first){f.querySelector('[data-f="'+first+'"]').querySelector('input,textarea').focus();return false}
 return true;
}
function guard(el){
 var g=el.parentNode.querySelector('.guard'),v=el.value,c=el.parentNode.querySelector('.cnt');
 if(c)c.textContent=v.length+'/'+el.maxLength;
 if(!v.trim()){g.textContent='';g.className='guard';return}
 var m=MIN[el.dataset.t][0](v);
 if(hasBad(v)){g.textContent='Lenguaje inapropiado: quítalo para continuar.';g.className='guard bad'}
 else if(m){g.textContent=m;g.className='guard'}
 else{g.textContent='Lenguaje limpio y se lee bien ✓';g.className='guard ok'}
}
function rng(){f.nps.style.setProperty('--v',f.nps.value*10+'%')}
var svT;function save(){try{localStorage.setItem('ep_d',JSON.stringify({n:f.nombre.value,g:f.gusto.value,m:f.mejora.value}))}catch(x){}}
f.addEventListener('input',function(e){
 var t=e.target,w=t.closest('[data-f]');
 if(w){w.querySelector('.err').textContent='';w.classList.remove('bad')}
 if(t.dataset.t)guard(t);
 if(t.name==='platillos')dishUI();
 if(t.type==='radio'&&RATES.some(function(r){return r[0]===t.name})){$('#s-'+t.name).textContent=SAY[t.value-1];var nx=t.closest('fieldset').nextElementSibling;if(innerWidth<1040&&nx&&nx.matches('fieldset')&&!nx.querySelector('input:checked'))setTimeout(function(){nx.scrollIntoView({block:'center',behavior:'smooth'})},380)}
 if(t.id==='nps'){touched=true;rng();syncTicks();$('#npsv').textContent=t.value;$('#npst').textContent=NPS[t.value]}
 if((t.type==='radio'||t.type==='checkbox')&&t.checked&&t.nextElementSibling)burst(t.nextElementSibling);
 clearTimeout(svT);svT=setTimeout(save,500);
 live();
});
try{var D=JSON.parse(localStorage.getItem('ep_d')||'{}');if(D.n)f.nombre.value=D.n;if(D.g)f.gusto.value=D.g;if(D.m)f.mejora.value=D.m;['nombre','gusto','mejora'].forEach(function(k){if(f[k].value)guard(f[k])})}catch(x){}
rng();

