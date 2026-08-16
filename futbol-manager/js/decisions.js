/* ==========================================================================
   decisions.js — DISPARADORES DE EVENTOS Y DECISIONES DE JUGADORES
   (el contenido de los eventos en sí vive en data-events.js)
   ========================================================================== */

function triggerRandomEvent(onDone){
  const ev = pick(RANDOM_EVENTS);
  showModalEvent({
    title: ev.title,
    text: ev.text,
    options: ev.options.map(o=>({
      label: o.label,
      onClick(){
        const before = game.hinchada + game.reputacion;
        const resultText = o.action(game);
        clampStats();
        const after = game.hinchada + game.reputacion;
        updatePersonality(o.label);
        saveGame();
        if(checkGameOverConditions()) return;
        showNewspaper(after-before>3?"bueno":after-before<-3?"malo":"neutro", resultText, onDone);
      }
    }))
  });
}

function triggerPlayerDecision(onDone){
  if(game.squad.length === 0){
    onDone();
    return;
  }

  const p = pick(game.squad);
  const dec = pick(PLAYER_DECISIONS);
  const opts = typeof dec.options === "function"
    ? dec.options(p)
    : dec.options;

  showModalEvent({
    title: dec.title,
    text: dec.getText(p),

    options: opts.map(o => ({
      label: o.label,

      onClick(){
        o.action(game, p);

        clampStats();
        saveGame();

        if(checkGameOverConditions()) return;

        onDone();
      }
    }))
  });
}

/* --------------------------------------------------------------------------
   MEJORA GRATUITA DE INICIO DE TEMPORADA (sin contrapartida)
   -------------------------------------------------------------------------- */
function triggerSeasonBoost(onDone){
  const box = document.createElement("div");

  box.innerHTML = `
    <div class="modal-title">🔧 Mejora de pretemporada</div>
    <div class="modal-text">
      Elegí UNA mejora para potenciar al club esta temporada.
      No tiene contrapartida.
    </div>
  `;

  // Mezclar las mejoras disponibles y quedarse con 3
  const shuffled = [...SEASON_BOOST_OPTIONS];

  for(let i = shuffled.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const options = shuffled.slice(0, 3);

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    const preview = opt.stat === "dinero"
      ? money(opt.amount)
      : "+" + opt.amount;

    btn.textContent = `${opt.label} (${preview})`;

    btn.onclick = () => {
      game[opt.stat] += opt.amount;

      clampStats();
      saveGame();
      closeModal();

      if(checkGameOverConditions()) return;

      showInfoModal(
        "✅ Mejora aplicada",
        opt.result,
        onDone
      );
    };

    box.appendChild(btn);
  });

  showModalRaw(box);
}

/* --------------------------------------------------------------------------
   EVENTOS MAYORES (cada una cantidad aleatoria de temporadas)
   -------------------------------------------------------------------------- */
function triggerMajorEventIfDue(onDone){
  if(game.season < game.nextMajorEventSeason){ onDone(); return; }
  const ev = pick(MAJOR_EVENTS);
  ev.effect(game);
  clampStats();
  addNews(ev.headline, ev.text(game));
  saveGame();
  game.nextMajorEventSeason = game.season + randInt(2,4);
  if(checkGameOverConditions()) return;

  const box = document.createElement("div");
  box.innerHTML = `
    <div class="newspaper">
      <h2>${ev.headline}</h2>
      <p>${ev.text(game)}</p>
    </div>
    <button class="btn btn-primary btn-big" id="major-ok">CONTINUAR</button>
  `;
  showModalRaw(box);
  box.querySelector("#major-ok").onclick = () => { closeModal(); renderTab(); onDone(); };
}

function updatePersonality(label){
  const l = label.toLowerCase();
  if(l.includes("aceptar") && l.includes("plata")) game.personality.empresario++;
  if(l.includes("robando") || l.includes("polémic")) game.personality.polemico++;
  if(l.includes("cábala") || l.includes("cabala") || l.includes("mascota")) game.personality.payaso++;
  if(l.includes("negociar")) game.personality.negociador++;
  if(l.includes("juvenil") || l.includes("cantera")) game.personality.cantera++;
  if(l.includes("hablar") || l.includes("reunión")) game.personality.estratega++;
}
