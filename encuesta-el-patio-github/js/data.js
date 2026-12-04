var NUM='525569395408',T0=Date.now();
var RATES=[['comida','La comida'],['servicio','La atención del personal'],['ambiente','El ambiente y la música'],['limpieza','La limpieza'],['precio','El precio frente a lo que recibes']];
var RL=['Comida','Atención','Ambiente','Limpieza','Precio'],STP=['Quién eres','Tu visita','Tu mesa','Tus palabras','Tu ticket'];
var FACES=['😞','🙁','😐','🙂','🤩'],SAY=['Mejorable','Regular','Bien','Muy bien','Excelente'];
var VIS=['Primera vez','De vez en cuando','Cada semana','Casi diario'],COM=['Solo','Pareja','Familia','Amigos','Trabajo'];
var NPS=['Nada probable','Muy poco','Poco','Casi no','Más o menos','Quizá','Probable','Bastante','Muy probable','Seguro que sí','Los llevo yo mismo'];
var $=function(s){return document.querySelector(s)},QS=function(s){return [].slice.call(document.querySelectorAll(s))},f=$('#f'),steps=QS('#f .step'),cur=0,touched=false,ready=false,finished=false;

