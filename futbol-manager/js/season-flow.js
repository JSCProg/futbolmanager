/* ==========================================================================
   season-flow.js — EL HILO CONDUCTOR DE CADA TEMPORADA
   Orden: inicio -> evento de pretemporada -> fichajes -> pago de sueldos ->
   15 fechas de liga (fixture real) -> resumen unificado (liga+copa+balance) ->
   Libertadores si corresponde -> descensos/ascensos -> siguiente temporada.
   ========================================================================== */

function startSeasonFlow(){
  game.flow.phase = "preseason_event";
  game.flow.round = 0;
  game.flow.playerDecisionsShown = 0;
  game.flow.seasonStartMoney = game.dinero;
  game.flow.seasonUpkeepPaid = 0;
  game.flow.seasonTicketRevenue = 0;
  game.flow.seasonQualityModifier = 0;
  currentTab = "club";
  renderTab();
  saveGame();

  showInfoModal(`📅 Comienza la temporada ${game.season}`,
    `${game.clubName} arranca una nueva temporada. Presupuesto disponible: ${money(game.dinero)}.`,
    () => triggerRandomEvent(() => {
      if(checkGameOverConditions()) return;
      triggerSeasonBoost(() => {
        if(checkGameOverConditions()) return;
        triggerMajorEventIfDue(() => {
          if(checkGameOverConditions()) return;
          game.flow.phase = "transfers";
          currentTab = "fichajes";
          refreshMarketPool();
          renderTab();
          saveGame();
        });
      });
    })
  );
}

// Se llama al tocar el botón "Continuar" en la pantalla principal
function advanceFlow(){
  if(!game || game.gameOver) return;
  const phase = game.flow.phase;
if(phase === "round_pause"){
  game.flow.phase = "simulate_season";
  saveGame();
  simulateNextRound();
  return;
}
  if(phase === "transfers"){
    applySeasonFinances();
    if(checkGameOverConditions()) return;
    game.flow.phase = "simulate_season";
    game.flow.schedule = generateRoundRobinSchedule(game.leagueTable.map(t=>t.name));
    game.flow.round = 0;
    // reset de estadísticas de la tabla para la nueva temporada
    game.leagueTable.forEach(t=>{ t.pj=0;t.pg=0;t.pe=0;t.pp=0;t.gf=0;t.gc=0;t.pts=0; });
    currentTab = "liga";
    renderTab();
    saveGame();
    simulateNextRound();
    return;
  }
  // Durante "simulate_season" el juego avanza solo (partidos y modales),
  // el botón continuar no hace nada especial en esa fase.
}

// Se cobran las entradas de la temporada y se pagan los sueldos del plantel.
// Los ingresos por entradas dependen directamente de la hinchada: un club con
// más apoyo genera más ingresos, así las decisiones que suben o bajan la
// hinchada tienen un impacto financiero real temporada a temporada.
function applySeasonFinances(){
  const totalSalaries = game.squad.reduce((s,p)=>s+p.salario,0);
  const ticketRevenue = Math.round(game.hinchada * 1200);
  game.dinero += ticketRevenue;
  game.dinero -= totalSalaries;
  game.moneyGenerated += ticketRevenue;
  game.flow.seasonUpkeepPaid = totalSalaries;
  game.flow.seasonTicketRevenue = ticketRevenue;
  clampStats();
  saveGame();
}

/* --------------------------------------------------------------------------
   SIMULACIÓN DE LAS 15 FECHAS (fixture real, todos juegan la misma cantidad)
   -------------------------------------------------------------------------- */
function simulateNextRound(){
  if(checkGameOverConditions()) return;
  const schedule = game.flow.schedule;
  const roundIndex = game.flow.round;

  if(roundIndex >= schedule.length){
    // Terminaron las 15 fechas
    sortTable();
    game.posicion = game.leagueTable.findIndex(t=>t.name===game.clubName)+1;
    game.flow.phase = "season_summary";
    renderTab();
    resolveEndOfLeaguePhase();
    return;
  }

  const roundPairs = schedule[roundIndex];
  const myMatch = findMyMatchInRound(roundPairs);
  const important = isImportantMatch(myMatch.opponent, roundIndex, schedule.length);

  // decisión de jugador cada tanto (máximo 2 por temporada)
  if(roundIndex>0 && roundIndex % 5 === 0 && game.flow.playerDecisionsShown < 2 && Math.random()<0.6){
    game.flow.playerDecisionsShown++;
    triggerPlayerDecision(() => playMyMatch());
    return;
  }
  playMyMatch();

  function playMyMatch(){
 if(important && Math.random() < 0.55){

  const minigameFn = pickRandomMinigame(myMatch.opponent);

  showInfoModal(
    important==="clasico"
      ? `🔥 ¡CLÁSICO! vs ${myMatch.opponent}`
      : important==="final_fecha"
        ? `🏁 Última fecha vs ${myMatch.opponent}`
        : `⚔️ Partido clave vs ${myMatch.opponent}`,

    `Este partido puede definir mucho. ¡Prestá atención!`,

    () => {
      minigameFn((outcome) => {
        resolveRound(
          roundPairs,
          myMatch,
          minigameBonus(outcome),
          important
        );
      });
    }
  );

} else {
  resolveRound(roundPairs, myMatch, 0, important);
}
  }
  
}

function resolveRound(roundPairs, myMatch, bonus, important){
  // 1) resolver mi partido
  const myQuality = game.calidad + bonus + (game.flow.seasonQualityModifier || 0);
  const rivalEntry = game.leagueTable.find(t=>t.name===myMatch.opponent);
  let homeQ, awayQ, homeName, awayName;
  if(myMatch.isHome){ homeQ = myQuality; awayQ = rivalEntry.quality; homeName = game.clubName; awayName = myMatch.opponent; }
  else { homeQ = rivalEntry.quality; awayQ = myQuality; homeName = myMatch.opponent; awayName = game.clubName; }
  const res = simulateMatch(homeQ, awayQ);
  applyResultToTable(homeName, awayName, res.homeGoals, res.awayGoals);

  const myWon = (myMatch.isHome && res.result==="home") || (!myMatch.isHome && res.result==="away");
  const myLost = (myMatch.isHome && res.result==="away") || (!myMatch.isHome && res.result==="home");
  game.careerPoints += myWon ? 3 : res.result==="draw" ? 1 : 0;

  if(important==="clasico" && myWon){ game.clasicosGanados++; game.hinchada += 8; game.careerPoints += 10; }
  else if(important==="clasico" && myLost){ game.hinchada -= 8; }
  clampStats();

  const myGoals = myMatch.isHome ? res.homeGoals : res.awayGoals;
  const rivalGoals = myMatch.isHome ? res.awayGoals : res.homeGoals;
  const scoreText = myMatch.isHome
    ? `${game.clubName} ${myGoals} - ${rivalGoals} ${myMatch.opponent}`
    : `${myMatch.opponent} ${rivalGoals} - ${myGoals} ${game.clubName}`;

  // 2) resolver el resto de los partidos de la fecha (así todos los equipos suman el mismo PJ)
  roundPairs.forEach(pair=>{
    if(pair.home===game.clubName || pair.away===game.clubName) return; // ya resuelto arriba
    const h = game.leagueTable.find(t=>t.name===pair.home);
    const a = game.leagueTable.find(t=>t.name===pair.away);
    const r = simulateMatch(h.quality, a.quality);
    applyResultToTable(pair.home, pair.away, r.homeGoals, r.awayGoals);
  });

  game.flow.round++;
  saveGame();
  if(checkGameOverConditions()) return;

  const resultLabel = myWon ? "¡Victoria!" : myLost ? "Derrota" : "Empate";
 game.flow.phase = "round_pause";
game.flow.lastRoundResult = {
  label: resultLabel,
  score: scoreText,
  round: game.flow.round
};

renderTab();
saveGame();

if(important){
  showInfoModal(
    `📣 Resultado: ${resultLabel}`,
    scoreText,
    () => {
      renderTab();
    }
  );
}
}

/* --------------------------------------------------------------------------
   RESUMEN UNIFICADO DE FIN DE TEMPORADA (liga + copa + balance financiero)
   -------------------------------------------------------------------------- */
function resolveEndOfLeaguePhase(){
  sortTable();
  const posIndex = game.leagueTable.findIndex(t=>t.name===game.clubName);
  const isChampion = posIndex === 0;
  const isTop4 = posIndex < 4;
  const isRelegated = posIndex >= game.leagueTable.length-2;

  if(isChampion){ game.titles++; game.hinchada += 20; game.reputacion += 15; game.careerPoints += 80; game.dinero += 100000; }
  if(isRelegated){ game.descensos++; game.hinchada -= 25; game.careerPoints -= 60; }
  game.qualifiedLibertadores = isTop4 && !isRelegated;
  clampStats();
  saveGame();
  if(checkGameOverConditions()) return;

  if(game.qualifiedLibertadores){
    playLibertadores(() => showSeasonSummaryModal(posIndex, isChampion, isRelegated));
  } else {
    game.libertadoresResult = null;
    showSeasonSummaryModal(posIndex, isChampion, isRelegated);
  }
}

function showSeasonSummaryModal(posIndex, isChampion, isRelegated){
  if(checkGameOverConditions()) return;

  let ligaLine = `Terminaron la temporada en la posición <b>#${posIndex+1}</b> de ${game.leagueTable.length}.`;
  if(isChampion) ligaLine += " 🏆 ¡¡¡SALIERON CAMPEONES!!!";
  else if(isRelegated) ligaLine += " 📉 Zona de descenso.";

  let copaLine;
  if(game.qualifiedLibertadores){
    if(game.libertadoresResult === "campeon") copaLine = "🌎 ¡Ganaron la Copa Libertadores!";
    else copaLine = `🌎 Quedaron eliminados en: <b>${game.libertadoresResult}</b>.`;
  } else {
    copaLine = "No clasificaron a la Copa Libertadores esta temporada.";
  }

  const balance = game.dinero - game.flow.seasonStartMoney;
  const balanceLine = `
    Dinero al inicio de la temporada: <b>${money(game.flow.seasonStartMoney)}</b><br>
    Ingresos por entradas (según hinchada): <b style="color:#2e7d32">+${money(game.flow.seasonTicketRevenue)}</b><br>
    Sueldos pagados al plantel: <b style="color:#c62828">-${money(game.flow.seasonUpkeepPaid)}</b><br>
    Dinero al finalizar: <b>${money(game.dinero)}</b><br>
    Balance neto de la temporada: <b style="color:${balance>=0?'#2e7d32':'#c62828'}">${balance>=0?"+":""}${money(balance)}</b>
  `;

  addNews(isChampion? "¡CAMPEONES! LA CIUDAD ESTALLA DE FESTEJOS" : isRelegated? "TRAGEDIA DEPORTIVA: EL EQUIPO PERDIÓ LA CATEGORÍA" : "TERMINÓ LA TEMPORADA",
    `Posición final: #${posIndex+1}. ${game.qualifiedLibertadores ? "Participaron de la Libertadores." : ""}`);
  saveGame();

  const box = document.createElement("div");
  box.innerHTML = `
    <div class="modal-title">📊 Resumen de la temporada ${game.season}</div>
    <div class="card" style="box-shadow:none; background:#f7f7f7; margin-bottom:10px;">
      <h3>⚽ Liga</h3>
      <p>${ligaLine}</p>
    </div>
    <div class="card" style="box-shadow:none; background:#f7f7f7; margin-bottom:10px;">
      <h3>🌎 Copa Libertadores</h3>
      <p>${copaLine}</p>
    </div>
    <div class="card" style="box-shadow:none; background:#f7f7f7; margin-bottom:10px;">
      <h3>💰 Balance financiero</h3>
      <p>${balanceLine}</p>
    </div>
    <button class="btn btn-primary btn-big" id="summary-ok">CONTINUAR</button>
  `;
  showModalRaw(box);
  box.querySelector("#summary-ok").onclick = () => {
    closeModal();
    handleRelegationAndContinue(isRelegated);
  };
}

/* --------------------------------------------------------------------------
   DESCENSOS, ASCENSOS Y COMIENZO DE LA SIGUIENTE TEMPORADA
   -------------------------------------------------------------------------- */
function handleRelegationAndContinue(isRelegated){
  if(isRelegated){
    endCareer(`${game.clubName} descendió de categoría. La dirigencia decidió tu salida inmediata.`);
    return;
  }

  sortTable();
  const relegatedTeams = game.leagueTable.slice(-2);
  const remaining = game.leagueTable.slice(0, -2);
  const promoted = shuffle(game.outsideTeams).slice(0,2).map(name=>makeTeamEntry(name, randInt(35,65)));
  game.outsideTeams = shuffle([...game.outsideTeams.filter(t=>!promoted.find(p=>p.name===t)), ...relegatedTeams.map(t=>t.name)]);
  game.leagueTable = [...remaining, ...promoted];

  addNews("MOVIMIENTOS EN LA LIGA", `Descendieron ${relegatedTeams.map(t=>t.name).join(" y ")}. Ascienden ${promoted.map(t=>t.name).join(" y ")}.`);

  // envejecimiento leve del plantel entre temporadas
  game.squad.forEach(p=>{ p.edad++; if(p.edad>36 && Math.random()<0.3){ p.calidad -= 3; } });
  clampStats();
  saveGame();

  if(checkGameOverConditions()) return;

  if(game.season >= 15){
    endCareer(null); // retiro exitoso tras completar las 15 temporadas
    return;
  }

  game.season++;
  saveGame();
  startSeasonFlow();
}
