(() => {
'use strict';
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
const $=id=>document.getElementById(id);
const W=960,H=600,T=32,COLS=30,ROWS=19;
const ui={start:$('startScreen'),dialog:$('dialogue'),end:$('endScreen'),speaker:$('speaker'),text:$('dialogText'),choices:$('choices'),portrait:$('portrait'),count:$('dialogCount'),score:$('score'),chapter:$('chapterLabel'),place:$('placeLabel'),music:$('musicBtn'),toast:$('toast')};
const chapters=[
 {name:'CAPÍTULO 1 · EL CAMPUS',place:'Explanada central',ground:'#477d63',accent:'#75a96d'},
 {name:'CAPÍTULO 2 · VOCES Y ESPACIOS',place:'Aula y cafetería',ground:'#b58b55',accent:'#e2bb76'},
 {name:'CAPÍTULO 3 · NUEVAS POSIBILIDADES',place:'Laboratorio y auditorio',ground:'#527b91',accent:'#86b6c4'}
];
const situations=[
 {chapter:0,name:'Valeria',role:'Compañera',text:'En el equipo de ciencias, alguien propone que los chicos armen el proyecto y las chicas decoren. ¿Qué podrías decir?',a:'Las tareas se reparten según las habilidades y lo que cada quien quiera aprender.',b:'Es mejor dejarlo así; siempre se ha organizado de esa manera.',good:1,why:'Las capacidades no dependen del género. Repartir tareas con acuerdos permite que todas las personas participen.'},
 {chapter:0,name:'Mateo',role:'Compañero',text:'Un compañero se burla de otro porque eligió participar en danza. ¿Cómo reaccionas?',a:'Me río para no quedar fuera del grupo.',b:'Le digo que sus gustos merecen respeto y que no hay actividades exclusivas de un género.',good:2,why:'Los intereses y talentos son personales. Respetarlos ayuda a crear un ambiente libre de prejuicios.'},
 {chapter:0,name:'Alex',role:'Estudiante',text:'En una conversación, alguien interrumpe repetidamente a una compañera. ¿Qué haces?',a:'Propongo escucharla y darle espacio para terminar su idea.',b:'No intervengo; seguramente puede defenderse sin apoyo.',good:1,why:'Escuchar y distribuir la palabra de forma equitativa ayuda a que todas las voces sean tomadas en cuenta.'},
 {chapter:0,name:'Sofía',role:'Compañera',text:'Ves un cartel que dice que cierta carrera “es para hombres”. ¿Qué respuesta sería más justa?',a:'Lo dejo; es solo una frase.',b:'Cuestiono el estereotipo: cualquier persona puede estudiar esa carrera.',good:2,why:'Las decisiones académicas deben basarse en intereses y oportunidades, no en estereotipos.'},
 {chapter:1,name:'Diego',role:'Compañero',text:'En el salón eligen a un hombre como líder automáticamente, aunque otra compañera tiene experiencia. ¿Qué propones?',a:'Elegir con base en capacidades, propuestas y acuerdo del equipo.',b:'Mantener la elección porque así se acostumbra.',good:1,why:'El liderazgo no pertenece a un género. Los criterios transparentes favorecen la igualdad.'},
 {chapter:1,name:'Camila',role:'Estudiante',text:'Una amiga te cuenta que recibe comentarios incómodos sobre su apariencia. ¿Cómo la apoyas?',a:'Le digo que no exagere, que son bromas.',b:'La escucho, tomo en serio lo que siente y pregunto cómo puedo apoyarla.',good:2,why:'Escuchar sin minimizar y respetar lo que la persona necesita es una forma de apoyo.'},
 {chapter:1,name:'Emilio',role:'Compañero',text:'En un trabajo, alguien asume que una compañera debe tomar notas porque “es más ordenada”.',a:'Sugiero rotar las tareas para que sean justas y todos practiquen.',b:'Acepto la asignación porque parece una tarea pequeña.',good:1,why:'Las responsabilidades deben distribuirse de manera equitativa, sin asignarlas por prejuicios.'},
 {chapter:1,name:'Renata',role:'Compañera',text:'Un grupo comparte un meme que ridiculiza a las mujeres en ingeniería. ¿Qué haces?',a:'Lo comparto para seguir la conversación.',b:'No lo difundo y explico por qué ese contenido reproduce prejuicios.',good:2,why:'No amplificar mensajes discriminatorios y cuestionarlos ayuda a cambiar las normas del grupo.'},
 {chapter:2,name:'Iván',role:'Compañero',text:'En el laboratorio, una estudiante propone una solución y nadie la escucha. ¿Qué haces?',a:'Retomo su propuesta y doy crédito a quien la planteó.',b:'Presento la idea como si fuera mía para que la acepten.',good:1,why:'Reconocer las aportaciones de cada persona es esencial para una colaboración justa.'},
 {chapter:2,name:'Mar',role:'Estudiante',text:'Alguien dice que los hombres no deben expresar tristeza o pedir ayuda. ¿Qué responderías?',a:'Es verdad: deben resolver todo solos.',b:'Todas las personas pueden expresar emociones y pedir apoyo.',good:2,why:'Los estereotipos también limitan a los hombres. La expresión emocional no tiene género.'},
 {chapter:2,name:'Noa',role:'Compañere',text:'Organizan una actividad y el lugar no es accesible para todas las personas del grupo. ¿Qué sugieres?',a:'Buscar un espacio accesible y preguntar qué ajustes se necesitan.',b:'Seguir con el plan; cambiarlo sería complicado.',good:1,why:'La inclusión requiere identificar barreras y realizar ajustes para que todas las personas participen.'},
 {chapter:2,name:'Valeria',role:'Compañera',text:'Después de estas situaciones, ¿qué acción concreta puedes llevar a tu vida universitaria?',a:'Cuestionar prejuicios, escuchar y promover acuerdos justos en mis espacios.',b:'Pensar que la igualdad es responsabilidad de alguien más.',good:1,why:'La igualdad se construye con acciones cotidianas: escuchar, respetar, participar y actuar ante la discriminación.'}
];
let player={x:480,y:420,dir:0,step:0},keys={},started=false,dialogIndex=-1,score=0,answered=false,musicOn=false,audio=null,musicTimer=null,musicStep=0,scene=0,last=0,toastTimer=null;
const npcSpots=[{x:350,y:320},{x:620,y:390},{x:500,y:220},{x:735,y:300},{x:300,y:270},{x:650,y:310},{x:450,y:410},{x:760,y:390},{x:350,y:330},{x:650,y:260},{x:500,y:420},{x:740,y:320}];
function mapScene(){scene=Math.min(2,Math.floor(Math.max(0,dialogIndex+1)/4));ui.chapter.textContent=chapters[scene].name;ui.place.textContent=chapters[scene].place;}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function tile(x,y,c1,c2){rect(x,y,T,T,c1);rect(x+2,y+2,3,3,c2);rect(x+22,y+20,4,3,c2);}
function drawTree(x,y){
 // Árbol por capas, con copa pixelada, volumen y sombra
 ctx.fillStyle='#172c2a66';ctx.fillRect(x+3,y+31,34,9);
 rect(x+15,y+22,9,19,'#76513a');rect(x+12,y+25,15,4,'#956344');
 rect(x+4,y+12,31,23,'#1e5145');rect(x+8,y+5,25,27,'#28664f');
 rect(x+13,y+1,19,25,'#347b5a');rect(x+6,y+15,8,13,'#2b7053');
 rect(x+14,y+8,7,5,'#69a96b');rect(x+26,y+14,6,5,'#4e9561');
 rect(x+10,y+22,5,4,'#3e875a');rect(x+23,y+4,5,4,'#79b976');
}
function drawBench(x,y){
 ctx.fillStyle='#17202b55';ctx.fillRect(x+3,y+18,49,8);
 rect(x,y+5,50,11,'#70452f');rect(x+2,y+3,46,5,'#bd8750');
 rect(x+4,y+15,5,12,'#4d392e');rect(x+41,y+15,5,12,'#4d392e');
 rect(x+5,y+6,40,2,'#d8a66a');
}
function drawFlower(x,y,c){rect(x+3,y+5,2,5,'#36744d');rect(x+1,y+3,6,2,c);rect(x+3,y+1,2,6,'#f2d98b');}
function drawLamp(x,y){ctx.fillStyle='#17202b66';ctx.fillRect(x+4,y+24,16,5);rect(x+10,y+8,4,18,'#43566a');rect(x+6,y+4,12,7,'#d9c58c');rect(x+8,y+6,8,3,'#fff0b2');}
function drawMap(){
 const c=chapters[scene];
 // Suelo con variación de tonos y pequeñas marcas para que no parezca un bloque plano
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
  let px=x*T,py=y*T,base=scene===0?'#477d63':scene===1?'#b58b55':'#527b91';
  if(scene===1&&x>4&&x<25&&y>3&&y<15)base='#c9aa78';
  if(scene===2&&x>3&&x<26&&y>3&&y<15)base='#789ba5';
  tile(px,py,base,scene===0?'#5a936d':scene===1?'#dfc18b':'#91b5bd');
  if((x*7+y*11)%17===0){rect(px+8,py+23,3,2,scene===0?'#3e705a':scene===1?'#b18c5d':'#668b98');}
 }
 // Borde de piedra con esquinas
 for(let x=0;x<COLS;x++){rect(x*T,0,T,18,'#263c4d');rect(x*T,H-18,T,18,'#263c4d');rect(x*T,14,T,4,'#536d7c');}
 for(let y=0;y<ROWS;y++){rect(0,y*T,18,T,'#263c4d');rect(W-18,y*T,18,T,'#263c4d');}
 if(scene===0){
  // Edificio principal y fachada
  rect(54,76,852,150,'#594c48');rect(60,69,840,145,'#c8b58d');rect(60,69,840,13,'#ead9b4');
  rect(60,202,840,13,'#9b8769');
  for(let x=83;x<870;x+=98){rect(x,100,64,75,'#6b8790');rect(x+5,105,54,62,'#8fc1c4');rect(x+9,109,22,24,'#b8d8d0');rect(x+34,109,20,24,'#6c9eaa');rect(x+28,105,4,62,'#526d78');rect(x-4,94,72,6,'#eee0c2');}
  rect(425,160,110,54,'#795a43');rect(435,168,90,46,'#b08a62');rect(473,171,14,43,'#4b6470');
  // Camino central enlosado
  for(let y=230;y<570;y+=32){for(let x=416;x<544;x+=32){rect(x,y,30,30,'#c5b58f');rect(x+2,y+2,26,26,'#d9caa7');rect(x+28,y+2,2,26,'#b4a27f');}}
  drawTree(65,270);drawTree(830,270);drawTree(70,455);drawTree(830,455);
  drawBench(250,430);drawBench(660,430);drawLamp(190,290);drawLamp(760,290);
  for(let i=0;i<10;i++){drawFlower(210+i*55,255+(i%2)*20,i%2?'#f3c56e':'#e9a4a5');}
  // tablón informativo
  rect(435,270,90,48,'#654b39');rect(441,276,78,35,'#e6d9ad');rect(449,283,62,3,'#638a83');rect(449,291,48,3,'#9d8061');rect(449,299,55,3,'#9d8061');
 }
 if(scene===1){
  // Patio interior: edificio cálido con ventanales, mesas y detalles
  rect(92,72,776,462,'#74533c');rect(105,82,750,444,'#d4bd91');rect(115,92,730,424,'#e0cda5');
  rect(115,92,730,18,'#f0dfb9');rect(115,500,730,16,'#a7875e');
  for(let x=145;x<815;x+=160){rect(x,120,112,100,'#6a8790');rect(x+7,127,98,83,'#8dc0c2');rect(x+12,132,40,34,'#c6e0d6');rect(x+57,132,40,34,'#6f9faa');rect(x+54,127,5,83,'#55717a');rect(x-5,114,122,8,'#f2dfb7');}
  // Mesas y sillas
  for(let x=180;x<760;x+=190){for(let y=285;y<440;y+=105){ctx.fillStyle='#00000033';ctx.fillRect(x+8,y+20,86,12);rect(x,y,88,12,'#956343');rect(x+4,y+2,80,5,'#c08a58');rect(x+8,y+12,7,27,'#684b38');rect(x+73,y+12,7,27,'#684b38');rect(x-13,y+5,10,22,'#547b83');rect(x+91,y+5,10,22,'#547b83');}}
  rect(400,235,160,24,'#465d69');rect(412,241,136,12,'#91c5bd');rect(448,243,64,8,'#d8e8d4');
  drawFlower(135,465,'#e9a4a5');drawFlower(800,465,'#f3c56e');
 }
 if(scene===2){
  // Laboratorio/auditorio: piso claro, ventanales, mesas de trabajo
  rect(82,70,796,470,'#35566a');rect(96,82,768,446,'#c4d6d0');rect(110,96,740,420,'#d9e3d8');
  rect(110,96,740,14,'#f1f2d9');
  for(let x=140;x<800;x+=165){rect(x,122,112,92,'#4d7180');rect(x+7,129,98,78,'#9cc9c5');rect(x+12,134,42,31,'#d4e5d8');rect(x+59,134,40,31,'#7faeb0');rect(x+54,129,5,78,'#587c86');}
  for(let x=155;x<770;x+=150){rect(x,270,112,68,'#4d7180');rect(x+6,277,100,54,'#9dbbb4');rect(x+15,285,82,8,'#e8e7ca');rect(x+22,300,68,5,'#688d8d');rect(x+30,310,52,5,'#688d8d');rect(x+18,338,8,25,'#687d7a');rect(x+88,338,8,25,'#687d7a');}
  rect(365,405,230,70,'#587c83');rect(377,414,206,50,'#d3dfce');rect(395,424,170,8,'#85a9a2');rect(415,440,130,8,'#85a9a2');
  drawLamp(130,420);drawLamp(810,420);drawFlower(135,490,'#e9a4a5');drawFlower(810,490,'#f3c56e');
 }
 // pequeños brillos de luz en el mapa
 const glow=ctx.createRadialGradient(480,180,20,480,180,520);glow.addColorStop(0,'#fff3c00a');glow.addColorStop(1,'#08152220');ctx.fillStyle=glow;ctx.fillRect(18,18,924,564);
}
function drawCharacter(x,y,skin,hair,shirt,dir=0,step=0,isPlayer=false){
 // Sprite original 16-bit: cabeza, torso, brazos, manos, piernas y detalles de ropa
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 ctx.fillStyle='#101a2b66';ctx.beginPath();ctx.ellipse(0,13,15,6,0,0,Math.PI*2);ctx.fill();
 const walking=step%12<6, stride=walking?2:0;
 // zapatos y piernas según dirección
 if(dir===3){rect(-9,3,7,10,'#293448');rect(2,3,7,10,'#293448');rect(-10,10,8,4,'#182438');rect(2,10,8,4,'#182438');}
 else {rect(-9,2+(stride?1:0),7,10,'#35435a');rect(2,2+(stride?-1:0),7,10,'#35435a');rect(-10,10+(stride?1:0),8,4,'#202b40');rect(2,10+(stride?-1:0),8,4,'#202b40');}
 // torso con contorno y cuello
 rect(-10,-12,20,18,'#253348');rect(-9,-11,18,16,shirt);rect(-5,-12,10,4,skin);
 // mangas y brazos, con animación lateral
 rect(-14,-9,5,13,shirt);rect(9,-9,5,13,shirt);
 rect(-14,2+(stride?1:0),5,4,skin);rect(9,2+(stride?-1:0),5,4,skin);
 // costuras, cinturón y detalle de mochila
 rect(-7,1,14,2,'#29354a');rect(-2,-8,4,9,'#ffffff26');
 if(isPlayer){rect(8,-8,5,12,'#a66b45');rect(9,-7,3,8,'#d49a5d');rect(-3,-4,6,3,'#f2d27d');}
 // cabeza y orejas
 rect(-9,-29,18,18,skin);rect(-11,-24,3,7,skin);rect(8,-24,3,7,skin);
 // cabello con silueta diferenciada y reflejos
 rect(-10,-31,20,7,hair);rect(-11,-27,4,8,hair);rect(7,-27,4,8,hair);
 if(dir===3){rect(-9,-29,18,10,hair);rect(-7,-22,14,4,hair);}
 else if(dir===1){rect(-10,-29,7,12,hair);rect(-7,-30,12,4,hair);rect(1,-23,6,3,skin);}
 else if(dir===2){rect(3,-29,7,12,hair);rect(-5,-30,12,4,hair);rect(-7,-23,6,3,skin);}
 else {rect(-8,-31,16,3,hair);rect(-8,-25,4,3,hair);rect(4,-25,4,3,hair);}
 // rostro frontal/lateral con ojos y boca pixelados
 if(dir!==3){if(dir===1){rect(-5,-23,2,3,'#263044');rect(-2,-17,4,1,'#9c5e59');}else if(dir===2){rect(3,-23,2,3,'#263044');rect(-2,-17,4,1,'#9c5e59');}else{rect(-5,-23,3,3,'#263044');rect(3,-23,3,3,'#263044');rect(-2,-17,4,1,'#9c5e59');}}
 // brillo en cabello y borde de hombros
 rect(-8,-30,6,2,'#ffffff22');rect(-13,-8,2,7,'#ffffff24');rect(11,-8,2,7,'#ffffff24');
 ctx.restore();
}
function activeNpc(){return situations[dialogIndex+1]||null;}
function draw(){drawMap();const target=Math.min(11,Math.max(0,dialogIndex+1));const spot=npcSpots[target];if(dialogIndex<11){drawCharacter(spot.x,spot.y,'#e9b58e',target%2?'#47334b':'#302b42',target%2?'#c56f77':'#4d8c9a',0,0,false);rect(spot.x-4,spot.y-37,8,8,'#ffe18a');}drawCharacter(player.x,player.y,'#e5b28d','#342a35','#477ec1',player.dir,player.step,true);if(!ui.dialog.classList.contains('hidden')){rect(spot.x-15,spot.y-43,30,3,'#e8d9a5');} }
function showToast(t){ui.toast.textContent=t;ui.toast.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>ui.toast.classList.add('hidden'),2200);}
function move(){if(!started||dialogIndex>=11||!ui.dialog.classList.contains('hidden'))return;let dx=0,dy=0;if(keys.ArrowLeft||keys.a)dx=-1;if(keys.ArrowRight||keys.d)dx=1;if(keys.ArrowUp||keys.w)dy=-1;if(keys.ArrowDown||keys.s)dy=1;if(dx||dy){let speed=2.3;if(dx&&dy){dx*=.707;dy*=.707;}player.x=Math.max(38,Math.min(922,player.x+dx*speed));player.y=Math.max(45,Math.min(555,player.y+dy*speed));player.dir=dx<0?1:dx>0?2:dy<0?3:0;player.step=(player.step+1)%12;}}
function openDialog(){if(!started||!ui.dialog.classList.contains('hidden'))return;let i=dialogIndex+1;if(i>=12)return;let spot=npcSpots[i],dist=Math.hypot(player.x-spot.x,player.y-spot.y);if(dist>95){showToast('Acércate al personaje para conversar.');return;}dialogIndex=i;mapScene();const s=situations[i];ui.speaker.textContent=s.name;ui.text.textContent=s.text;ui.count.textContent=`SITUACIÓN ${i+1} / 12`;ui.portrait.style.background=`linear-gradient(135deg,${i%2?'#a66a75':'#4e8492'},#263b58)`;ui.choices.innerHTML='';[{label:s.a,value:1},{label:s.b,value:2}].forEach((o,n)=>{let b=document.createElement('button');b.className='choice';b.innerHTML=`<span>${n+1}.</span>${o.label}`;b.addEventListener('click',()=>choose(o.value));ui.choices.appendChild(b);});ui.dialog.classList.remove('hidden');}
function choose(v){if(answered)return;answered=true;const s=situations[dialogIndex];let good=v===s.good;score+=good?10:0;ui.score.textContent=score;ui.text.textContent=(good?'¡Buena decisión! ':'Reflexionemos. ')+s.why;ui.choices.innerHTML='';let b=document.createElement('button');b.className='choice';b.style.gridColumn='1/-1';b.textContent=dialogIndex===11?'Ver resultado final':'Continuar ▶';b.addEventListener('click',next);ui.choices.appendChild(b);ui.dialogHint.textContent='PRESIONA E / ESPACIO';tone(good?660:260,.12);}
function next(){answered=false;ui.dialog.classList.add('hidden');if(dialogIndex>=11){finish();return;}const nextScene=Math.floor((dialogIndex+1)/4);if(nextScene!==scene){scene=nextScene;player.x=480;player.y=450;mapScene();showToast('Nuevo espacio: '+chapters[scene].place);}else{let spot=npcSpots[Math.min(11,dialogIndex+1)];player.x=Math.max(50,spot.x-70);player.y=spot.y+40;}if(dialogIndex===3||dialogIndex===7)showToast('Capítulo completado. ¡Sigue explorando!');}
function finish(){ui.end.classList.remove('hidden');$('finalScore').textContent=score+'/120';let title=score>=100?'¡Una comunidad que transforma!':score>=70?'Cada decisión cuenta':'El cambio comienza al reflexionar';$('endingTitle').textContent=title;$('endingText').textContent=score>=100?'Tus decisiones reflejan empatía, respeto y compromiso con la igualdad. Puedes ayudar a construir espacios donde todas las personas tengan las mismas oportunidades.':score>=70?'Reconociste muchas formas de promover la igualdad. Sigue cuestionando los prejuicios y convirtiendo tus ideas en acciones cotidianas.':'La igualdad se aprende y se practica. Reflexionar sobre los estereotipos y escuchar otras experiencias es un buen primer paso.';}
function reset(){dialogIndex=-1;score=0;scene=0;player={x:480,y:420,dir:0,step:0};ui.score.textContent='0';ui.end.classList.add('hidden');ui.dialog.classList.add('hidden');ui.start.classList.remove('hidden');ui.chapter.textContent=chapters[0].name;ui.place.textContent=chapters[0].place;}
// Original chiptune generated with Web Audio; audio begins only after user interaction.
const melody=[659,784,988,784,587,659,784,523,587,659,784,659,494,587,659,494];
function tone(freq,duration=.12){if(!audio||!musicOn)return;let o=audio.createOscillator(),g=audio.createGain();o.type='square';o.frequency.value=freq;g.gain.setValueAtTime(.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.045,audio.currentTime+.012);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration+.02);}
function startMusic(){if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();audio.resume();musicOn=true;ui.music.textContent='♫ Música: encendida';ui.music.setAttribute('aria-label','Silenciar música');if(musicTimer)clearInterval(musicTimer);musicTimer=setInterval(()=>{if(musicOn){tone(melody[musicStep%melody.length],.16);if(musicStep%4===0)tone(melody[(musicStep+4)%melody.length]/2,.2);musicStep++;}},220);}
function stopMusic(){musicOn=false;if(musicTimer)clearInterval(musicTimer);ui.music.textContent='♫ Música: apagada';ui.music.setAttribute('aria-label','Activar música');}
ui.music.addEventListener('click',()=>musicOn?stopMusic():startMusic());$('startBtn').addEventListener('click',()=>{started=true;ui.start.classList.add('hidden');if(!musicOn)startMusic();showToast('¡Bienvenida y bienvenido al campus!');});$('restartBtn').addEventListener('click',()=>{reset();started=false;});
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys[e.key]=true;if((e.key==='e'||e.key==='E'||e.key===' ')&&started){if(!ui.dialog.classList.contains('hidden')){if(answered)next();}else openDialog();}});window.addEventListener('keyup',e=>keys[e.key]=false);canvas.addEventListener('pointerdown',()=>{if(started&&ui.dialog.classList.contains('hidden'))openDialog();});
function loop(t){let dt=Math.min(40,t-last);last=t;move();draw();requestAnimationFrame(loop);}requestAnimationFrame(loop);
})();
