/* ==========================================================================
   libertadores.js — COPA LIBERTADORES (cuartos, semi, final)
   ========================================================================== */

function playLibertadores(onDone){
  const stages = ["Cuartos de Final","Semifinal","Final"];
  let stageIndex = 0;
  game.libertadoresResult = "grupos"; // por si queda eliminado en cuartos

  function nextStage(){
    if(checkGameOverConditions()) return;
    if(stageIndex >= stages.length){
      game.libertadoresResult = "campeon";
      game.libertadoresWon++;
      game.dinero += 250000; game.hinchada += 25; game.reputacion += 20; game.careerPoints += 100;
      game.moneyGenerated += 250000;
      addNews("¡CAMPEONES DE AMÉRICA!", `${game.clubName} se consagró campeón de la Copa Libertadores bajo tu gestión.`);
      clampStats(); saveGame();
      if(checkGameOverConditions()) return;
      onDone();
      return;
    }
    const stageName = stages[stageIndex];
    const rival = pick(LIBERTADORES_RIVALS);
    const isFinal = stageName === "Final";
    const doMinigame = isFinal || Math.random()<0.5;

    function resolveMatch(bonus){
      const res = simulateMatch(game.calidad + bonus, randInt(55,85));
      if(res.result !== "away"){
        stageIndex++;
        addNews(`AVANZA EN LIBERTADORES`, `${game.clubName} superó a ${rival} en ${stageName} y sigue con vida en la Copa.`);
        nextStage();
      } else {
        game.libertadoresResult = stageName;
        game.careerPoints += 20;
        addNews(`ELIMINADO EN ${stageName.toUpperCase()}`, `${game.clubName} quedó eliminado de la Libertadores ante ${rival}.`);
        saveGame();
        if(checkGameOverConditions()) return;
        onDone();
      }
    }

    showInfoModal(`🏆 Copa Libertadores - ${stageName}`, `Se viene el cruce ante ${rival}.`, () => {
      if(doMinigame){
        playMinigameTactica(rival, (outcome) => resolveMatch(minigameBonus(outcome)));
      } else {
        resolveMatch(0);
      }
    });
  }
  nextStage();
}
