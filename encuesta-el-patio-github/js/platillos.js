var MAXD=6,actTab=0;
var MENU=[['Desayunos','🍳',['Huevos al gusto','Omelette','Club Sandwich del Patio','Chilaquiles','Enchiladas rellenas de pollo','Molletes de queso','Molletes El Patio']],
['Menús','🍽️',['Menú de El Patio (3 tiempos)','Menú ejecutivo','Menú especial','Tercer tiempo (guisado del día)']],
['Hamburguesas y tortas','🍔',['Hamburguesa Prime','Cheese Burger','Torta de jamón','Torta de milanesa','Torta de pechuga empanizada','Torta de salchicha','Torta de huevo','Torta cubana','Torta hawaiana']],
['Tacos y huaraches','🌮',['Tacos de suadero','Tacos campechanos','Tacos de bistec','Tacos de arrachera','Tacos de chistorra','Tacos de pechuga de pollo','Tacos de chorizo argentino','Huarache de asada','Huarache de suadero','Huarache de pechuga de pollo','Huarache de huevo','Huarache de arrachera']],
['Cortes y pitas','🥩',['Corte de arrachera','Corte Rib Eye','Pita de 3 quesos','Pita ibérica','Pita de pollo','Pita de chistorra']],
['Pastas y ensaladas','🍝',['Pasta El Patio','Pasta 3 quesos','Pasta a la boloñesa','Pasta al pesto','Pasta al burro','Ensalada El Patio','Ensalada César','Ensalada del Chef','Ensalada de atún']],
['Snacks y fundidos','🍟',['Queso fundido','Papas a la francesa','Dedos de queso','Papas bacon','Alitas','Tiras de pollo']],
['Bebidas','☕',['Malteada','Jugo de naranja natural','Licuado','Agua embotellada','Café','Té']],
['Extras','➕',['Frijoles refritos de la casa','Jarra de agua']]];
function buildDishes(){
 $('#dtabs').innerHTML=MENU.map(function(c,i){return '<button type="button" role="tab" data-c="'+i+'" aria-selected="'+(i===0)+'">'+c[1]+' '+c[0]+'<b></b></button>'}).join('');
 $('#platillos').innerHTML=MENU.map(function(c,i){return '<div class="dcat" data-c="'+i+'"'+(i?' hidden':'')+'>'+c[2].map(function(n){return '<label><input type="checkbox" name="platillos" value="'+n+'"><span>'+n+'</span></label>'}).join('')+'</div>'}).join('')+'<p class="dnone" hidden>No encontramos ese platillo.</p>';
 $('#dtabs').onclick=function(e){var b=e.target.closest('button');if(!b)return;actTab=+b.dataset.c;$('#dq').value='';QS('#dtabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});dishFilter()};
 $('#dq').addEventListener('input',dishFilter);
 $('#dsel').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=QS('#platillos input').filter(function(x){return x.value===b.dataset.v})[0];if(i){i.checked=false;i.dispatchEvent(new Event('input',{bubbles:true}))}};
 dishUI();
}
function dishFilter(){
 var q=base($('#dq').value.trim()),hit=0;
 QS('.dcat').forEach(function(c,i){var any=false;[].forEach.call(c.children,function(l){var ok=!q||base(l.textContent).indexOf(q)>-1;l.hidden=!ok;if(ok){any=true;hit++}});c.hidden=q?!any:i!==actTab});
 $('.dnone').hidden=!q||hit>0;
}
function dishUI(){
 var ins=QS('#platillos input'),on=ins.filter(function(i){return i.checked});
 ins.forEach(function(i){i.disabled=!i.checked&&on.length>=MAXD});
 QS('#dtabs button').forEach(function(b){var c=+b.dataset.c;b.querySelector('b').textContent=on.filter(function(i){return +i.closest('.dcat').dataset.c===c}).length||''});
 $('#dsel').innerHTML=on.length?'<small>Elegidos ('+on.length+' de '+MAXD+'). Toca uno para quitarlo:</small>'+on.map(function(i){return '<button type="button" data-v="'+i.value+'">'+i.value+' ✕</button>'}).join(''):'';
}
