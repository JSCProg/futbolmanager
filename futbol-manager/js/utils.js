/* ==========================================================================
   utils.js — Funciones genéricas usadas en todo el juego
   ========================================================================== */

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

function randInt(min, max){ return Math.floor(Math.random()*(max-min+1))+min; }

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function money(n){
  const sign = n<0 ? "-" : "";
  return sign + "$" + Math.abs(Math.round(n)).toLocaleString("es-AR");
}

const TRAIT_NAMES = {
  idolo:"❤️ Ídolo", empresario:"💰 Empresario", payaso:"🤡 Payaso", estratega:"🧠 Estratega",
  polemico:"🔥 Polémico", apostador:"🎰 Apostador", cantera:"🌱 Presidente de cantera", negociador:"🦈 Gran negociador"
};

function topPersonalityTrait(personality){
  const top = Object.entries(personality).sort((a,b)=>b[1]-a[1])[0];
  if(!top || top[1] <= 0) return "Presidente sin rumbo claro";
  return TRAIT_NAMES[top[0]];
}
