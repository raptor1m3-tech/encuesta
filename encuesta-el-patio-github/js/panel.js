/* ---------- Panel en vivo ---------- */
function pt(i,r){var a=(-90+i*72)*Math.PI/180;return [100+r*Math.cos(a),100+r*Math.sin(a)]}
var rd='',rv=[0,0,0,0,0],cn={pct:0,avg:0};
[.2,.4,.6,.8,1].forEach(function(g){rd+='<polygon class="gr" points="'+RL.map(function(_,i){return pt(i,64*g).join(',')}).join(' ')+'"/>'});
RL.forEach(function(l,i){var p=pt(i,64),q=pt(i,80),c=Math.cos((-90+i*72)*Math.PI/180);rd+='<line class="ax" x1="100" y1="100" x2="'+p[0]+'" y2="'+p[1]+'"/><text x="'+q[0]+'" y="'+(q[1]+3)+'" text-anchor="'+(c>.3?'start':c<-.3?'end':'middle')+'">'+l+'</text>'});
$('#radar').innerHTML=rd+'<polygon class="rp" id="rp" points="100,100 100,100 100,100 100,100 100,100"/>';
function radar(tg){if(tg.join()===rv.join())return;var s=rv.slice();rv=tg;tw(0,1,550,function(e){$('#rp').setAttribute('points',tg.map(function(v,i){return pt(i,Math.max(64*(s[i]+(v-s[i])*e)/5,2)).join(',')}).join(' '))})}
function live(){
 var ok=0,tot=0;
 RULES.slice(0,4).forEach(function(s){s.forEach(function(r){tot++;if(!r[1](val(r[0])))ok++})});
 var pct=finished?100:Math.round(ok/tot*100);
 $('#ring').style.strokeDashoffset=100-pct;$('#bar').style.width=pct+'%';
 if(pct!==cn.pct){tw(cn.pct,pct,500,function(v){$('#pct').textContent=Math.round(v)});cn.pct=pct}
 var rs=RATES.map(function(r){return +val(r[0])||0}),ans=rs.filter(Boolean),av=ans.length?ans.reduce(function(a,b){return a+b},0)/ans.length:0;
 radar(rs);
 if(av!==cn.avg){if(!av)$('#avg').textContent='–';else tw(cn.avg,av,500,function(v){$('#avg').textContent=v.toFixed(1)});cn.avg=av}
 var n=touched?+f.nps.value:null;
 $('#gau').style.strokeDashoffset=n===null?100:100-n*10;
 $('#gv').textContent=n===null?'–':n+' de 10';$('#gt').textContent=n===null?'Sin contestar':NPS[n];
 $('#dsh').textContent=f.querySelectorAll('[name=platillos]:checked').length+' de '+MAXD;
}

