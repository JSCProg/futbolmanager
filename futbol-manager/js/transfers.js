/* ==========================================================================
   transfers.js — COMPRAR JUGADORES
   (La venta de jugadores ya no es un botón libre en el mercado: ahora ocurre
   como parte de las decisiones que llegan durante la temporada -ver
   data-events.js / PLAYER_DECISIONS-, donde se ve el monto real de la
   oferta y la calidad del jugador antes de decidir.)
   ========================================================================== */

function buyPlayer(playerId){
  const idx = game.marketPool.findIndex(p=>p.id===playerId);
  if(idx===-1) return;
  const p = game.marketPool[idx];
  if(game.dinero < p.valor){ alert("No tenés suficiente dinero para este fichaje."); return; }
  game.dinero -= p.valor;
  game.squad.push(p);
  game.marketPool.splice(idx,1);
  game.calidad += Math.round(p.calidad/25);
  game.transfersCount++;
  game.careerPoints += 5;
  clampStats();
  saveGame();
  if(checkGameOverConditions()) return;
  renderTab();
}
