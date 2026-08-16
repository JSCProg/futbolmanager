/* ==========================================================================
   main.js — INICIALIZACIÓN DE game.html
   Esta página SOLO se muestra si hay una partida guardada. Si alguien la
   abre directamente sin partida en curso, se lo redirige a index.html.
   ========================================================================== */

function initNav(){
  document.querySelectorAll(".nav-btn").forEach(btn=>{
    btn.onclick = () => { currentTab = btn.dataset.tab; renderTab(); };
  });
}

function initActionFooter(){
  const btn = document.getElementById("btn-continue-flow");
  if(btn) btn.onclick = () => advanceFlow();
}

// El botón "Continuar" del pie solo tiene sentido durante la ventana de
// fichajes (el resto del flujo avanza solo con los modales).
function updateFooterVisibility(){
  const footer = document.getElementById("action-footer");
  if(!footer) return;
  footer.style.display = (game.flow.phase === "transfers") ? "block" : "none";
}

const originalRenderTab = renderTab;
renderTab = function(){
  originalRenderTab();
  updateFooterVisibility();
};

window.onload = function(){
  if(!loadGame() || !game || game.gameOver){
    window.location.href = "index.html";
    return;
  }

  initNav();
  initActionFooter();

  // Retoma la partida en el punto donde estaba
  if(game.flow.phase === "simulate_season"){
    currentTab = "liga";
    renderTab();
    simulateNextRound();
  } else if(game.flow.phase === "transfers"){
    currentTab = "fichajes";
    renderTab();
  } else {
    // fase de pretemporada interrumpida (o partida recién creada): reiniciamos ese paso
    startSeasonFlow();
  }
};
