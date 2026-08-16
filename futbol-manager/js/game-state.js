/* ==========================================================================
   game-state.js — ESTADO DEL JUEGO, GUARDADO Y CONDICIONES DE DESPIDO
   ========================================================================== */

const SAVE_KEY = "presidente_de_club_save_v1";
let game = null; // se inicializa en newGame() (start.js) o se carga desde localStorage (main.js)

function newGame(presidentName, clubName){
  const others = shuffle(ALL_TEAMS.filter(t=>t!==clubName));
  const leagueNames = [clubName, ...others.slice(0,15)];
  const outside = others.slice(15,19);

  game = {
    presidentName, clubName,
    season: 1,
    hinchada: 55, dinero: 300000, reputacion: 55, calidad: 50,
    posicion: 8,
    squad: [],
    marketPool: [],
    leagueTable: leagueNames.map(name => makeTeamEntry(name, name===clubName? 50 : randInt(35,80))),
    outsideTeams: outside,
    news: [],
    careerPoints: 0,
    titles: 0, libertadoresWon: 0, clasicosGanados: 0, descensos: 0,
    moneyGenerated: 0, transfersCount: 0, scandals: 0, casinoBets: 0,
    memory: { soldIdols: [], builtTribuna: false, dtConflict: false },
    personality: { idolo:0, empresario:0, payaso:0, estratega:0, polemico:0, apostador:0, cantera:0, negociador:0 },
    flow: {
      phase: "start_season",
      round: 0,                 // fecha actual dentro del fixture (0-indexed)
      totalRounds: 15,
      schedule: [],              // fixture completo round-robin (se genera por temporada)
      seasonStartMoney: 300000,  // para el balance financiero del resumen
      seasonUpkeepPaid: 0,       // sueldos pagados en la temporada actual
      seasonTicketRevenue: 0,    // ingresos por entradas de la temporada actual
      seasonQualityModifier: 0,  // modificador temporal de calidad (eventos mayores)
      playerDecisionsShown: 0
    },
    qualifiedLibertadores: false,
    libertadoresResult: null,
    nextMajorEventSeason: randInt(2,4), // primer evento mayor entre temporada 2 y 4
    gameOver: false
  };
  game.squad = generatePlayerPool(18);
  game.marketPool = generatePlayerPool(22);
  saveGame();
}

function saveGame(){
  try{ localStorage.setItem(SAVE_KEY, JSON.stringify(game)); }catch(e){ console.error("Error al guardar:", e); }
}
function loadGame(){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return false;
    game = JSON.parse(raw);
    return true;
  }catch(e){ return false; }
}
function hasSave(){ return !!localStorage.getItem(SAVE_KEY); }
function deleteSave(){ localStorage.removeItem(SAVE_KEY); }

function clampStats(){
  game.hinchada = Math.max(0, Math.min(100, Math.round(game.hinchada)));
  game.reputacion = Math.max(0, Math.min(100, Math.round(game.reputacion)));
  game.calidad = Math.max(1, Math.min(100, Math.round(game.calidad)));
  game.dinero = Math.round(game.dinero);
}

function addNews(headline, body){
  game.news.unshift({season: game.season, headline, body});
  if(game.news.length > 30) game.news.pop();
}

/* --------------------------------------------------------------------------
   CONTROL CENTRALIZADO DE DESPIDO
   Esta función se llama después de CUALQUIER acción que pueda modificar
   hinchada, dinero o reputación (fichajes, casino, eventos, partidos, etc).
   Si se cumple una condición de despido, corta el flujo inmediatamente:
   cierra cualquier modal abierto y muestra la pantalla de fin de carrera.
   Devuelve true si el juego terminó (para que el código que llama pueda
   frenar cualquier cosa que tuviera pensado hacer después).
   -------------------------------------------------------------------------- */
function checkGameOverConditions(){
  if(!game || game.gameOver) return game ? game.gameOver : false;
  if(game.hinchada <= 0){ endCareer("La hinchada te abandonó por completo. Fuiste destituido."); return true; }
  if(game.dinero <= 0){ endCareer("El club quebró bajo tu gestión. Fuiste destituido."); return true; }
  if(game.reputacion <= 0){ endCareer("Tu reputación llegó al fondo. Fuiste destituido en un escándalo mayúsculo."); return true; }
  return false;
}

/* --------------------------------------------------------------------------
   FIN DE CARRERA (por despido o por retiro tras 15 temporadas)
   Guarda un resumen final en localStorage bajo otra clave y redirige a
   index.html, que es quien muestra la pantalla de resultados.
   -------------------------------------------------------------------------- */
const CAREER_RESULT_KEY = "presidente_de_club_resultado_v1";

function endCareer(forcedReason){
  if(game.gameOver) return; // evita doble ejecución
  game.gameOver = true;

  const perfil = topPersonalityTrait(game.personality);
  let legend;
  if(forcedReason){
    legend = forcedReason;
  } else if(game.careerPoints > 600){
    legend = "PRESIDENTE LEGENDARIO — Construiste uno de los clubes más importantes de la historia.";
  } else if(game.careerPoints > 250){
    legend = "BUEN PRESIDENTE — El club creció bajo tu gestión y quedará en la memoria de la hinchada.";
  } else if(game.careerPoints > 0){
    legend = "PRESIDENTE PROMEDIO — No sabemos exactamente qué hiciste durante estos años, pero el club sigue existiendo.";
  } else {
    legend = "DESASTRE TOTAL — Tu gestión será estudiada durante años para entender qué salió mal.";
  }

  const result = {
    forced: !!forcedReason,
    presidentName: game.presidentName,
    clubName: game.clubName,
    seasons: game.season,
    titles: game.titles,
    libertadoresWon: game.libertadoresWon,
    clasicosGanados: game.clasicosGanados,
    descensos: game.descensos,
    moneyGenerated: game.moneyGenerated,
    transfersCount: game.transfersCount,
    scandals: game.scandals,
    casinoBets: game.casinoBets,
    careerPoints: game.careerPoints,
    perfil, legend
  };
  localStorage.setItem(CAREER_RESULT_KEY, JSON.stringify(result));
  deleteSave();

  // Redirige a la pantalla de inicio, que detecta el resultado guardado y lo muestra
  window.location.href = "index.html?fin=1";
}
