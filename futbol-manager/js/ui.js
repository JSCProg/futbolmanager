/* ==========================================================================
   ui.js — RENDERIZADO DE PESTAÑAS Y MODALES
   ========================================================================== */

let currentTab = "club";

// Número seleccionado actualmente en la ruleta.
// null = todavía no se seleccionó ninguno.
let selectedRouletteNumber = null;


function updateTopBar(){
  document.getElementById("club-name-display").textContent = "🏟️ " + game.clubName;
  document.getElementById("season-display").textContent = `Temporada ${game.season}/15 — Pres. ${game.presidentName}`;
  document.getElementById("val-hinchada").textContent = game.hinchada;
  document.getElementById("bar-hinchada").style.width = game.hinchada+"%";
  document.getElementById("val-dinero").textContent = money(game.dinero);
  document.getElementById("val-reputacion").textContent = game.reputacion;
  document.getElementById("bar-reputacion").style.width = game.reputacion+"%";
  document.getElementById("val-calidad").textContent = game.calidad;
  document.getElementById("bar-calidad").style.width = game.calidad+"%";
  const pos = game.leagueTable.findIndex(t=>t.name===game.clubName)+1;
  document.getElementById("val-posicion").textContent = "#" + pos;
}


function renderTab(){
  updateTopBar();
  const content = document.getElementById("tab-content");

  document.querySelectorAll(".nav-btn").forEach(b=>
    b.classList.toggle("active", b.dataset.tab===currentTab)
  );

  try{
    if(currentTab==="club") content.innerHTML = renderClubTab();
    else if(currentTab==="liga") content.innerHTML = renderLigaTab();
    else if(currentTab==="fichajes") content.innerHTML = renderFichajesTab();
    else if(currentTab==="casino") content.innerHTML = renderCasinoTab();
    else if(currentTab==="noticias") content.innerHTML = renderNoticiasTab();
    else if(currentTab==="stats") content.innerHTML = renderStatsTab();

  }catch(err){

    // Si una pestaña falla al dibujarse, no dejamos que corte el flujo de la
    // temporada (partidos, eventos, etc). Volvemos a la pestaña Club y
    // dejamos el detalle del error en la consola para poder depurarlo.
    console.error(
      "Error al renderizar la pestaña '"+currentTab+"':",
      err
    );

    currentTab = "club";
    content.innerHTML = renderClubTab();
  }
}


function renderClubTab(){
  const squadSorted = [...game.squad].sort((a,b)=>b.calidad-a.calidad);
  const pos = game.leagueTable.findIndex(t=>t.name===game.clubName)+1;
  const fecha = Math.min(game.flow.round+1, game.flow.totalRounds);

  return `
    <div class="card">
      <h2>🏟️ ${game.clubName}</h2>

      <p>
        Presidente: <b>${game.presidentName}</b> —
        Temporada ${game.season} de 15 —
        Fecha ${fecha}/${game.flow.totalRounds}
      </p>

      <p>
        ❤️ Hinchada: <b>${game.hinchada}</b>
        &nbsp;
        💰 Dinero: <b>${money(game.dinero)}</b>
        &nbsp;
        👔 Reputación: <b>${game.reputacion}</b>
      </p>

      <p>
        ⚽ Calidad del plantel: <b>${game.calidad}</b>
        &nbsp;
        📍 Posición: <b>#${pos}</b>
      </p>
    </div>

    <div class="card">

      <h3>Plantel (${game.squad.length} jugadores)</h3>

      ${squadSorted.map(p=>`

        <div class="player-row">

          <div class="player-info">

            <div class="player-name">
              ${p.name}
              ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
            </div>

            <div class="player-meta">
              ${p.pos} ·
              ${p.edad} años ·
              Calidad ${p.calidad} ·
              Salario ${money(p.salario)}
            </div>

          </div>

        </div>

      `).join("") || "<p>No tenés jugadores todavía.</p>"}

    </div>
  `;
}


function renderLigaTab(){

  sortTable();

  const fecha = Math.min(
    game.flow.round+1,
    game.flow.totalRounds
  );

  const rows = game.leagueTable.map((t,i)=>{

    const isMe = t.name===game.clubName;
    const isDesc = i >= game.leagueTable.length-2;

    return `
      <tr class="${isMe?"my-team":""} ${isDesc?"descenso":""}">

        <td>${i+1}</td>
        <td>${t.name}</td>
        <td>${t.pj}</td>
        <td>${t.pg}</td>
        <td>${t.pe}</td>
        <td>${t.pp}</td>
        <td>${t.gf-t.gc}</td>
        <td><b>${t.pts}</b></td>

      </tr>
    `;

  }).join("");

  return `

    <div class="card">

      <h2>⚽ Tabla de posiciones - Liga Argentina</h2>

      <p style="font-size:0.85em; color:#666;">
        Fecha ${fecha} de ${game.flow.totalRounds}.
        Todos los equipos juegan la misma cantidad de partidos por fecha.
      </p>

      <table>

        <thead>

          <tr>
            <th>#</th>
            <th>Equipo</th>
            <th>PJ</th>
            <th>PG</th>
            <th>PE</th>
            <th>PP</th>
            <th>DIF</th>
            <th>PTS</th>
          </tr>

        </thead>

        <tbody>
          ${rows}
        </tbody>

      </table>

      <p style="
        margin-top:10px;
        font-size:0.8em;
        color:#888;
      ">
        Los dos últimos equipos descienden al finalizar la temporada.
      </p>

    </div>

  `;
}


function renderFichajesTab(){

  return `

    <div class="card">

      <h2>🛒 Ventana de fichajes</h2>

      <p>
        Dinero disponible:
        <b>${money(game.dinero)}</b>
      </p>

    </div>


    <div class="card">

      <h3>Mercado de jugadores</h3>

      ${game.marketPool.map(p=>`

        <div class="player-row">

          <div class="player-info">

            <div class="player-name">
              ${p.name}
              ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
            </div>

            <div class="player-meta">
              ${p.pos} ·
              ${p.edad} años ·
              Calidad ${p.calidad} ·
              Valor ${money(p.valor)} ·
              Salario ${money(p.salario)}
            </div>

          </div>

          <button
            class="btn btn-green"
            onclick="buyPlayer('${p.id}')"
          >
            Comprar
          </button>

        </div>

      `).join("") || "<p>No hay jugadores disponibles.</p>"}

    </div>


    <div class="card">

      <h3>Tu plantel</h3>

      <p style="
        font-size:0.85em;
        color:#666;
        margin-bottom:8px;
      ">
        Las ofertas por tus jugadores llegan como decisiones durante
        la temporada, con el monto y la calidad a la vista.
      </p>

      ${game.squad.map(p=>`

        <div class="player-row">

          <div class="player-info">

            <div class="player-name">
              ${p.name}
              ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
            </div>

            <div class="player-meta">
              ${p.pos} ·
              ${p.edad} años ·
              Calidad ${p.calidad} ·
              Valor ${money(p.valor)} ·
              Salario ${money(p.salario)}
            </div>

          </div>

        </div>

      `).join("")}

    </div>

  `;
}


/* ==========================================================================
   CASINO
   ========================================================================== */

function renderCasinoTab(){

  const redNumbers = new Set([
    1,3,5,7,9,
    12,14,16,18,
    19,21,23,25,27,
    30,32,34,36
  ]);


  // Crear botón de cada número de la ruleta.
  function numberButton(number){

    let colorClass = "";

    if(number === 0){

      colorClass = "background:#16803c;";

    }else if(redNumbers.has(number)){

      colorClass = "background:#b91c1c;";

    }else{

      colorClass = "background:#222;";
    }


    // Si este es el número seleccionado,
    // lo resaltamos en dorado.
    const isSelected =
      selectedRouletteNumber === number;


    return `
      <button
        class="roulette-number"
        style="
          ${colorClass}
          color:white;
          border:3px solid ${
            isSelected
              ? "#ffd700"
              : "rgba(255,255,255,.25)"
          };
          border-radius:5px;
          width:42px;
          height:38px;
          font-weight:bold;
          cursor:pointer;
          transform:${
            isSelected
              ? "scale(1.12)"
              : "scale(1)"
          };
          box-shadow:${
            isSelected
              ? "0 0 12px #ffd700"
              : "none"
          };
        "
        onclick="selectRouletteNumber(${number})"
      >
        ${number}
      </button>
    `;
  }


  // Crear los botones del 0 al 36.
  let rouletteNumbers = "";

  for(let i = 0; i <= 36; i++){

    rouletteNumbers += numberButton(i);

  }


  const selected = selectedRouletteNumber;


  const selectedText =
    selected === null
      ? "Ninguno"
      : selected;


  return `

    <!-- =========================================================
         CABECERA DEL CASINO
         ========================================================= -->

    <div class="card">

      <h2>🎰 CASINO DEL CLUB</h2>

      <p>
        Arriesgá dinero del club.
        Cuidado: si te descubren, tu reputación puede caer fuerte.
      </p>

      <p>
        <b>💰 Dinero disponible:</b>
        ${money(game.dinero)}
      </p>

      <p>
        <b>🎰 Total apostado:</b>
        ${money(game.casinoBets || 0)}
      </p>

    </div>


    <!-- =========================================================
         RULETA
         ========================================================= -->

    <div class="card">

      <h3>🎰 Ruleta</h3>

      <p>
        Elegí una apuesta y después indicá cuánto dinero
        querés arriesgar.
      </p>


      <!-- ROJO / NEGRO -->

      <div style="
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:8px;
        margin-bottom:8px;
      ">

        <button
          class="btn btn-red"
          onclick="playRoulette('rojo')"
        >
          🔴 ROJO
          <br>
          <small>x2</small>
        </button>


        <button
          class="btn btn-gray"
          style="background:#222;"
          onclick="playRoulette('negro')"
        >
          ⚫ NEGRO
          <br>
          <small>x2</small>
        </button>

      </div>


      <!-- PAR / IMPAR -->

      <div style="
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:8px;
        margin-bottom:8px;
      ">

        <button
          class="btn btn-primary"
          onclick="playRoulette('par')"
        >
          PAR
          <br>
          <small>x2</small>
        </button>


        <button
          class="btn btn-primary"
          onclick="playRoulette('impar')"
        >
          IMPAR
          <br>
          <small>x2</small>
        </button>

      </div>


      <!-- 1-18 / 19-36 -->

      <div style="
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:8px;
        margin-bottom:8px;
      ">

        <button
          class="btn btn-primary"
          onclick="playRoulette('bajo')"
        >
          1 - 18
          <br>
          <small>x2</small>
        </button>


        <button
          class="btn btn-primary"
          onclick="playRoulette('alto')"
        >
          19 - 36
          <br>
          <small>x2</small>
        </button>

      </div>


      <!-- DOCENAS -->

      <p style="
        margin-top:15px;
        margin-bottom:6px;
      ">
        <b>Docenas</b>
      </p>


      <div style="
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:6px;
        margin-bottom:15px;
      ">

        <button
          class="btn btn-blue"
          onclick="playRoulette('docena1')"
        >
          1 - 12
          <br>
          <small>x3</small>
        </button>


        <button
          class="btn btn-blue"
          onclick="playRoulette('docena2')"
        >
          13 - 24
          <br>
          <small>x3</small>
        </button>


        <button
          class="btn btn-blue"
          onclick="playRoulette('docena3')"
        >
          25 - 36
          <br>
          <small>x3</small>
        </button>

      </div>


      <!-- NÚMERO EXACTO -->

      <p style="
        margin-bottom:6px;
      ">
        <b>🎯 Número exacto</b>
      </p>


      <p style="
        font-size:13px;
        color:#aaa;
        margin-top:0;
      ">
        Elegí un número y apostá.
        Si acertás, paga x36.
      </p>


      <!-- NÚMEROS 0-36 -->

      <div style="
        display:flex;
        flex-wrap:wrap;
        gap:5px;
        justify-content:center;
        max-width:650px;
        margin:10px auto;
      ">

        ${rouletteNumbers}

      </div>


      <!-- NÚMERO SELECCIONADO -->

      <div style="
        text-align:center;
        margin-top:12px;
        padding:10px;
        border-radius:8px;
        background:rgba(255,255,255,.06);
      ">

        <b>Número seleccionado:</b>

        <span style="
          font-size:20px;
          margin-left:5px;
        ">
          ${selectedText}
        </span>

      </div>


      <!-- BOTÓN APOSTAR -->

      <button
        class="btn btn-green btn-big"
        style="
          width:100%;
          margin-top:12px;
        "
        onclick="playSelectedRouletteNumber()"
      >
        🎰 APOSTAR AL NÚMERO
      </button>


      <p style="
        text-align:center;
        font-size:12px;
        color:#999;
        margin-top:10px;
      ">
        La ruleta utiliza 0-36.
        El 0 es verde y favorece al casino.
      </p>

    </div>


    <!-- =========================================================
         ESTADÍSTICAS DEL CASINO
         ========================================================= -->

    <div class="card">

      <h3>📊 Tu historial en el casino</h3>

      <div style="
        display:grid;
        grid-template-columns:repeat(2,1fr);
        gap:8px;
      ">

        <div>
          🎰 Tiradas:
          <b>${game.rouletteSpins || 0}</b>
        </div>

        <div>
          🎉 Victorias:
          <b>${game.casinoWins || 0}</b>
        </div>

        <div>
          💀 Derrotas:
          <b>${game.casinoLosses || 0}</b>
        </div>

        <div>
          🔥 Racha:
          <b>${game.rouletteStreak || 0}</b>
        </div>

        <div>
          💸 Mayor apuesta:
          <b>${money(game.maxCasinoBet || 0)}</b>
        </div>

        <div>
          📈 Resultado:
          <b>${money(game.casinoProfit || 0)}</b>
        </div>

      </div>

    </div>


    <!-- =========================================================
         BLACKJACK
         ========================================================= -->

    <div class="card">

      <h3>🃏 Blackjack</h3>

      <p>
        Enfrentá al crupier del club.
        El más cercano a 21 sin pasarse gana.
      </p>

      <button
        class="btn btn-blue btn-big"
        onclick="playBlackjack()"
      >
        🃏 JUGAR BLACKJACK
      </button>

    </div>

  `;
}


/* ==========================================================================
   SELECCIÓN DE NÚMERO DE RULETA
   ========================================================================== */

function selectRouletteNumber(number){

  selectedRouletteNumber = number;

  renderTab();
}


/* ==========================================================================
   APOSTAR AL NÚMERO SELECCIONADO
   ========================================================================== */

function playSelectedRouletteNumber(){

  if(selectedRouletteNumber === null){

    alert("Primero elegí un número.");

    return;
  }

  playRoulette(
    "numero",
    selectedRouletteNumber
  );
}


function renderNoticiasTab(){

  return `

    <div class="card">

      <h2>📰 Diario del club</h2>

      ${game.news.map(n=>`

        <div
          class="newspaper"
          style="margin-bottom:12px;"
        >

          <h2>${n.headline}</h2>

          <p style="
            font-size:0.85em;
            color:#666;
          ">
            Temporada ${n.season}
          </p>

          <p>${n.body}</p>

        </div>

      `).join("") || "<p>Todavía no hay noticias.</p>"}

    </div>

  `;
}


function renderStatsTab(){

  const perfil =
    topPersonalityTrait(game.personality);

  return `

    <div class="card">

      <h2>📊 Estadísticas de tu gestión</h2>

      <p>
        🏆 Títulos de liga:
        <b>${game.titles}</b>
      </p>

      <p>
        🌎 Libertadores ganadas:
        <b>${game.libertadoresWon}</b>
      </p>

      <p>
        ⚔️ Clásicos ganados:
        <b>${game.clasicosGanados}</b>
      </p>

      <p>
        📉 Descensos:
        <b>${game.descensos}</b>
      </p>

      <p>
        💵 Dinero generado:
        <b>${money(game.moneyGenerated)}</b>
      </p>

      <p>
        🛒 Fichajes realizados:
        <b>${game.transfersCount}</b>
      </p>

      <p>
        ⚠️ Escándalos:
        <b>${game.scandals}</b>
      </p>

      <p>
        🎰 Apostado en casino:
        <b>${money(game.casinoBets)}</b>
      </p>

      <p>
        ⭐ Puntos de carrera:
        <b>${game.careerPoints}</b>
      </p>

      <p>
        🎭 Perfil actual:
        <b>${perfil}</b>
      </p>

    </div>

  `;
}


/* ==========================================================================
   MODALES GENÉRICOS
   ========================================================================== */

function showModalRaw(node){

  const overlay =
    document.getElementById("modal-overlay");

  const content =
    document.getElementById("modal-content");

  content.innerHTML = "";

  content.appendChild(node);

  overlay.classList.remove("hidden");
}


function closeModal(){

  document
    .getElementById("modal-overlay")
    .classList.add("hidden");
}


function showModalEvent({title, text, options}){

  const box =
    document.createElement("div");

  box.innerHTML = `
    <div class="modal-title">
      ${title}
    </div>

    <div class="modal-text">
      ${text}
    </div>
  `;


  options.forEach(opt=>{

    const btn =
      document.createElement("button");

    btn.className = "option-btn";

    btn.textContent = opt.label;

    btn.onclick = opt.onClick;

    box.appendChild(btn);

  });


  showModalRaw(box);
}


function showNewspaper(type, body, onClose){

  const headline =
    pickHeadlineType(
      type==="bueno"
        ? 5
        : type==="malo"
          ? -5
          : 0
    );


  const box =
    document.createElement("div");


  box.innerHTML = `

    <div class="newspaper">

      <h2>${headline}</h2>

      <p>${body}</p>

    </div>

    <button
      class="btn btn-primary btn-big"
      id="news-ok"
    >
      CONTINUAR
    </button>

  `;


  showModalRaw(box);


  box.querySelector("#news-ok").onclick = () => {

    closeModal();

    renderTab();

    onClose && onClose();

  };

}


function showInfoModal(title, text, onClose){

  const box =
    document.createElement("div");


  box.innerHTML = `

    <div class="modal-title">
      ${title}
    </div>

    <div class="modal-text">
      ${text}
    </div>

    <button
      class="btn btn-primary btn-big"
      id="info-ok"
    >
      CONTINUAR
    </button>

  `;


  showModalRaw(box);


  box.querySelector("#info-ok").onclick = () => {

    closeModal();

    onClose && onClose();

  };

}