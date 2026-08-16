/* ==========================================================================
   data-teams.js — EQUIPOS DE LA LIGA
   Para agregar/quitar clubes o cambiar clásicos, modificá acá.
   ========================================================================== */

// Lista completa de clubes disponibles (16 juegan la liga, 4 quedan afuera)
const ALL_TEAMS = [
  "River Plate", "Boca Juniors", "Independiente", "Racing", "San Lorenzo",
  "Huracán", "Vélez", "Argentinos Juniors", "Estudiantes", "Gimnasia",
  "Rosario Central", "Newell's", "Talleres", "Belgrano", "Colón", "Unión",
  "Godoy Cruz", "Atlético Tucumán", "Ferro", "San Martín de Tucumán"
];

// Clásicos conocidos (para detectar partidos importantes -> disparan minijuego)
const CLASICOS = {
  "River Plate": "Boca Juniors", "Boca Juniors": "River Plate",
  "Independiente": "Racing", "Racing": "Independiente",
  "San Lorenzo": "Huracán", "Huracán": "San Lorenzo",
  "Rosario Central": "Newell's", "Newell's": "Rosario Central",
  "Talleres": "Belgrano", "Belgrano": "Talleres",
  "Colón": "Unión", "Unión": "Colón",
  "Estudiantes": "Gimnasia", "Gimnasia": "Estudiantes",
  "Vélez": "Argentinos Juniors", "Argentinos Juniors": "Vélez"
};

// Rivales genéricos de Copa Libertadores (no juegan la liga argentina)
const LIBERTADORES_RIVALS = ["Palmeiras","Flamengo","Peñarol","U. de Chile","Cerro Porteño","Nacional","Barcelona SC","Emelec"];

function makeTeamEntry(name, quality){
  return {name, quality, pj:0, pg:0, pe:0, pp:0, gf:0, gc:0, pts:0};
}
