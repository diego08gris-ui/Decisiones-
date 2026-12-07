const scenes = [
{chapter:"CAPÍTULO 1 · EL PRIMER DÍA",location:"📍 AULA DE INGENIERÍA",title:"Un equipo para el proyecto",a:"👩🏻‍🔬",an:"VALERIA",b:"👨🏽‍💻",bn:"DIEGO",story:"La profesora pide formar equipos para diseñar un pequeño prototipo. Diego comenta: «Yo puedo encargarme de la parte técnica. Tal vez Valeria podría hacer la presentación, que es más sencilla». Valeria tiene experiencia programando, pero todavía no ha dicho nada.",choices:[
["Proponer que las tareas se asignen según las habilidades e intereses de cada integrante.","Buena decisión: las capacidades no dependen del género. Valeria explica que tiene experiencia programando y el equipo distribuye las tareas de manera justa.",9],
["Aceptar la propuesta sin preguntar a Valeria.","La decisión deja fuera la opinión de Valeria y refuerza una idea preconcebida sobre sus habilidades.",-7],
["Preguntar a Valeria qué parte del proyecto le gustaría desarrollar.","Escuchar directamente a la persona es un buen comienzo. Valeria comenta sus intereses y el equipo puede organizarse mejor.",7]]},
{chapter:"CAPÍTULO 1 · EL PRIMER DÍA",location:"📍 PASILLO DE LA FACULTAD",title:"Un comentario incómodo",a:"👩🏽",an:"SOFÍA",b:"👨🏽‍💻",bn:"DIEGO",story:"En el pasillo escuchas a un estudiante decir: «Las mujeres no suelen ser tan buenas para las ingenierías». Sofía, que acaba de escuchar el comentario, se queda callada. Diego te pregunta si realmente vale la pena responder.",choices:[
["Explicar con respeto que las habilidades se desarrollan y no están determinadas por el género.","Tu intervención cuestiona el estereotipo sin atacar a la persona. Sofía se siente respaldada.",9],
["Reír para evitar que la situación se vuelva incómoda.","La risa puede interpretarse como aprobación y hacer que el estereotipo continúe.",-8],
["Preguntar a Sofía cómo se siente y ofrecerle apoyo.","Te acercas a Sofía y reconoces su experiencia. También puedes contribuir a cuestionar el comentario.",7]]},
{chapter:"CAPÍTULO 1 · EL PRIMER DÍA",location:"📍 BIBLIOTECA",title:"La elección de representante",a:"👩🏽",an:"SOFÍA",b:"👩🏻‍🔬",bn:"VALERIA",story:"El grupo debe elegir a una persona representante. Alguien comenta que sería mejor elegir a un hombre porque «tendrá más autoridad». Sofía tiene experiencia organizando actividades y Valeria conoce muy bien el proyecto.",choices:[
["Organizar una votación basada en propuestas y capacidades.","La elección se centra en méritos y participación, no en estereotipos.",9],
["Elegir al hombre para evitar discusiones.","Evitar la conversación mantiene una barrera injustificada para las demás personas.",-8],
["Invitar a todas las personas interesadas a presentar sus propuestas.","Abres la oportunidad de participar en condiciones más equitativas.",8]]},
{chapter:"CAPÍTULO 1 · EL PRIMER DÍA",location:"📍 CAFETERÍA",title:"El trabajo invisible",a:"👨🏽‍💻",an:"DIEGO",b:"👩🏻‍🔬",bn:"VALERIA",story:"Al terminar una actividad, Valeria se da cuenta de que siempre le piden organizar los apuntes, limpiar el espacio y preparar las diapositivas, mientras otros compañeros reciben el reconocimiento por el trabajo técnico.",choices:[
["Proponer que las responsabilidades roten y que se reconozca el trabajo de todos.","El equipo identifica las tareas invisibles y establece una distribución más justa.",9],
["Decir que esas tareas no son importantes.","Las tareas de organización también requieren tiempo y esfuerzo. Restarles importancia invisibiliza el trabajo.",-7],
["Preguntar cómo se pueden repartir mejor las responsabilidades.","El diálogo permite identificar una solución compartida.",7]]},
{chapter:"CAPÍTULO 2 · EN EL LABORATORIO",location:"📍 LABORATORIO DE FÍSICA",title:"¿Quién maneja el equipo?",a:"👩🏻‍🔬",an:"VALERIA",b:"👨🏽‍💻",bn:"DIEGO",story:"El equipo debe utilizar un instrumento de medición. Un compañero se lo entrega automáticamente a Diego y le pide que realice el procedimiento. Valeria también ha estudiado cómo utilizarlo.",choices:[
["Proponer que Valeria y Diego se turnen y que ambos puedan practicar.","La experiencia práctica debe estar disponible para todos. El equipo acuerda alternar el uso.",9],
["Dejar que Diego lo utilice porque ya recibió el instrumento.","La costumbre no es una razón para limitar la participación de otra persona.",-7],
["Preguntar quién tiene experiencia y quién quiere aprender a usarlo.","Considerar experiencia e interés ayuda a distribuir las oportunidades de aprendizaje.",8]]},
{chapter:"CAPÍTULO 2 · EN EL LABORATORIO",location:"📍 SALÓN DE CLASES",title:"Una idea interrumpida",a:"👩🏽",an:"SOFÍA",b:"👨🏻‍🏫",bn:"PROFESOR",story:"Sofía está explicando una propuesta, pero otro estudiante la interrumpe varias veces y termina presentando una idea muy parecida como propia. El profesor todavía no se ha dado cuenta.",choices:[
["Reconocer que Sofía presentó primero la propuesta y devolverle la palabra.","Reconoces su aportación y ayudas a que reciba el crédito correspondiente.",10],
["No intervenir porque es un asunto entre compañeros.","El silencio puede permitir que la apropiación de ideas continúe sin cuestionarse.",-8],
["Hablar con el equipo para establecer turnos y reconocer las aportaciones.","Propones una regla de participación que beneficia a todo el grupo.",8]]},
{chapter:"CAPÍTULO 2 · EN EL LABORATORIO",location:"📍 ÁREA DE PROYECTOS",title:"Una oportunidad de liderazgo",a:"👩🏻‍🔬",an:"VALERIA",b:"👩🏽",bn:"SOFÍA",story:"Se abre una convocatoria para coordinar un proyecto. Una compañera duda en postularse porque ha escuchado que los puestos de liderazgo suelen ser para hombres y teme que no tomen en serio sus propuestas.",choices:[
["Animarla a postularse y ofrecerle apoyo para presentar sus ideas.","El apoyo entre compañeros puede ayudar a que las oportunidades sean realmente accesibles.",8],
["Decirle que mejor espere hasta tener más confianza.","La recomendación puede desanimarla sin evaluar sus capacidades reales.",-6],
["Revisar con ella los requisitos y las herramientas de apoyo disponibles.","Le ayudas a tomar una decisión informada sin decidir por ella.",9]]},
{chapter:"CAPÍTULO 2 · EN EL LABORATORIO",location:"📍 GRUPO DE MENSAJERÍA",title:"Un mensaje en el chat",a:"👨🏽‍💻",an:"DIEGO",b:"👩🏽",bn:"SOFÍA",story:"En el grupo de la clase alguien comparte un meme que ridiculiza a las mujeres en carreras científicas. Algunas personas reaccionan con risas. Sofía abandona el grupo durante un rato.",choices:[
["Pedir que se eviten mensajes discriminatorios y explicar por qué.","Estableces un límite claro y promueves un espacio digital respetuoso.",9],
["Compartir otro meme para que nadie se moleste contigo.","Sumarte a la burla contribuye a normalizar la discriminación.",-9],
["Contactar a Sofía y preguntarle cómo está, además de abordar el problema del grupo.","Ofreces apoyo personal y reconoces que el problema necesita una respuesta colectiva.",8]]},
{chapter:"CAPÍTULO 3 · UNA NUEVA COMUNIDAD",location:"📍 REUNIÓN ESTUDIANTIL",title:"Reglas para todos",a:"👩🏽",an:"SOFÍA",b:"👨🏽‍💻",bn:"DIEGO",story:"El grupo está organizando una actividad académica fuera del horario habitual. Algunas personas tienen responsabilidades familiares, trabajo u otras dificultades para asistir. La reunión se programa siempre a la misma hora sin consultar.",choices:[
["Consultar la disponibilidad del grupo y buscar horarios accesibles.","Tomar en cuenta distintas circunstancias mejora la participación de toda la comunidad.",9],
["Mantener el horario porque es el más cómodo para la mayoría.","Una decisión aparentemente neutral puede excluir a quienes tienen otras responsabilidades.",-7],
["Ofrecer alternativas presenciales y digitales cuando sea posible.","Las alternativas pueden reducir barreras de participación.",8]]},
{chapter:"CAPÍTULO 3 · UNA NUEVA COMUNIDAD",location:"📍 EXPLANADA UNIVERSITARIA",title:"Una experiencia compartida",a:"👩🏻‍🔬",an:"VALERIA",b:"👩🏽",bn:"SOFÍA",story:"Durante una conversación, Valeria comparte que en ocasiones siente que debe demostrar más que otros compañeros para que reconozcan sus conocimientos. Sofía comenta que ha vivido algo parecido.",choices:[
["Escuchar sin minimizar sus experiencias y preguntar qué cambios ayudarían.","Reconoces sus experiencias y abres un diálogo constructivo.",9],
["Decir que seguramente exageran porque todos reciben el mismo trato.","Negar experiencias ajenas impide comprender los problemas y buscar soluciones.",-9],
["Proponer que el grupo establezca mecanismos para escuchar estas situaciones.","Transformas la conversación en una propuesta colectiva.",8]]},
{chapter:"CAPÍTULO 3 · UNA NUEVA COMUNIDAD",location:"📍 ASAMBLEA ESTUDIANTIL",title:"Construir una propuesta",a:"👨🏽‍💻",an:"DIEGO",b:"👩🏽",bn:"SOFÍA",story:"La facultad pide propuestas para mejorar la convivencia. Tienen poco tiempo y el grupo debe elegir qué presentar. Hay ideas sobre mentorías, sensibilización, mecanismos de atención y participación equitativa.",choices:[
["Combinar las propuestas y priorizar acciones realizables con participación estudiantil.","Una propuesta integral puede atender distintas necesidades y contar con mayor respaldo.",10],
["Elegir la primera idea sin escuchar al resto.","La rapidez puede dejar fuera perspectivas valiosas.",-6],
["Realizar una pequeña consulta y seleccionar acciones según sus resultados.","Consultar a la comunidad permite fundamentar mejor las prioridades.",9]]},
{chapter:"CAPÍTULO 3 · UNA NUEVA COMUNIDAD",location:"📍 AUDITORIO UNIVERSITARIO",title:"El futuro de la universidad",a:"👩🏻‍🔬",an:"VALERIA",b:"👨🏽‍💻",bn:"DIEGO",story:"Llega el momento de presentar el proyecto final. El equipo tiene la oportunidad de hablar sobre igualdad de género frente a otros estudiantes. Valeria propone que no sea solo una presentación, sino el inicio de un compromiso universitario.",choices:[
["Presentar resultados, escuchar opiniones y proponer compromisos verificables.","El equipo plantea acciones concretas y abre la puerta a darles seguimiento.",10],
["Hacer una presentación rápida y olvidar el tema al terminar.","La sensibilización pierde fuerza si no se conecta con acciones posteriores.",-8],
["Invitar a más estudiantes a colaborar en futuras actividades.","La participación colectiva puede dar continuidad a la iniciativa.",8]]}
];

const $ = id => document.getElementById(id);
let current = 0, score = 50, answered = false;
let soundEnabled = true;
let audioContext = null;
const sceneBackgrounds = ["aula", "campus", "campus", "cafeteria", "laboratorio", "aula", "laboratorio", "cafeteria", "campus", "explanada", "explanada", "auditorio"];
function playEffect(kind="tap"){
  if(!soundEnabled) return;
  try{
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if(!AudioCtx) return;
    audioContext = audioContext || new AudioCtx();
    if(audioContext.state === "suspended") audioContext.resume();
    const now = audioContext.currentTime;
    const tones = kind === "choice" ? [523.25,659.25] : kind === "next" ? [392,523.25,659.25] : kind === "finish" ? [523.25,659.25,783.99,1046.5] : [440];
    tones.forEach((hz,i)=>{
      const osc=audioContext.createOscillator(); const gain=audioContext.createGain();
      osc.type="square"; osc.frequency.setValueAtTime(hz,now+i*.085);
      gain.gain.setValueAtTime(.0001,now+i*.085); gain.gain.exponentialRampToValueAtTime(.045,now+i*.085+.012); gain.gain.exponentialRampToValueAtTime(.0001,now+i*.085+.12);
      osc.connect(gain); gain.connect(audioContext.destination); osc.start(now+i*.085); osc.stop(now+i*.085+.13);
    });
  }catch(e){ /* El juego sigue funcionando aunque el navegador bloquee audio. */ }
}
function toggleSound(){
  soundEnabled=!soundEnabled;
  const button=$("sound-toggle");
  button.textContent=soundEnabled?"♫ SONIDO: ACTIVADO":"♫ SONIDO: DESACTIVADO";
  button.setAttribute("aria-pressed",String(soundEnabled));
  if(soundEnabled) playEffect("tap");
}

function showScreen(id){
  ["home-screen","how-screen","game-screen","ending-screen"].forEach(screen => $(screen).classList.toggle("hidden",screen!==id));
  window.scrollTo({top:0,behavior:"smooth"});
}
function updateScore(){
  $("score-value").textContent = `${score} / 100`;
  $("score-fill").style.width = `${score}%`;
}
function startGame(){
  playEffect("next");
  current=0;score=50;answered=false;showScreen("game-screen");renderScene();
}
function renderScene(){
  answered=false;
  const s=scenes[current];
  $("scene-art").style.backgroundImage=`url(assets/${sceneBackgrounds[current]}.jpg)`;
  $("scene-art").setAttribute("aria-label",`Escenario ilustrado: ${s.location.replace("📍 ","")}`);
  $("chapter-label").textContent=s.chapter;
  $("scene-count").textContent=`${String(current+1).padStart(2,"0")} / 12`;
  $("progress-fill").style.width=`${current/scenes.length*100}%`;
  $("location-label").textContent=s.location;
  $("scene-title").textContent=s.title;
  $("story-text").textContent=s.story;
  $("char-a").textContent=s.a;$("char-a-name").textContent=s.an;
  $("char-b").textContent=s.b;$("char-b-name").textContent=s.bn;
  $("feedback").classList.add("hidden");
  $("next-btn").classList.add("hidden");
  $("choices").innerHTML="";
  s.choices.forEach((choice,i)=>{
    const button=document.createElement("button");
    button.className="choice";
    const number=document.createElement("span");
    number.className="choice-number";
    number.textContent=`0${i+1}`;
    button.append(number,document.createTextNode(" "+choice[0]));
    button.addEventListener("click",()=>choose(i));
    $("choices").appendChild(button);
  });
  updateScore();
}
function choose(i){
  if(answered)return;
  playEffect("choice");
  answered=true;
  const choice=scenes[current].choices[i];
  score=Math.max(0,Math.min(100,score+choice[2]));
  [...$("choices").children].forEach(button=>button.disabled=true);
  $("feedback").textContent="▸ CONSECUENCIA: "+choice[1];
  $("feedback").classList.remove("hidden");
  $("next-btn").textContent=current===scenes.length-1?"VER DESENLACE →":"CONTINUAR →";
  $("next-btn").classList.remove("hidden");
  updateScore();
}
function finishGame(){
  playEffect("finish");
  $("progress-fill").style.width="100%";
  $("final-score").textContent=`${score} / 100`;
  $("final-fill").style.width=`${score}%`;
  let result;
  if(score>=85)result={icon:"🏆",title:"UNA COMUNIDAD QUE TRANSFORMA",description:"Tus decisiones ayudaron a construir un entorno donde se escuchan las voces, se reconocen las capacidades y se buscan oportunidades más justas.",lesson:"La igualdad se construye con acciones cotidianas, participación, escucha y compromiso colectivo. Puedes ayudar a que otras personas también participen."};
  else if(score>=60)result={icon:"🌱",title:"UN CAMINO DE APRENDIZAJE",description:"Reconociste varias situaciones importantes y promoviste cambios. También hubo decisiones que muestran que todavía existen hábitos que vale la pena cuestionar.",lesson:"Aprender implica reconocer errores, escuchar otras perspectivas y cambiar nuestras acciones cuando descubrimos que pueden excluir a alguien."};
  else result={icon:"📖",title:"LA HISTORIA CONTINÚA",description:"Algunas decisiones mantuvieron barreras y estereotipos. Sin embargo, esta experiencia permite reconocerlos y pensar cómo actuar de otra manera.",lesson:"Los prejuicios pueden aparecer incluso sin intención. Cuestionarlos, informarse y escuchar a otras personas son pasos importantes para construir igualdad."};
  $("ending-icon").textContent=result.icon;
  $("ending-title").textContent=result.title;
  $("ending-description").textContent=result.description;
  $("lesson-text").textContent=result.lesson;
  showScreen("ending-screen");
}
$("sound-toggle").addEventListener("click",toggleSound);
$("start-btn").addEventListener("click",startGame);
$("how-btn").addEventListener("click",()=>showScreen("how-screen"));
$("back-home").addEventListener("click",()=>showScreen("home-screen"));
$("how-start").addEventListener("click",startGame);
$("quit-btn").addEventListener("click",()=>{if(confirm("¿Quieres salir de la partida? Tu progreso actual se perderá."))showScreen("home-screen")});
$("next-btn").addEventListener("click",()=>{playEffect("next");current++;if(current>=scenes.length)finishGame();else renderScene()});
$("replay-btn").addEventListener("click",startGame);
$("home-btn").addEventListener("click",()=>showScreen("home-screen"));
$("home-link").addEventListener("click",event=>{event.preventDefault();showScreen("home-screen")});
document.querySelectorAll(".year").forEach(el=>el.textContent=new Date().getFullYear());
