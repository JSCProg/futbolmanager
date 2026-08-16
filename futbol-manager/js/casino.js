/* ==========================================================================
   casino.js — RULETA Y BLACKJACK
   ========================================================================== */


/* ==========================================================================
   APUESTAS
   ========================================================================== */

function casinoStake(){
  const amount = prompt(
    "¿Cuánto dinero del club querés apostar?",
    "10000"
  );

  const n = parseInt(amount);

  if(!n || n <= 0) return null;

  if(n > game.dinero){
    alert("No tenés esa cantidad de dinero.");
    return null;
  }

  return n;
}


/* ==========================================================================
   PROBABILIDAD DE SER DESCUBIERTO
   ========================================================================== */

// Probabilidad de ser descubierto apostando plata del club.
function maybeGetCaught(){

  if(Math.random() < 0.12){

    game.reputacion -= 20;
    game.dinero -= 15000;
    game.scandals++;

    clampStats();

    addNews(
      "ESCÁNDALO: DESCUBREN AL PRESIDENTE APOSTANDO PLATA DEL CLUB",
      "Una investigación periodística reveló que el dirigente apostó fondos del club en el casino. Multa y repudio generalizado."
    );

    saveGame();

    return true;
  }

  return false;
}


/* ==========================================================================
   RULETA
   ========================================================================== */

// Números rojos de una ruleta europea real.
const ROULETTE_RED_NUMBERS = new Set([
  1, 3, 5, 7, 9,
  12, 14, 16, 18,
  19, 21, 23, 25, 27,
  30, 32, 34, 36
]);


/* --------------------------------------------------------------------------
   Color del número
   -------------------------------------------------------------------------- */

function rouletteColor(number){

  if(number === 0){
    return "verde";
  }

  return ROULETTE_RED_NUMBERS.has(number)
    ? "rojo"
    : "negro";
}


/* --------------------------------------------------------------------------
   Emoji del número
   -------------------------------------------------------------------------- */

function rouletteColorEmoji(number){

  if(number === 0) return "🟢";

  return ROULETTE_RED_NUMBERS.has(number)
    ? "🔴"
    : "⚫";
}


/* --------------------------------------------------------------------------
   Valor de una docena
   -------------------------------------------------------------------------- */

function rouletteDozen(number){

  if(number >= 1 && number <= 12) return 1;

  if(number >= 13 && number <= 24) return 2;

  if(number >= 25 && number <= 36) return 3;

  return 0;
}


/* --------------------------------------------------------------------------
   Comprobar par/impar
   -------------------------------------------------------------------------- */

function rouletteIsEven(number){

  return number !== 0 && number % 2 === 0;
}


function rouletteIsOdd(number){

  return number !== 0 && number % 2 === 1;
}


/* --------------------------------------------------------------------------
   JUGAR RULETA
   -------------------------------------------------------------------------- */

function playRoulette(mode, selectedNumber = null){

  const stake = casinoStake();

  if(!stake) return;


  /* ------------------------------------------------------------------------
     Validar número
     ------------------------------------------------------------------------ */

  if(mode === "numero"){

    if(
      selectedNumber === null ||
      selectedNumber < 0 ||
      selectedNumber > 36
    ){

      showInfoModal(
        "🎰 Elegí un número",
        "Primero seleccioná un número entre 0 y 36.",
        () => {
          renderTab();
        }
      );

      return;
    }
  }


  /* ------------------------------------------------------------------------
     Registrar apuesta
     ------------------------------------------------------------------------ */

  game.casinoBets += stake;
  game.personality.apostador++;


  /* ------------------------------------------------------------------------
     Generar número ganador
     ------------------------------------------------------------------------ */

  const winningNumber = randInt(0, 36);

  const color = rouletteColor(winningNumber);


  let won = false;
  let payout = 0;
  let betDescription = "";


  /* ------------------------------------------------------------------------
     ROJO
     ------------------------------------------------------------------------ */

  if(mode === "rojo"){

    betDescription = "🔴 Rojo";

    if(color === "rojo"){

      won = true;

      // Devuelve la apuesta + la ganancia.
      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     NEGRO
     ------------------------------------------------------------------------ */

  else if(mode === "negro"){

    betDescription = "⚫ Negro";

    if(color === "negro"){

      won = true;

      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     PAR
     ------------------------------------------------------------------------ */

  else if(mode === "par"){

    betDescription = "Par";

    if(rouletteIsEven(winningNumber)){

      won = true;

      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     IMPAR
     ------------------------------------------------------------------------ */

  else if(mode === "impar"){

    betDescription = "Impar";

    if(rouletteIsOdd(winningNumber)){

      won = true;

      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     1-18
     ------------------------------------------------------------------------ */

  else if(mode === "bajo"){

    betDescription = "1 - 18";

    if(winningNumber >= 1 && winningNumber <= 18){

      won = true;

      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     19-36
     ------------------------------------------------------------------------ */

  else if(mode === "alto"){

    betDescription = "19 - 36";

    if(winningNumber >= 19 && winningNumber <= 36){

      won = true;

      payout = stake * 2;
    }
  }


  /* ------------------------------------------------------------------------
     1ª DOCENA
     ------------------------------------------------------------------------ */

  else if(mode === "docena1"){

    betDescription = "1ª docena (1-12)";

    if(rouletteDozen(winningNumber) === 1){

      won = true;

      payout = stake * 3;
    }
  }


  /* ------------------------------------------------------------------------
     2ª DOCENA
     ------------------------------------------------------------------------ */

  else if(mode === "docena2"){

    betDescription = "2ª docena (13-24)";

    if(rouletteDozen(winningNumber) === 2){

      won = true;

      payout = stake * 3;
    }
  }


  /* ------------------------------------------------------------------------
     3ª DOCENA
     ------------------------------------------------------------------------ */

  else if(mode === "docena3"){

    betDescription = "3ª docena (25-36)";

    if(rouletteDozen(winningNumber) === 3){

      won = true;

      payout = stake * 3;
    }
  }


  /* ------------------------------------------------------------------------
     NÚMERO EXACTO
     ------------------------------------------------------------------------ */

  else if(mode === "numero"){

    betDescription = "Número " + selectedNumber;

    if(winningNumber === selectedNumber){

      won = true;

      // Ruleta europea:
      // 35 a 1 de ganancia + devolución de la apuesta = x36.
      payout = stake * 36;
    }
  }


  /* ------------------------------------------------------------------------
     PAGAR APUESTA
     ------------------------------------------------------------------------ */

  game.dinero -= stake;


  if(won){

    game.dinero += payout;

    game.moneyGenerated += payout;

  }


  /* ------------------------------------------------------------------------
     Estadísticas adicionales del casino
     ------------------------------------------------------------------------ */

  if(!game.casinoWins) game.casinoWins = 0;

  if(!game.casinoLosses) game.casinoLosses = 0;

  if(!game.casinoProfit) game.casinoProfit = 0;

  if(!game.rouletteSpins) game.rouletteSpins = 0;

  if(!game.rouletteStreak) game.rouletteStreak = 0;

  if(!game.maxCasinoBet) game.maxCasinoBet = 0;


  game.rouletteSpins++;

  game.maxCasinoBet = Math.max(
    game.maxCasinoBet,
    stake
  );


  if(won){

    game.casinoWins++;

    game.casinoProfit += payout - stake;

    game.rouletteStreak++;

  }else{

    game.casinoLosses++;

    game.casinoProfit -= stake;

    game.rouletteStreak = 0;

  }


  /* ------------------------------------------------------------------------
     Posibilidad de ser descubierto
     ------------------------------------------------------------------------ */

  const caught = maybeGetCaught();


  clampStats();

  saveGame();


  /* ------------------------------------------------------------------------
     Comprobar game over
     ------------------------------------------------------------------------ */

  if(checkGameOverConditions()) return;


  /* ------------------------------------------------------------------------
     Mostrar resultado
     ------------------------------------------------------------------------ */

  showRouletteResult(
    winningNumber,
    color,
    betDescription,
    stake,
    won,
    payout,
    caught
  );
}


/* ==========================================================================
   RESULTADO DE LA RULETA
   ========================================================================== */

function showRouletteResult(
  winningNumber,
  color,
  betDescription,
  stake,
  won,
  payout,
  caught
){

  const emoji = rouletteColorEmoji(winningNumber);


  let resultText = "";


  if(won){

    resultText =
      `🎉 ¡Ganaste ${money(payout)}!`;

    if(game.rouletteStreak >= 3){

      resultText +=
        `<br><br>🔥 ¡Llevás ${game.rouletteStreak} victorias seguidas!`;
    }

  }else{

    resultText =
      `💀 Perdiste ${money(stake)}.`;
  }


  if(caught){

    resultText +=
      `<br><br>🚨 <strong>¡TE DESCUBRIERON!</strong>` +
      `<br>La prensa descubrió que estás apostando dinero del club.` +
      `<br><strong>-20 reputación y multa de $15.000</strong>`;
  }


  showInfoModal(
    "🎰 Resultado de la ruleta",

    `
      <div style="text-align:center;">

        <div style="
          font-size:55px;
          font-weight:bold;
          margin:15px 0;
        ">
          ${emoji} ${winningNumber}
        </div>

        <div style="
          font-size:18px;
          text-transform:uppercase;
          margin-bottom:15px;
        ">
          ${color}
        </div>

        <hr>

        <p>
          <b>Tu apuesta:</b> ${betDescription}
        </p>

        <p>
          <b>Dinero apostado:</b> ${money(stake)}
        </p>

        <p style="
          font-size:20px;
          font-weight:bold;
          color:${won ? "#22c55e" : "#ef4444"};
        ">
          ${resultText}
        </p>

      </div>
    `,

    () => {
      renderTab();
    }
  );
}


/* ==========================================================================
   BLACKJACK
   ========================================================================== */

function cardValue(card){

  if(["J","Q","K"].includes(card.rank)){
    return 10;
  }

  if(card.rank === "A"){
    return 11;
  }

  return parseInt(card.rank);
}


function handValue(hand){

  let val = hand.reduce(
    (s,c) => s + cardValue(c),
    0
  );

  let aces = hand.filter(
    c => c.rank === "A"
  ).length;

  while(val > 21 && aces > 0){

    val -= 10;

    aces--;
  }

  return val;
}


function drawCard(){

  const ranks = [
    "2","3","4","5","6","7",
    "8","9","10","J","Q","K","A"
  ];

  const suits = [
    "♠","♥","♦","♣"
  ];

  const rank = pick(ranks);

  const suit = pick(suits);

  return {
    rank,
    suit,
    red: suit === "♥" || suit === "♦"
  };
}


function playBlackjack(){

  let stake = casinoStake();

  if(!stake) return;


  game.casinoBets += stake;

  game.personality.apostador++;


  let playerHand = [
    drawCard(),
    drawCard()
  ];

  let dealerHand = [
    drawCard(),
    drawCard()
  ];


  function renderBJ(){

    const box = document.createElement("div");

    box.innerHTML = `

      <div class="modal-title">
        🃏 Blackjack - Apuesta: ${money(stake)}
      </div>

      <p>
        <b>Tu mano (${handValue(playerHand)}):</b>
      </p>

      <div class="card-hand">

        ${playerHand.map(c => `
          <div class="playing-card ${c.red ? "red" : "black"}">
            ${c.rank}${c.suit}
          </div>
        `).join("")}

      </div>

      <p>
        <b>Crupier muestra:</b>
      </p>

      <div class="card-hand">

        <div class="playing-card ${dealerHand[0].red ? "red" : "black"}">
          ${dealerHand[0].rank}${dealerHand[0].suit}
        </div>

        <div class="playing-card">
          🂠
        </div>

      </div>

      <button
        class="btn btn-green"
        id="bj-hit"
      >
        Pedir carta
      </button>

      <button
        class="btn btn-red"
        id="bj-stand"
      >
        Plantarse
      </button>
    `;


    showModalRaw(box);


    box.querySelector("#bj-hit").onclick = () => {

      playerHand.push(drawCard());

      if(handValue(playerHand) > 21){

        finishBJ();

      }else{

        renderBJ();
      }
    };


    box.querySelector("#bj-stand").onclick = finishBJ;
  }


  function finishBJ(){

    let playerVal = handValue(playerHand);

    let dealerVal = handValue(dealerHand);


    if(playerVal <= 21){

      while(dealerVal < 17){

        dealerHand.push(drawCard());

        dealerVal = handValue(dealerHand);
      }
    }


    let outcome;

    let payout = 0;


    if(playerVal > 21){

      outcome =
        "Te pasaste de 21. Perdiste.";

    }

    else if(
      dealerVal > 21 ||
      playerVal > dealerVal
    ){

      outcome =
        "¡Ganaste la mano!";

      payout = stake * 2;
    }

    else if(playerVal === dealerVal){

      outcome =
        "Empate. Recuperás tu apuesta.";

      payout = stake;
    }

    else{

      outcome =
        "El crupier ganó. Perdiste.";
    }


    game.dinero -= stake;


    if(payout > 0){

      game.dinero += payout;

      if(payout > stake){

        game.moneyGenerated += (
          payout - stake
        );
      }
    }


    clampStats();


    const caught = maybeGetCaught();


    saveGame();


    if(checkGameOverConditions()) return;


    showInfoModal(
      "🃏 Resultado del Blackjack",

      `
        Tu mano: ${playerVal}<br>
        Crupier: ${dealerVal}<br><br>

        ${outcome}

        ${caught
          ? "<br><br>🚨 Además, ¡te descubrieron apostando!"
          : ""
        }
      `,

      () => {
        renderTab();
      }
    );
  }


  renderBJ();
}