/* ==========================================================================
   start.js — INICIALIZACIÓN DE index.html
   Pantalla de inicio: nueva partida, continuar partida, o ver el resultado
   final de una carrera recién terminada (guardado en CAREER_RESULT_KEY).
   ========================================================================== */

function showStartScreen(){
  document.getElementById("screen-end").classList.remove("active");
  document.getElementById("screen-start").classList.add("active");

  const select = document.getElementById("input-club-select");
  select.innerHTML = "";
  ALL_TEAMS.forEach(t=>{
    const opt = document.createElement("option");
    opt.value = t; opt.textContent = t;
    select.appendChild(opt);
  });

  if(hasSave()){
    document.getElementById("continue-box").classList.remove("hidden");
    document.getElementById("btn-continue").onclick = () => {
      window.location.href = "game.html";
    };
  } else {
    document.getElementById("continue-box").classList.add("hidden");
  }

  document.getElementById("btn-new-game").onclick = () => {
    if(hasSave()){
      const ok = confirm("Ya tenés una partida en curso. Si empezás una nueva, se va a borrar. ¿Querés continuar?");
      if(!ok) return;
    }
    const name = document.getElementById("input-president-name").value.trim() || "Juan";
    const club = select.value;
    newGame(name, club);
    window.location.href = "game.html";
  };
}

function showEndScreen(result){
  document.getElementById("screen-start").classList.remove("active");
  document.getElementById("screen-end").classList.add("active");

  document.getElementById("end-title").textContent = result.forced ? "DIRIGENCIA TERMINADA" : "FIN DE LA CARRERA";
  document.getElementById("end-summary").innerHTML = `
    <p><b>Presidente:</b> ${result.presidentName}</p>
    <p><b>Club:</b> ${result.clubName}</p>
    <p><b>Temporadas dirigidas:</b> ${result.seasons}</p>
    <p><b>Títulos de liga:</b> ${result.titles}</p>
    <p><b>Libertadores ganadas:</b> ${result.libertadoresWon}</p>
    <p><b>Clásicos ganados:</b> ${result.clasicosGanados}</p>
    <p><b>Descensos:</b> ${result.descensos}</p>
    <p><b>Dinero generado:</b> ${money(result.moneyGenerated)}</p>
    <p><b>Fichajes realizados:</b> ${result.transfersCount}</p>
    <p><b>Escándalos:</b> ${result.scandals}</p>
    <p><b>Apostado en casino:</b> ${money(result.casinoBets)}</p>
    <p><b>Perfil de presidente:</b> ${result.perfil}</p>
    <p><b>PUNTOS TOTALES DE PRESIDENTE:</b> ${result.careerPoints}</p>
    <div class="legend">LEGADO: ${result.legend}</div>
  `;

  document.getElementById("btn-restart").onclick = () => {
    localStorage.removeItem(CAREER_RESULT_KEY);
    showStartScreen();
  };
}

window.onload = function(){
  const raw = localStorage.getItem(CAREER_RESULT_KEY);
  if(raw){
    try{
      const result = JSON.parse(raw);
      showEndScreen(result);
      return;
    }catch(e){ /* si falla, seguimos a la pantalla de inicio */ }
  }
  showStartScreen();
};
