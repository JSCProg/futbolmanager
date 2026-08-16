/* ==========================================================================
   league-engine.js — FIXTURE, SIMULACIÓN DE PARTIDOS Y TABLA DE POSICIONES

   El fixture se genera una sola vez por temporada usando el método del
   círculo (round-robin), así los 16 equipos juegan EXACTAMENTE la misma
   cantidad de partidos (15 fechas, 1 partido por equipo por fecha).
   ========================================================================== */

// Genera el fixture completo de la temporada: un array de 15 "rondas",
// cada ronda con 8 partidos (16 equipos / 2).
function generateRoundRobinSchedule(teamNames){
  const n = teamNames.length; // 16
  let arr = [...teamNames];
  const rounds = [];
  for(let r=0; r<n-1; r++){
    const roundPairs = [];
    for(let i=0; i<n/2; i++){
      let home = arr[i];
      let away = arr[n-1-i];
      if(r % 2 === 1) [home, away] = [away, home]; // alterna localía entre rondas
      roundPairs.push({home, away});
    }
    rounds.push(roundPairs);
    // rotación: se mantiene fijo el primer equipo, el resto rota una posición
    const fixed = arr[0];
    const rest = arr.slice(1);
    rest.unshift(rest.pop());
    arr = [fixed, ...rest];
  }
  return rounds;
}

// Determina si el partido de mi club en esta ronda es "importante" (posible minijuego)
function isImportantMatch(opponent, roundIndex, totalRounds){
  if(CLASICOS[game.clubName] === opponent) return "clasico";
  if(roundIndex === totalRounds-1) return "final_fecha";
  const oppEntry = game.leagueTable.find(t=>t.name===opponent);
  if(oppEntry && oppEntry.quality > 70) return "rival_directo";
  return null;
}

// Simula un partido dado la calidad efectiva de local y visitante
function simulateMatch(homeQuality, awayQuality){
  let diff = (homeQuality + 8) - awayQuality; // +8 de localía
  let winProb = 0.5 + diff/150;
  winProb = Math.max(0.1, Math.min(0.85, winProb));
  const drawProb = 0.24;
  const r = Math.random();
  let result; // desde el punto de vista del LOCAL
  if(r < winProb) result = "home";
  else if(r < winProb + drawProb) result = "draw";
  else result = "away";

  let homeGoals, awayGoals;
  if(result==="home"){ homeGoals = randInt(1,3); awayGoals = randInt(0, homeGoals-1); }
  else if(result==="away"){ awayGoals = randInt(1,3); homeGoals = randInt(0, awayGoals-1); }
  else { homeGoals = awayGoals = randInt(0,2); }
  return {result, homeGoals, awayGoals};
}

// Aplica el resultado de un partido a la tabla (funciona para cualquier par de equipos)
function applyResultToTable(homeName, awayName, homeGoals, awayGoals){
  const home = game.leagueTable.find(t=>t.name===homeName);
  const away = game.leagueTable.find(t=>t.name===awayName);
  if(!home || !away) return;
  home.pj++; away.pj++;
  home.gf += homeGoals; home.gc += awayGoals;
  away.gf += awayGoals; away.gc += homeGoals;
  if(homeGoals > awayGoals){ home.pg++; home.pts+=3; away.pp++; }
  else if(homeGoals < awayGoals){ away.pg++; away.pts+=3; home.pp++; }
  else { home.pe++; away.pe++; home.pts+=1; away.pts+=1; }
}

function sortTable(){
  game.leagueTable.sort((a,b)=> b.pts-a.pts || (b.gf-b.gc)-(a.gf-a.gc) || b.gf-a.gf);
}

// Busca, dentro de una ronda del fixture, el partido de mi club
function findMyMatchInRound(roundPairs){
  for(const pair of roundPairs){
    if(pair.home === game.clubName) return {opponent: pair.away, isHome: true};
    if(pair.away === game.clubName) return {opponent: pair.home, isHome: false};
  }
  return null;
}
