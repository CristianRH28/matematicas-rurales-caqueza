const lessons = {
  4: [
    { id:'4-operaciones', icon:'＋', title:'Operaciones en la tienda', description:'Suma, resta y multiplica cantidades usando productos de una tienda local.', time:'6 min', example:'Si una familia compra 4 canastas con 12 naranjas cada una, obtiene 4 × 12 = 48 naranjas.', questions:[
      { text:'En una tienda hay 6 cajas con 8 huevos cada una. ¿Cuántos huevos hay en total?', options:['14','42','48','56'], answer:2, explanation:'Se multiplican 6 cajas por 8 huevos: 6 × 8 = 48.' },
      { text:'Una cosecha tenía 125 mazorcas y se vendieron 47. ¿Cuántas quedan?', options:['78','82','88','172'], answer:0, explanation:'Se resta la cantidad vendida: 125 − 47 = 78.' }
    ]},
    { id:'4-fracciones', icon:'½', title:'Fracciones de una cosecha', description:'Reconoce mitades, cuartos y fracciones equivalentes en situaciones sencillas.', time:'7 min', example:'Dividir 12 tomates en 4 grupos iguales significa que cada grupo representa 1/4 y contiene 3 tomates.', questions:[
      { text:'Una canasta tiene 16 frutas. La mitad son manzanas. ¿Cuántas manzanas hay?', options:['4','6','8','12'], answer:2, explanation:'La mitad de 16 se obtiene dividiendo entre 2: 16 ÷ 2 = 8.' },
      { text:'¿Qué fracción representa 3 partes de un terreno dividido en 4 partes iguales?', options:['1/3','3/4','4/3','1/4'], answer:1, explanation:'Se toman 3 de las 4 partes iguales, por eso la fracción es 3/4.' }
    ]},
    { id:'4-medicion', icon:'▰', title:'Medición del terreno', description:'Compara longitudes y calcula perímetros de espacios rectangulares.', time:'7 min', example:'El perímetro de un huerto de 5 m por 3 m es 5 + 3 + 5 + 3 = 16 m.', questions:[
      { text:'Un corral rectangular mide 6 m de largo y 4 m de ancho. ¿Cuál es su perímetro?', options:['10 m','20 m','24 m','28 m'], answer:1, explanation:'Se suman todos los lados: 6 + 4 + 6 + 4 = 20 m.' },
      { text:'¿Cuántos centímetros hay en 3 metros?', options:['30','300','3.000','33'], answer:1, explanation:'Cada metro tiene 100 cm, entonces 3 × 100 = 300 cm.' }
    ]}
  ],
  5: [
    { id:'5-decimales', icon:'0,5', title:'Decimales en el mercado', description:'Suma y compara valores decimales presentes en pesos y medidas.', time:'7 min', example:'Una bolsa de 1,5 kg y otra de 2,25 kg pesan juntas 3,75 kg.', questions:[
      { text:'¿Cuál es el resultado de 2,5 + 1,75?', options:['3,25','4,25','4,75','3,75'], answer:1, explanation:'Al alinear las comas: 2,50 + 1,75 = 4,25.' },
      { text:'¿Cuál cantidad es mayor?', options:['3,08 kg','3,8 kg','3,18 kg','3,28 kg'], answer:1, explanation:'3,8 equivale a 3,80 y es mayor que las demás cantidades.' }
    ]},
    { id:'5-fracciones', icon:'¾', title:'Fracciones equivalentes', description:'Compara fracciones y reconoce diferentes maneras de representar una cantidad.', time:'8 min', example:'2/4 y 1/2 representan la misma cantidad porque ambas equivalen a la mitad.', questions:[
      { text:'¿Cuál fracción es equivalente a 1/2?', options:['2/3','2/4','3/4','1/3'], answer:1, explanation:'Al multiplicar numerador y denominador de 1/2 por 2 se obtiene 2/4.' },
      { text:'¿Cuál fracción es mayor?', options:['1/4','3/4','2/8','1/2'], answer:1, explanation:'Al comparar las partes, 3/4 representa la mayor cantidad.' }
    ]},
    { id:'5-problemas', icon:'?', title:'Retos de la comunidad', description:'Resuelve problemas de varias operaciones y analiza la información disponible.', time:'9 min', example:'Si 5 familias reciben 6 plantas cada una, se necesitan 5 × 6 = 30 plantas.', questions:[
      { text:'Se empacan 96 productos en cajas de 8. ¿Cuántas cajas se necesitan?', options:['10','11','12','14'], answer:2, explanation:'Se divide la cantidad total por la capacidad: 96 ÷ 8 = 12.' },
      { text:'Un sendero tiene 240 m. Ya se recorrieron 3/4. ¿Cuántos metros se recorrieron?', options:['60 m','120 m','180 m','200 m'], answer:2, explanation:'La cuarta parte de 240 es 60; tres partes son 60 × 3 = 180 m.' }
    ]}
  ]
};

const state = { grade: 4, completed: JSON.parse(localStorage.getItem('mr-completed') || '{}'), currentLesson:null, question:0, score:0, answered:false };
const topicGrid = document.querySelector('#topicGrid');
const dialog = document.querySelector('#lessonDialog');
const lessonContent = document.querySelector('#lessonContent');
const toast = document.querySelector('#toast');
let installPrompt = null;

function renderTopics(){
  topicGrid.innerHTML = lessons[state.grade].map((lesson,index)=>{
    const done = state.completed[lesson.id];
    return `<article class="topic-card ${done?'completed':''}">
      <div class="topic-icon" aria-hidden="true">${lesson.icon}</div>
      <p class="eyebrow">Tema ${index+1} · ${state.grade}°</p>
      <h3>${lesson.title}</h3><p>${lesson.description}</p>
      <div class="topic-meta"><span class="tag">${lesson.time}</span><span class="tag">${lesson.questions.length} ejercicios</span>${done?'<span class="tag">Completado</span>':''}</div>
      <button class="button ${done?'button-secondary':'button-primary'}" data-lesson="${lesson.id}">${done?'Practicar otra vez':'Abrir actividad'}</button>
    </article>`;
  }).join('');
  topicGrid.querySelectorAll('[data-lesson]').forEach(btn=>btn.addEventListener('click',()=>openLesson(btn.dataset.lesson)));
}

function openLesson(id){
  state.currentLesson = Object.values(lessons).flat().find(x=>x.id===id);
  state.question=0; state.score=0; state.answered=false;
  renderQuestion(true); dialog.showModal();
}

function renderQuestion(showIntro=false){
  const lesson=state.currentLesson, q=lesson.questions[state.question];
  lessonContent.innerHTML = `<div class="lesson-head"><p class="eyebrow">Actividad ${state.grade}°</p><h2 id="lessonTitle">${lesson.title}</h2><p>${lesson.description}</p></div>
    ${showIntro?`<div class="lesson-example"><strong>Ejemplo:</strong> ${lesson.example}</div>`:''}
    <p class="question-count">Pregunta ${state.question+1} de ${lesson.questions.length}</p>
    <h3>${q.text}</h3>
    <div class="options">${q.options.map((o,i)=>`<button class="option" data-option="${i}">${o}</button>`).join('')}</div>
    <div id="feedback" class="feedback" aria-live="polite">Selecciona una respuesta.</div>
    <div class="lesson-actions"><button id="nextQuestion" class="button button-primary" disabled>${state.question===lesson.questions.length-1?'Ver resultado':'Siguiente'}</button></div>`;
  lessonContent.querySelectorAll('.option').forEach(b=>b.addEventListener('click',()=>answer(Number(b.dataset.option))));
  document.querySelector('#nextQuestion').addEventListener('click',nextQuestion);
}

function answer(index){
  if(state.answered) return;
  state.answered=true;
  const q=state.currentLesson.questions[state.question];
  const options=[...lessonContent.querySelectorAll('.option')];
  options[index].classList.add('selected'); options.forEach(x=>x.disabled=true);
  const feedback=document.querySelector('#feedback');
  if(index===q.answer){ state.score++; feedback.className='feedback correct'; feedback.textContent=`¡Muy bien! ${q.explanation}`; }
  else { feedback.className='feedback incorrect'; feedback.textContent=`Revisemos: ${q.explanation}`; options[q.answer].classList.add('selected'); }
  document.querySelector('#nextQuestion').disabled=false;
}

function nextQuestion(){
  if(state.question < state.currentLesson.questions.length-1){ state.question++; state.answered=false; renderQuestion(false); }
  else finishLesson();
}

function finishLesson(){
  const total=state.currentLesson.questions.length;
  state.completed[state.currentLesson.id]={score:state.score,total,date:new Date().toISOString()};
  localStorage.setItem('mr-completed',JSON.stringify(state.completed));
  lessonContent.innerHTML=`<div class="lesson-result"><p class="eyebrow">Actividad finalizada</p><h2 id="lessonTitle">¡Buen trabajo!</h2><div class="result-score">${state.score}/${total}</div><p>${state.score===total?'Comprendiste muy bien este tema.':'Puedes practicar nuevamente para reforzar el tema.'}</p><button id="finishButton" class="button button-primary">Volver a los temas</button></div>`;
  document.querySelector('#finishButton').addEventListener('click',()=>dialog.close());
  renderTopics(); updateProgress();
}

function updateProgress(){
  const count=Object.keys(state.completed).length, total=Object.values(lessons).flat().length, percent=Math.round(count/total*100);
  document.querySelector('#progressPercent').textContent=`${percent}%`;
  document.querySelector('#completedCount').textContent=count;
  document.querySelector('#totalCount').textContent=total;
  document.querySelector('#progressBar').style.width=`${percent}%`;
  document.querySelector('#progressRing').style.setProperty('--p',`${percent}%`);
  document.querySelector('#progressMessage').textContent=count===0?'Elige un grado para comenzar tu recorrido.':count===total?'Completaste todos los temas disponibles. Puedes repetirlos cuando quieras.':'Continúa practicando para completar la ruta.';
}

function updateConnection(){
  const el=document.querySelector('#connectionStatus');
  const online=navigator.onLine; el.classList.toggle('offline',!online); el.innerHTML=`<span></span> ${online?'En línea':'Sin conexión'}`;
  showToast(online?'Conexión restablecida.':'Modo sin conexión activado.');
}
function showToast(message){ toast.textContent=message; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2600); }

document.querySelectorAll('.grade-tab').forEach(tab=>tab.addEventListener('click',()=>{
  state.grade=Number(tab.dataset.grade);
  document.querySelectorAll('.grade-tab').forEach(x=>{x.classList.toggle('active',x===tab);x.setAttribute('aria-selected',x===tab?'true':'false');});
  renderTopics();
}));
document.querySelector('#resetButton').addEventListener('click',()=>{
  if(confirm('¿Deseas borrar todo el progreso guardado en este dispositivo?')){ state.completed={}; localStorage.removeItem('mr-completed'); renderTopics(); updateProgress(); showToast('Progreso eliminado.'); }
});
window.addEventListener('online',updateConnection); window.addEventListener('offline',updateConnection);
window.addEventListener('beforeinstallprompt',event=>{ event.preventDefault(); installPrompt=event; document.querySelector('#installButton').hidden=false; });
document.querySelector('#installButton').addEventListener('click',async()=>{ if(!installPrompt)return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt=null; document.querySelector('#installButton').hidden=true; });
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
renderTopics(); updateProgress(); updateConnection();
