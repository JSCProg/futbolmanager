/* ==========================================================================
   data-players.js — GENERACIÓN DE JUGADORES
   Para cambiar nombres, posiciones, o probabilidades de calidad/etiquetas,
   modificá acá.
   ========================================================================== */

const FIRST_NAMES = ["Lautaro","Enzo","Julián","Thiago","Nahuel","Exequiel","Rodrigo","Alan","Facundo","Ignacio",
  "Franco","Bruno","Ezequiel","Cristian","Marcos","Agustín","Gonzalo","Tomás","Santiago","Matías",
  "Joaquín","Valentín","Ramiro","Federico","Emiliano"];
const LAST_NAMES = ["Gómez","Fernández","Díaz","Romero","Sosa","Acosta","Benítez","Molina","Torres","Ríos",
  "Cabrera","Aguirre","Suárez","Medina","Herrera","Peralta","Ojeda","Ledesma","Villalba","Quiroga",
  "Bustos","Coria","Farías","Núñez","Godoy"];
const POSITIONS = ["Arquero","Defensor","Mediocampista","Delantero"];

// Probabilidad (peso) de que un jugador generado tenga cada etiqueta especial
const SPECIAL_TAGS = [
  {tag:"⭐ Estrella", weight:0.08}, {tag:"🌱 Juvenil", weight:0.15}, {tag:"👴 Veterano", weight:0.1},
  {tag:"💎 Promesa", weight:0.1}, {tag:"😡 Problemático", weight:0.08}, {tag:"❤️ Ídolo", weight:0.05}
];

function rollTag(){
  const r = Math.random();
  let acc = 0;
  for(const t of SPECIAL_TAGS){
    acc += t.weight;
    if(r < acc) return t.tag;
  }
  return null;
}

function makePlayer(){
  const pos = pick(POSITIONS);
  const tag = rollTag();
  let edad = randInt(17,36);
  if(tag === "🌱 Juvenil") edad = randInt(16,19);
  if(tag === "👴 Veterano") edad = randInt(33,38);
  let calidad = randInt(35,75);
  if(tag === "⭐ Estrella") calidad = randInt(78,95);
  if(tag === "💎 Promesa") calidad = randInt(50,68);
  if(tag === "❤️ Ídolo") calidad = randInt(60,85);
  // Valor de mercado y salario, calibrados para un presupuesto inicial de ~$300.000
  // y un plantel de ~18 jugadores (para que los sueldos de TODA la temporada
  // representen una fracción razonable del presupuesto, no varias veces su total).
  const valor = Math.round((calidad*calidad*45) / (edad>32? 2.5 : 1));
  const salario = Math.round(calidad * 65 + (tag==="⭐ Estrella"?4000:0));
  return {
    id: "p_"+Date.now()+"_"+Math.random().toString(16).slice(2,8),
    name: pick(FIRST_NAMES)+" "+pick(LAST_NAMES),
    pos, edad, calidad, valor, salario, tag: tag || null
  };
}

// Genera un pool de N jugadores nuevos (usado para plantel inicial y mercado)
function generatePlayerPool(n){
  const pool = [];
  for(let i=0;i<n;i++) pool.push(makePlayer());
  return pool;
}

// Renueva el mercado de fichajes al empezar cada ventana: saca algunos viejos,
// agrega jugadores frescos, para que siempre haya opciones interesantes.
function refreshMarketPool(){
  // nos quedamos con hasta 8 jugadores del mercado anterior (los más jóvenes)
  const kept = [...game.marketPool].sort((a,b)=>a.edad-b.edad).slice(0,8);
  const fresh = generatePlayerPool(14);
  game.marketPool = shuffle([...kept, ...fresh]);
}
