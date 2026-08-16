/* ==========================================================================
   minigames.js — LOS 4 MINIJUEGOS
   Cada minijuego devuelve un resultado: 'excelente','bueno','normal','malo','desastroso'
   ========================================================================== */

function playMinigamePenal(onResult){
  const box = document.createElement("div");
  box.innerHTML = `
    <div class="modal-title">⚽ ¡PENAL DECISIVO!</div>
    <div class="modal-text">Elegí dónde patear. El arquero rival también elige una zona al azar.</div>
    <div class="minigame-arco">
      <div class="arco-zone" data-z="0">⬅️</div>
      <div class="arco-zone" data-z="1">⬆️</div>
      <div class="arco-zone" data-z="2">➡️</div>
    </div>
  `;
  showModalRaw(box);
  box.querySelectorAll(".arco-zone").forEach(el=>{
    el.onclick = () => {
      const chosen = parseInt(el.dataset.z);
      const gkZone = randInt(0,2);
      let outcome;
      if(chosen !== gkZone) outcome = Math.random()<0.85 ? "excelente" : "bueno";
      else outcome = Math.random()<0.4 ? "normal" : "malo";
      closeModal();
      onResult(outcome);
    };
  });
}

function playMinigamePrecision(title, onResult){
  const box = document.createElement("div");
  box.innerHTML = `
    <div class="modal-title">🎯 ${title}</div>
    <div class="modal-text">Hacé clic cuando el indicador esté en la zona verde.</div>
    <div class="precision-track">
      <div class="precision-zone" style="left:40%; width:20%;"></div>
      <div class="precision-indicator" id="precision-ind" style="left:0%;"></div>
    </div>
    <button class="btn btn-primary btn-big" id="precision-btn">¡CLIC!</button>
  `;
  showModalRaw(box);
  const ind = box.querySelector("#precision-ind");
  let pos = 0, dir = 1;
  const interval = setInterval(()=>{
    pos += dir*3.2;
    if(pos>=98){dir=-1;} if(pos<=0){dir=1;}
    ind.style.left = pos+"%";
  }, 16);
  box.querySelector("#precision-btn").onclick = () => {
    clearInterval(interval);
    let outcome;
    if(pos>=40 && pos<=60) outcome = "excelente";
    else if(pos>=30 && pos<=70) outcome = "bueno";
    else if(pos>=15 && pos<=85) outcome = "normal";
    else outcome = Math.random()<0.5 ? "malo" : "desastroso";
    closeModal();
    onResult(outcome);
  };
}

function playMinigameTactica(rivalName, onResult){
  const tips = [
    "El rival ataca principalmente por las bandas.",
    "El rival tiene un mediocampo muy físico.",
    "El rival depende mucho de su goleador estrella.",
    "El rival suele salir jugando desde el arquero."
  ];
  const box = document.createElement("div");
  box.innerHTML = `
    <div class="modal-title">📋 Táctica vs ${rivalName}</div>
    <div class="modal-text">${pick(tips)}</div>
    <button class="option-btn" data-o="0">Presionar por el centro</button>
    <button class="option-btn" data-o="1">Cerrar las bandas</button>
    <button class="option-btn" data-o="2">Jugar al contraataque</button>
  `;
  showModalRaw(box);
  box.querySelectorAll(".option-btn").forEach(btn=>{
    btn.onclick = () => {
      const r = Math.random();
      let outcome;
      if(r<0.35) outcome = "excelente";
      else if(r<0.65) outcome = "bueno";
      else if(r<0.85) outcome = "normal";
      else outcome = "malo";
      closeModal();
      onResult(outcome);
    };
  });
}

const DECLARACION_PREGUNTAS = [
  "¿Cree que el equipo está a la altura para pelear el campeonato?",
  "¿Qué le responde a los hinchas que piden un cambio de rumbo?",
  "¿Cómo evalúa el nivel del plantel de cara a lo que viene?",
  "¿Qué opina de las críticas de la prensa esta semana?"
];

function playMinigameDeclaracion(onResult){
  const pregunta = pick(DECLARACION_PREGUNTAS);
  const box = document.createElement("div");
  box.innerHTML = `
    <div class="modal-title">🎙️ Rueda de prensa</div>
    <div class="modal-text">Un periodista pregunta: "${pregunta}"<br><br>
    Hacé clic cuando el indicador esté en la <b style="color:#2e7d32">zona verde</b> para dar la respuesta más equilibrada y efectiva.</div>
    <div class="precision-track">
      <div class="precision-zone" style="left:38%; width:24%;"></div>
      <div class="precision-indicator" id="pol-ind" style="left:0%;"></div>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:0.75em; color:#888; margin-top:-12px; margin-bottom:12px;">
      <span>😴 Sin filo</span><span>✅ Justo a tono</span><span>🔥 Se te fue la mano</span>
    </div>
    <button class="btn btn-primary btn-big" id="pol-btn">RESPONDER</button>
  `;
  showModalRaw(box);
  const ind = box.querySelector("#pol-ind");
  let pos = 0, dir=1;
  const interval = setInterval(()=>{
    pos += dir*2.6;
    if(pos>=98){dir=-1;} if(pos<=0){dir=1;}
    ind.style.left = pos+"%";
  },16);
  box.querySelector("#pol-btn").onclick = () => {
    clearInterval(interval);
    let outcome;
    if(pos>=38 && pos<=62){ outcome = "excelente"; game.hinchada += 4; game.reputacion += 2; }
    else if(pos>=25 && pos<=75){ outcome = "bueno"; game.reputacion += 1; }
    else if(pos<10 || pos>90){ outcome = "desastroso"; game.reputacion -= 8; }
    else { outcome = "malo"; game.hinchada -= 2; }
    clampStats();
    closeModal();
    onResult(outcome);
  };
}
function playMinigamePizarra(onResult){
  const arrows = ["⬆️", "➡️", "⬇️", "⬅️"];
  const sequence = [];

  for(let i = 0; i < 4; i++){
    sequence.push(arrows[randInt(0, arrows.length - 1)]);
  }

  const box = document.createElement("div");

  box.innerHTML = `
    <div class="modal-title">🧠 ¡PIZARRA DEL DT!</div>
    <div class="modal-text">
      Mirá la jugada y memorizala.
    </div>

    <div id="pizarra-sequence"
         style="font-size:2.5em; text-align:center; margin:25px 0;">
      ${sequence.join(" ")}
    </div>

    <div id="pizarra-buttons"
         style="display:none; grid-template-columns:repeat(4,1fr); gap:8px;">
      ${arrows.map((arrow, i) => `
        <button class="option-btn pizarra-btn" data-arrow="${arrow}">
          ${arrow}
        </button>
      `).join("")}
    </div>

    <div id="pizarra-status"
         style="text-align:center; margin-top:15px; font-weight:bold;">
    </div>
  `;

  showModalRaw(box);

  const sequenceBox = box.querySelector("#pizarra-sequence");
  const buttonsBox = box.querySelector("#pizarra-buttons");
  const status = box.querySelector("#pizarra-status");

  let userSequence = [];
  let active = false;

  setTimeout(() => {
    sequenceBox.textContent = "¡REPETÍ LA JUGADA!";
    buttonsBox.style.display = "grid";
    active = true;
  }, 1300);

  box.querySelectorAll(".pizarra-btn").forEach(btn => {
    btn.onclick = () => {
      if(!active) return;

      const chosen = btn.dataset.arrow;
      userSequence.push(chosen);

      const index = userSequence.length - 1;

      if(chosen !== sequence[index]){
        active = false;

        status.textContent = "❌ Te equivocaste de jugada.";

        let outcome;

        if(userSequence.length === 1){
          outcome = "desastroso";
        } else if(userSequence.length === 2){
          outcome = "malo";
        } else {
          outcome = "normal";
        }

        setTimeout(() => {
          closeModal();
          onResult(outcome);
        }, 600);

        return;
      }

      if(userSequence.length === sequence.length){
        active = false;
        status.textContent = "✅ ¡JUGADA PERFECTA!";

        setTimeout(() => {
          closeModal();
          onResult("excelente");
        }, 600);
      }
    };
  });
}
function playMinigameCorrida(onResult){
  const directions = [
    {id:"left", icon:"⬅️"},
    {id:"center", icon:"⬆️"},
    {id:"right", icon:"➡️"}
  ];

  let round = 0;
  let correct = 0;

  const box = document.createElement("div");

  box.innerHTML = `
    <div class="modal-title">🏃 ¡CORRIDA DEL NUEVE!</div>

    <div class="modal-text" id="corrida-text">
      Elegí por dónde pasar.
    </div>

    <div id="corrida-field"
         style="
           text-align:center;
           font-size:2em;
           margin:25px 0;
           letter-spacing:20px;
         ">
      🟥     ⚽     🟥
    </div>

    <div id="corrida-buttons"
         style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
      ${directions.map(d => `
        <button class="option-btn corrida-btn" data-dir="${d.id}">
          ${d.icon}
        </button>
      `).join("")}
    </div>

    <div id="corrida-status"
         style="text-align:center; margin-top:15px;">
      0 / 3
    </div>
  `;

  showModalRaw(box);

  const status = box.querySelector("#corrida-status");
  const text = box.querySelector("#corrida-text");

  function nextRound(){
    round++;

    if(round > 3){
      let outcome;

      if(correct === 3) outcome = "excelente";
      else if(correct === 2) outcome = "bueno";
      else if(correct === 1) outcome = "normal";
      else outcome = "desastroso";

      closeModal();
      onResult(outcome);
      return;
    }

    const correctDirection =
      directions[randInt(0, directions.length - 1)].id;

    box.querySelectorAll(".corrida-btn").forEach(btn => {
      btn.dataset.correct =
        btn.dataset.dir === correctDirection ? "true" : "false";
    });

    text.textContent = `⚡ ¡Jugada ${round}! Elegí rápido por dónde pasar.`;
    status.textContent = `${correct} / 3`;
  }

  box.querySelectorAll(".corrida-btn").forEach(btn => {
    btn.onclick = () => {
      if(btn.dataset.correct === "true"){
        correct++;
        status.textContent = `${correct} / 3`;
        text.textContent = "🔥 ¡Dejó pagando al defensor!";
      } else {
        text.textContent = "😵 ¡Se fue por el camino equivocado!";
      }

      setTimeout(nextRound, 350);
    };
  });

  nextRound();
}
function playMinigameTateti(onResult){
  const board = Array(9).fill(null);
  let playerTurn = true;
  let gameFinished = false;

  const box = document.createElement("div");

  box.innerHTML = `
    <div class="modal-title">🧩 ¡TA-TE-TI CONTRA EL RIVAL!</div>

    <div class="modal-text" id="tateti-status">
      Empezás vos.
    </div>

    <div id="tateti-board"
         style="
           display:grid;
           grid-template-columns:repeat(3,80px);
           grid-template-rows:repeat(3,80px);
           gap:6px;
           justify-content:center;
           margin:20px auto;
         ">
      ${Array.from({length:9}, (_, i) => `
        <button
          class="tateti-cell"
          data-index="${i}"
          style="
            font-size:2em;
            font-weight:bold;
            cursor:pointer;
          ">
        </button>
      `).join("")}
    </div>
  `;

  showModalRaw(box);

  const cells = box.querySelectorAll(".tateti-cell");
  const status = box.querySelector("#tateti-status");

  function checkWinner(){
    const combinations = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    for(const combo of combinations){
      const [a,b,c] = combo;

      if(
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ){
        return board[a];
      }
    }

    if(board.every(cell => cell !== null)){
      return "empate";
    }

    return null;
  }

  function render(){
    cells.forEach((cell, i) => {
      cell.textContent = board[i] || "";
    });
  }

  function finish(result){
    gameFinished = true;

    let outcome;

    if(result === "⚽"){
      outcome = "excelente";
      status.textContent = "🏆 ¡GANASTE EL PARTIDO!";
    } else if(result === "🟥"){
      outcome = "malo";
      status.textContent = "😵 El rival te ganó.";
    } else {
      outcome = "normal";
      status.textContent = "🤝 Empataron.";
    }

    setTimeout(() => {
      closeModal();
      onResult(outcome);
    }, 800);
  }

  function rivalMove(){
    if(gameFinished) return;

    const empty = [];

    board.forEach((cell, i) => {
      if(cell === null) empty.push(i);
    });

    if(empty.length === 0) return;

    const randomIndex = empty[randInt(0, empty.length - 1)];

    board[randomIndex] = "🟥";

    render();

    const winner = checkWinner();

    if(winner){
      finish(winner);
      return;
    }

    playerTurn = true;
    status.textContent = "⚽ Tu turno.";
  }

  cells.forEach(cell => {
    cell.onclick = () => {
      if(!playerTurn || gameFinished) return;

      const index = parseInt(cell.dataset.index);

      if(board[index] !== null) return;

      board[index] = "⚽";
      playerTurn = false;

      render();

      const winner = checkWinner();

      if(winner){
        finish(winner);
        return;
      }

      status.textContent = "🟥 El rival piensa...";

      setTimeout(rivalMove, 350);
    };
  });

  render();
}let lastMinigame = null;

function pickRandomMinigame(opponent){

  const minigames = [
    (cb) => playMinigamePenal(cb),

    (cb) => playMinigamePrecision(
      "🎯 ¡DEFINICIÓN CLAVE!",
      cb
    ),

    (cb) => playMinigameTactica(
      opponent,
      cb
    ),

    (cb) => playMinigameDeclaracion(cb),

    (cb) => playMinigamePizarra(cb),

    (cb) => playMinigameCorrida(cb),

    (cb) => playMinigameTateti(cb)
  ];

  let available = minigames;

  // Evita que salga el mismo minijuego dos veces seguidas
  if(lastMinigame !== null){
    available = minigames.filter(fn => fn !== lastMinigame);
  }

  const selected = pick(available);

  lastMinigame = selected;

  return selected;
}
// Convierte el resultado de un minijuego en un modificador numérico de calidad para el partido
function minigameBonus(outcome){
  switch(outcome){
    case "excelente": return 22;
    case "bueno": return 10;
    case "normal": return 0;
    case "malo": return -10;
    case "desastroso": return -22;
    default: return 0;
  }
}
