/* ==========================================================================
   data-events.js — EVENTOS, DECISIONES Y TITULARES
   Acá está todo el contenido narrativo. Para agregar un evento nuevo,
   copiá el patrón de cualquiera de la lista RANDOM_EVENTS o PLAYER_DECISIONS.
   ========================================================================== */

// Eventos de pretemporada / temporada (aleatorios, no ligados a un jugador puntual)
const RANDOM_EVENTS = [
    {
    title: "📱 El presidente se hizo viral",
    text: "Un video tuyo cantando desaforadamente en la tribuna se volvió viral. Algunos te bancan, otros dicen que 'un presidente no puede hacer esas cosas'.",
    options: [
      {
        label:"Subir otro video todavía peor",
        action(g){
          g.hinchada += 8;
          g.reputacion -= 3;
          return "El segundo video fue aún peor. La hinchada te ama, pero los dirigentes están preocupados.";
        }
      },
      {
        label:"Borrar el video",
        action(g){
          g.reputacion += 2;
          return "Borraste el video, aunque ya era demasiado tarde. Internet no olvida.";
        }
      },
      {
        label:"Decir que fue inteligencia artificial",
        action(g){
          g.reputacion -= 5;
          return "Nadie te creyó. El video era claramente real y ahora hay más memes que antes.";
        }
      }
    ]
  },

  {
    title: "🧑‍⚖️ El árbitro te quiere denunciar",
    text: "Después de una conferencia demasiado picante, el árbitro del último partido anunció que está evaluando denunciarte.",
    options: [
      {
        label:"Pedir disculpas públicamente",
        action(g){
          g.reputacion += 4;
          return "Pediste disculpas y la situación se calmó.";
        }
      },
      {
        label:"Redoblar la apuesta",
        action(g){
          g.hinchada += 8;
          g.reputacion -= 8;
          return "Dijiste que 'no te van a callar'. La hinchada te ovacionó y la AFA tomó nota.";
        }
      },
      {
        label:"Mandarle una camiseta del club",
        action(g){
          g.dinero -= 1000;
          return "Le mandaste una camiseta con una nota diplomática. Nadie sabe si funcionará.";
        }
      }
    ]
  },

  {
    title: "🍖 Asado clandestino",
    text: "Los jugadores organizaron un asado la noche anterior a un partido importantísimo. El problema: había entrenamiento a las 8 de la mañana.",
    options: [
      {
        label:"Hacer como que no viste nada",
        action(g){
          g.calidad -= 2;
          g.hinchada += 2;
          return "El plantel llegó destruido al entrenamiento, pero el asado fue espectacular.";
        }
      },
      {
        label:"Multar a todos",
        action(g){
          g.dinero += 8000;
          g.calidad -= 1;
          return "Aplicaste multas ejemplares. El plantel entendió el mensaje.";
        }
      },
      {
        label:"Sumarte al asado",
        action(g){
          g.hinchada += 6;
          g.calidad -= 4;
          return "Te uniste al plantel. La unión del grupo aumentó, pero el entrenamiento fue un desastre.";
        }
      }
    ]
  },

  {
    title: "🎤 El cantante quiere jugar",
    text: "Un famoso cantante del barrio asegura que jugó al fútbol profesional de joven y pide entrenar con el plantel.",
    options: [
      {
        label:"Dejarlo entrenar",
        action(g){
          if(Math.random() < 0.25){
            g.hinchada += 10;
            return "Resultó tener bastante talento. La hinchada pide que vaya al banco.";
          }
          g.calidad -= 2;
          return "No tenía ni idea de cómo jugar. El entrenamiento fue un espectáculo.";
        }
      },
      {
        label:"Ofrecerle cantar en el estadio",
        action(g){
          g.hinchada += 7;
          g.dinero += 5000;
          return "El cantante dio un show y llenó el estadio. Negocio redondo.";
        }
      },
      {
        label:"Echarlo del predio",
        action(g){
          g.reputacion += 1;
          return "Le explicaste que el plantel ya tiene suficientes problemas.";
        }
      }
    ]
  },

  {
    title: "🚌 El micro llegó con otra camiseta",
    text: "El utilero descubrió que el proveedor mandó camisetas de otro club justo antes de un partido.",
    options: [
      {
        label:"Jugar igual",
        action(g){
          g.hinchada -= 8;
          g.reputacion -= 3;
          return "El equipo salió a la cancha con camisetas prestadas. Las redes sociales explotaron.";
        }
      },
      {
        label:"Comprar camisetas nuevas",
        action(g){
          g.dinero -= 12000;
          return "Conseguiste camisetas nuevas a último momento.";
        }
      },
      {
        label:"Convencer al árbitro de que es la nueva indumentaria",
        action(g){
          if(Math.random() < 0.4){
            g.reputacion -= 2;
            return "Increíblemente, funcionó. Nadie hizo demasiadas preguntas.";
          }
          g.reputacion -= 7;
          return "El árbitro no cayó. Papelón antes de empezar.";
        }
      }
    ]
  },

  {
    title: "📺 Debate televisivo",
    text: "Un programa de televisión te invita a debatir con el presidente de tu máximo rival.",
    options: [
      {
        label:"Aceptar y hablar de fútbol",
        action(g){
          g.reputacion += 5;
          return "Mostraste una imagen seria y profesional.";
        }
      },
      {
        label:"Ir preparado para discutir",
        action(g){
          g.hinchada += 10;
          g.reputacion -= 5;
          return "Terminaste discutiendo durante 40 minutos. La hinchada está fascinada.";
        }
      },
      {
        label:"No ir",
        action(g){
          g.reputacion -= 1;
          return "Evitaste el circo mediático.";
        }
      }
    ]
  },

  {
    title: "🐔 Una gallina en la cancha",
    text: "Una gallina apareció durante el entrenamiento y se niega a abandonar el campo.",
    options: [
      {
        label:"Adoptarla",
        action(g){
          g.hinchada += 5;
          return "La gallina se convirtió en una nueva mascota del club.";
        }
      },
      {
        label:"Buscar al dueño",
        action(g){
          g.reputacion += 2;
          return "Encontraron al dueño y la gallina volvió a su casa.";
        }
      },
      {
        label:"Dejarla como cábala",
        action(g){
          g.hinchada += 8;
          return "El equipo ganó el siguiente partido y ahora nadie quiere sacar a la gallina.";
        }
      }
    ]
  },

  {
    title: "💸 El sponsor pide demasiado",
    text: "El sponsor principal exige que el equipo celebre los goles mostrando su producto.",
    options: [
      {
        label:"Aceptar",
        action(g){
          g.dinero += 30000;
          g.reputacion -= 4;
          return "El sponsor quedó feliz y puso más plata. La celebración de los goles ahora es bastante ridícula.";
        }
      },
      {
        label:"Negociar",
        action(g){
          g.dinero += 15000;
          return "Llegaron a un acuerdo menos invasivo.";
        }
      },
      {
        label:"Rechazar",
        action(g){
          g.reputacion += 4;
          g.dinero -= 10000;
          return "Defendiste la identidad del club, pero perdiste parte del patrocinio.";
        }
      }
    ]
  },

  {
    title: "📻 El periodista tiene información",
    text: "Un periodista asegura tener información sobre una interna dirigencial y te ofrece no publicarla a cambio de una entrevista exclusiva.",
    options: [
      {
        label:"Aceptar la entrevista",
        action(g){
          g.reputacion += 3;
          return "La entrevista salió bien y el rumor perdió fuerza.";
        }
      },
      {
        label:"Rechazar",
        action(g){
          g.reputacion -= 3;
          return "El periodista publicó la información de todos modos.";
        }
      },
      {
        label:"Preguntarle quién le contó",
        action(g){
          g.reputacion += 1;
          return "No conseguiste respuestas, pero ahora todos están paranoicos en la dirigencia.";
        }
      }
    ]
  },

  {
    title: "🏆 El trofeo perdido",
    text: "El club descubre que uno de los trofeos históricos desapareció de la vitrina. Nadie sabe cuándo fue la última vez que alguien lo vio.",
    options: [
      {
        label:"Investigar seriamente",
        action(g){
          g.dinero -= 5000;
          g.reputacion += 3;
          return "Después de varios días de búsqueda, apareció en una oficina que nadie usaba.";
        }
      },
      {
        label:"Decir que está siendo restaurado",
        action(g){
          g.reputacion -= 3;
          return "La excusa funcionó por unos días. Después alguien preguntó demasiado.";
        }
      },
      {
        label:"Fabricar una réplica",
        action(g){
          g.dinero -= 3000;
          g.hinchada += 2;
          return "La réplica quedó bastante bien. Por ahora, nadie sospecha.";
        }
      }
    ]
  },
  {
    title: "🏟️ Financiamiento de tribuna",
    text: "El intendente ofrece financiar una nueva tribuna para el estadio.",
    options: [
      {label:"Aceptar el acuerdo (riesgo)", action(g){
        if(Math.random() < 0.7){
          g.hinchada += 12; g.memory.builtTribuna = true;
          return "La tribuna se construyó y la hinchada está feliz. ¡Más ingresos por entradas!";
        } else {
          g.dinero -= 80000; g.reputacion -= 8;
          return "Apareció un problema de corrupción en la obra. Perdiste dinero y reputación.";
        }
      }},
      {label:"Rechazar", action(g){ return "Decidiste no arriesgarte. No pasó nada."; }}
    ]
  },
  {
    title: "🐐 Cabra en el vestuario",
    text: "Apareció una cabra suelta en el vestuario antes del entrenamiento. Nadie sabe cómo llegó ahí.",
    options: [
      {label:"Adoptarla como mascota", action(g){ g.hinchada += 6; return "La cabra ahora es la mascota oficial del club. La hinchada lo ama."; }},
      {label:"Devolverla al barrio", action(g){ return "La cabra volvió a su casa. Todo sigue igual."; }},
      {label:"Culpar al utilero", action(g){ g.reputacion -= 3; return "El utilero renunció ofendido. Quedó una sensación rara en el club."; }}
    ]
  },
  {
    title: "🚌 El micro se rompió",
    text: "El micro del equipo se rompió camino a un partido importante.",
    options: [
      {label:"Pagar un micro de urgencia", action(g){ g.dinero -= 15000; return "Llegaron a tiempo, gastando dinero extra."; }},
      {label:"Improvisar con autos particulares", action(g){ g.calidad -= 2; g.hinchada -=2; return "Llegaron tarde y desconcentrados. El equipo rindió peor."; }}
    ]
  },
  {
    title: "🎵 La canción de la suerte",
    text: "Un jugador asegura que solo puede rendir bien si suena una canción específica en el vestuario antes de salir a la cancha.",
    options: [
      {label:"Complacerlo", action(g){ g.hinchada += 3; return "Se armó una cábala graciosa que la hinchada adoptó como propia."; }},
      {label:"Ignorarlo", action(g){ return "El jugador refunfuñó pero no pasó nada grave."; }}
    ]
  },
  {
    title: "👴 El DT quiere fichar a un jugador de 45 años",
    text: "El entrenador insiste en contratar a un ex jugador de 45 años que dice estar '100% en forma'.",
    options: [
      {label:"Dejarlo intentar", action(g){
        if(Math.random()<0.3){ g.hinchada+=10; g.reputacion+=4; return "Contra todo pronóstico, el fichaje se volvió viral y funcionó de maravilla."; }
        g.reputacion -= 6; return "Fue un papelón. Los memes no pararon durante semanas.";
      }},
      {label:"Negarse", action(g){ return "El DT se enojó, pero evitaste un papelón seguro."; }}
    ]
  },
  {
    title: "⚽ El utilero perdió las pelotas",
    text: "El día del entrenamiento clave, el utilero perdió todas las pelotas del club.",
    options: [
      {label:"Comprar pelotas nuevas urgente", action(g){ g.dinero -= 5000; return "Se solucionó rápido, aunque generó gastos imprevistos."; }},
      {label:"Entrenar sin pelotas (táctica en pizarrón)", action(g){ g.calidad -=1; return "El entrenamiento fue un desastre organizativo."; }}
    ]
  },
  {
    title: "🏷️ Sponsor con nombre ridículo",
    text: "Una empresa de salchichas ofrece muchísimo dinero para poner su nombre al estadio: 'Estadio Salchicha Suprema'.",
    options: [
      {label:"Aceptar por la plata", action(g){ g.dinero += 90000; g.hinchada -= 10; return "El club se llenó de dinero, pero la hinchada no lo puede creer."; }},
      {label:"Rechazar con dignidad", action(g){ g.reputacion += 5; return "La hinchada valoró que no vendieras el nombre del estadio."; }},
      {label:"Negociar un nombre más discreto", action(g){ g.dinero += 35000; return "Se llegó a un acuerdo razonable con menor impacto de marca."; }}
    ]
  },
  {
    title: "🎽 La hinchada pide cambiar el color de la camiseta",
    text: "Un grupo de hinchas pide cambiar el color histórico de la camiseta por algo 'más moderno'.",
    options: [
      {label:"Cambiarla", action(g){ g.hinchada -= 15; g.dinero += 20000; return "Vendieron camisetas nuevas, pero gran parte de la hinchada está furiosa."; }},
      {label:"Mantener la tradición", action(g){ g.hinchada += 8; return "La hinchada agradece respetar la historia del club."; }}
    ]
  },
  {
    title: "🔮 Supuesta maldición en el estadio",
    text: "Un exjugador asegura que el estadio está maldito desde que se vendió el trofeo del centenario.",
    options: [
      {label:"Hacer una ceremonia de 'desmaldición'", action(g){ g.hinchada += 7; g.reputacion -= 2; return "Fue ridículo, pero la hinchada se divirtió y llenó el estadio para verlo."; }},
      {label:"Ignorar la superstición", action(g){ return "No pasó nada, aunque algunos hinchas siguen preocupados."; }}
    ]
  },
  {
    title: "📰 Rumor falso de un periodista",
    text: "Un periodista publicó que estás por vender el club a un fondo extranjero. Es totalmente falso.",
    options: [
      {label:"Desmentirlo en conferencia", action(g){ g.reputacion += 4; return "Aclaraste todo con calma y la situación se calmó."; }},
      {label:"Ignorarlo", action(g){ g.hinchada -= 5; return "El rumor creció y generó preocupación entre los hinchas."; }},
      {label:"Amenazar con acciones legales", action(g){ g.reputacion -= 3; g.hinchada += 2; return "Fue una respuesta agresiva. Generó debate pero la hinchada te bancó."; }}
    ]
  },
  {
    title: "🕵️ Oferta dudosa antes del clásico",
    text: "Un intermediario te ofrece una 'ayudita' para asegurar una ventaja antes del clásico. Es turbio, pero tentador.",
    options: [
      {label:"Aceptar", action(g){
        if(Math.random()<0.45){ g.calidad += 4; return "Funcionó. Nadie se enteró de nada... por ahora."; }
        g.reputacion -= 20; g.hinchada -= 5;
        return "Se filtró todo. ESCÁNDALO en todos los diarios.";
      }},
      {label:"Rechazar", action(g){ g.reputacion += 2; return "Preferiste hacer las cosas de manera limpia."; }}
    ]
  },
  {
    title: "📋 Maniobra administrativa dudosa",
    text: "Un asesor sugiere 'maquillar' un poco los balances del club para conseguir un crédito más grande.",
    options: [
      {label:"Aceptar la maniobra", action(g){
        if(Math.random()<0.4){ g.dinero += 60000; return "Conseguiste el crédito sin que nadie sospechara."; }
        g.reputacion -= 18; g.dinero -= 20000;
        return "Se descubrió la maniobra. Multa y escándalo en los medios.";
      }},
      {label:"Rechazar", action(g){ return "Preferiste no arriesgar la institución."; }}
    ]
  },
  {
    title: "🎟️ Reclamo por el precio de las entradas",
    text: "La hinchada pide que las entradas vuelvan a costar $2, como 'en los viejos tiempos'.",
    options: [
      {label:"Aceptar", action(g){ g.hinchada += 10; g.dinero -= 25000; return "La popular está feliz, pero la caja sufrió el impacto."; }},
      {label:"Rechazar", action(g){ g.hinchada -= 6; return "La hinchada protestó, pero las finanzas se mantuvieron sanas."; }},
      {label:"Subirlas todavía más", action(g){ g.hinchada -= 15; g.dinero += 40000; return "Ganaste plata, pero la popular está que arde."; }},
      {label:"Promoción absurda: 2x1 los martes", action(g){ g.hinchada += 14; g.dinero -= 5000; return "La promoción se volvió viral. La gente ama la idea."; }}
    ]
  },
  {
    title: "🧉 Pelea por el mate",
    text: "Dos jugadores se pelearon en el vestuario porque uno le robó el mate al otro.",
    options: [
      {label:"Multar a los dos", action(g){ g.calidad -=1; return "Quedó la cosa tensa, pero se puso orden."; }},
      {label:"No hacer nada", action(g){ g.calidad -= 3; return "El conflicto siguió creciendo dentro del plantel."; }},
      {label:"Organizar una reunión", action(g){ g.calidad += 1; g.reputacion +=1; return "Se solucionó con diálogo. El grupo quedó más unido."; }}
    ]
  },
  {
    title: "🧦 Cábala de las medias verdes",
    text: "El equipo ganó tres partidos seguidos usando medias verdes en vez de las tradicionales.",
    options: [
      {label:"Mantener las medias", action(g){ g.hinchada += 5; return "La cábala se hizo popular entre los hinchas."; }},
      {label:"Volver a las medias de siempre", action(g){ return "Todo sigue como antes, sin sobresaltos."; }},
      {label:"Hacerlo cábala oficial del club", action(g){ g.hinchada += 9; g.reputacion += 2; return "Se vendieron miles de medias verdes en la tienda del club."; }}
    ]
  },
  {
    title: "🎙️ Pregunta incómoda de un periodista",
    text: "Un periodista te pregunta si el árbitro está favoreciendo al rival en los últimos partidos.",
    options: [
      {label:"'No hablo de los árbitros.'", action(g){ g.reputacion += 3; return "Respuesta prudente. Nadie se ofendió."; }},
      {label:"'Sí, nos están robando.'", action(g){ g.hinchada += 8; g.reputacion -= 6; return "La hinchada te aplaude, pero la AFA no está contenta."; }},
      {label:"'El árbitro es un fenómeno.'", action(g){ g.reputacion += 1; g.hinchada -= 4; return "Sonó forzado y a la hinchada no le gustó nada."; }},
      {label:"'Preguntale al presidente del rival.'", action(g){ g.hinchada += 3; return "Fue una respuesta picante que se hizo viral."; }}
    ]
  },
  {
    title: "🐍 Sponsor sospechoso",
    text: "Una empresa poco conocida ofrece un contrato de sponsor enorme, pero nadie sabe bien a qué se dedica.",
    options: [
      {label:"Aceptar sin preguntar", action(g){
        if(Math.random()<0.5){ g.dinero += 70000; return "El dinero llegó sin problemas. Un golpe de suerte."; }
        g.reputacion -= 15; g.dinero -= 10000;
        return "Resultó ser una empresa fantasma. Papelón institucional.";
      }},
      {label:"Investigar antes de firmar", action(g){ g.dinero += 20000; g.reputacion += 2; return "Hiciste bien los deberes y cerraste un acuerdo prolijo."; }},
      {label:"Rechazar directamente", action(g){ return "Preferiste no arriesgarte."; }}
    ]
  }
];

// Decisiones relacionadas con jugadores específicos del plantel.
// "options" puede ser un array fijo, o una función(p) que arma las opciones
// a medida según el jugador (para mostrar montos y calidad reales, no genéricos).
const PLAYER_DECISIONS = [
    {
    title: "📱 Jugador influencer",
    getText(p){
      return `${p.name} está creciendo muchísimo en redes y pasa más tiempo haciendo contenido que entrenando.`;
    },
    options(p){ return [
      {
        label:"Dejarlo tranquilo",
        action(g,p){
          g.hinchada += 4;
          g.calidad -= 1;
          return `${p.name} siguió con sus videos. La hinchada ahora conoce cada detalle de su vida.`;
        }
      },
      {
        label:"Pedirle que se concentre",
        action(g,p){
          g.calidad += 2;
          g.reputacion += 1;
          return `${p.name} bajó un poco el perfil y empezó a enfocarse más en el fútbol.`;
        }
      },
      {
        label:"Convertirlo en imagen del club",
        action(g,p){
          g.dinero += 10000;
          g.hinchada += 6;
          return `${p.name} se convirtió en la cara del club y consiguió nuevos sponsors.`;
        }
      }
    ]; }
  },

  {
    title: "🍔 El delantero llegó con hambre",
    getText(p){
      return `${p.name} apareció en el entrenamiento con una bolsa de comida rápida y asegura que "necesita energía".`;
    },
    options(p){ return [
      {
        label:"No darle importancia",
        action(g,p){
          g.calidad -= 1;
          return `${p.name} siguió comiendo como si nada. El nutricionista está indignado.`;
        }
      },
      {
        label:"Hablar con el nutricionista",
        action(g,p){
          g.calidad += 2;
          return `El nutricionista armó un plan para ${p.name}.`;
        }
      },
      {
        label:"Prohibirle la comida",
        action(g,p){
          g.reputacion -= 2;
          return `${p.name} se enojó y dijo que "el presidente no sabe nada de nutrición".`;
        }
      }
    ]; }
  },

  {
    title: "🎮 Vicio nocturno",
    getText(p){
      return `${p.name} fue visto jugando hasta las 5 de la mañana. Al día siguiente tiene entrenamiento.`;
    },
    options(p){ return [
      {
        label:"Multarlo",
        action(g,p){
          g.dinero += 5000;
          g.calidad -= 1;
          return `${p.name} recibió una multa y prometió acostarse temprano.`;
        }
      },
      {
        label:"Ignorarlo",
        action(g,p){
          g.calidad -= 3;
          return `${p.name} llegó dormido al entrenamiento. El DT está furioso.`;
        }
      },
      {
        label:"Preguntar qué estaba jugando",
        action(g,p){
          g.hinchada += 2;
          return `Era un torneo online. Increíblemente, ${p.name} había salido campeón.`;
        }
      }
    ]; }
  },

  {
    title: "💔 Problemas con el representante",
    getText(p){
      return `El representante de ${p.name} apareció en el club reclamando que su jugador "merece mucho más".`;
    },
    options(p){ return [
      {
        label:"Renegociar el contrato",
        action(g,p){
          g.dinero -= 12000;
          p.calidad = Math.min(99, p.calidad + 2);
          return `Renovaste el contrato de ${p.name}. El representante se fue contento.`;
        }
      },
      {
        label:"Echar al representante",
        action(g,p){
          g.reputacion += 2;
          return `${p.name} decidió cambiar de representante. El conflicto quedó solucionado.`;
        }
      },
      {
        label:"No hacer nada",
        action(g,p){
          g.reputacion -= 3;
          return `El representante empezó a hablar con otros clubes. El ambiente se puso tenso.`;
        }
      }
    ]; }
  },

  {
    title: "🧤 El arquero quiere patear",
    getText(p){
      return `${p.name} está convencido de que tiene condiciones para patear tiros libres y exige una oportunidad.`;
    },
    options(p){ return [
      {
        label:"Dejarlo patear",
        action(g,p){
          if(Math.random() < 0.3){
            g.hinchada += 8;
            g.calidad += 2;
            return `${p.name} metió un golazo de tiro libre. Ahora exige patearlos todos.`;
          }
          g.calidad -= 2;
          return `${p.name} pateó horrible y el entrenamiento terminó en una discusión táctica.`;
        }
      },
      {
        label:"Decirle que vuelva al arco",
        action(g,p){
          g.reputacion += 1;
          return `${p.name} volvió al arco, aunque no quedó demasiado convencido.`;
        }
      }
    ]; }
  },

  {
    title: "🚌 El jugador perdió el micro",
    getText(p){
      return `${p.name} no llegó a tiempo y perdió el micro que llevaba al plantel al partido.`;
    },
    options(p){ return [
      {
        label:"Mandarle un remis",
        action(g,p){
          g.dinero -= 4000;
          return `${p.name} llegó justo antes del partido gracias al remis.`;
        }
      },
      {
        label:"Que se arregle solo",
        action(g,p){
          g.calidad -= 2;
          return `${p.name} llegó tarde y quedó afuera del equipo titular.`;
        }
      },
      {
        label:"Esperar al jugador",
        action(g,p){
          g.hinchada -= 3;
          return `El plantel esperó a ${p.name} y llegó tarde al estadio.`;
        }
      }
    ]; }
  },

  {
    title: "🗣️ Declaraciones polémicas",
    getText(p){
      return `${p.name} declaró que "el club podría estar mucho mejor si los dirigentes escucharan a los jugadores".`;
    },
    options(p){ return [
      {
        label:"Defenderlo",
        action(g,p){
          g.hinchada += 4;
          g.reputacion -= 2;
          return `Defendiste a ${p.name} públicamente. La hinchada te bancó, pero la dirigencia quedó molesta.`;
        }
      },
      {
        label:"Retarlo públicamente",
        action(g,p){
          g.reputacion += 2;
          g.calidad -= 2;
          return `${p.name} quedó muy molesto después de la conferencia.`;
        }
      },
      {
        label:"Hablarlo en privado",
        action(g,p){
          g.reputacion += 3;
          return `Tuviste una charla privada con ${p.name} y el conflicto quedó solucionado.`;
        }
      }
    ]; }
  },

  {
    title: "👟 El jugador pide usar otro número",
    getText(p){
      return `${p.name} quiere cambiar su número de camiseta porque asegura que el actual "le trae mala suerte".`;
    },
    options(p){ return [
      {
        label:"Darle el número",
        action(g,p){
          g.hinchada += 2;
          return `${p.name} cambió de número y ahora está convencido de que va a romperla.`;
        }
      },
      {
        label:"Respetar la tradición",
        action(g,p){
          g.reputacion += 1;
          return `${p.name} tendrá que seguir usando su número actual.`;
        }
      },
      {
        label:"Vender la nueva camiseta",
        action(g,p){
          g.dinero += 12000;
          g.hinchada += 3;
          return `El cambio de número generó una avalancha de ventas de camisetas.`;
        }
      }
    ]; }
  },
  {
    title: "💰 Pedido de aumento",
    getText(p){ return `${p.name} (calidad ${p.calidad}) exige un aumento de salario. Actualmente cobra ${money(p.salario)} por temporada.`; },
    options(p){ return [
      {label:`Aceptar (-${money(p.salario*2)})`, action(g,p){ g.dinero -= p.salario*2; g.hinchada += 2; return `Le diste el gusto a ${p.name}. El plantel está tranquilo.`; }},
      {label:`Negociar (-${money(p.salario)})`, action(g,p){ g.dinero -= p.salario; return `Llegaron a un acuerdo intermedio con ${p.name}.`; }},
      {label:"Rechazar", action(g,p){ g.calidad -= 2; g.reputacion -=1; return `${p.name} quedó molesto y bajó su rendimiento.`; }}
    ]; }
  },
  {
    title: "💼 Oferta por un jugador",
    getText(p){ return `Un club rival ofrece ${money(p.valor)} por ${p.name} (${p.pos}, calidad ${p.calidad}, ${p.edad} años).`; },
    options(p){
      const opts = [
        {label:`Vender (+${money(p.valor)})`, action(g,p){
          g.dinero += p.valor; g.moneyGenerated += p.valor;
          g.squad = g.squad.filter(x=>x.id!==p.id);
          g.calidad -= Math.round(p.calidad/25);
          if(p.tag === "❤️ Ídolo"){ g.hinchada -= 18; g.memory.soldIdols.push({name:p.name, season:g.season}); }
          return `Vendiste a ${p.name} por ${money(p.valor)}.`;
        }},
        {label:"Rechazar la oferta", action(g,p){ g.hinchada += 2; return `Rechazaste la oferta por ${p.name}. La hinchada valora que no te desprendas de piezas del plantel.`; }}
      ];
      if(p.edad <= 21){
        opts.push({label:"Darle oportunidad en primera", action(g,p){ g.calidad += 3; g.hinchada += 4; return `${p.name} debutó y la hinchada quedó ilusionada.`; }});
      } else {
        opts.push({label:`Ofrecerle una renovación (-${money(8000)})`, action(g,p){ g.dinero -= 8000; p.calidad = Math.min(99,p.calidad+2); return `Renovaste el contrato de ${p.name} y mejoró su nivel.`; }});
      }
      return opts;
    }
  },
  {
    title: "😤 Capitán enojado",
    getText(p){ return `${p.name} (calidad ${p.calidad}) está furioso porque perdió la titularidad.`; },
    options(p){ return [
      {label:"Devolverle la titularidad", action(g,p){ g.calidad += 1; return `${p.name} volvió a ser titular y se calmaron las aguas.`; }},
      {label:"Mantener la decisión", action(g,p){ g.reputacion += 1; g.calidad -=1; return `Mantuviste la decisión técnica pese al enojo de ${p.name}.`; }},
      {label:`Venderlo (+${money(p.valor)})`, action(g,p){
        g.dinero += p.valor; g.moneyGenerated += p.valor;
        g.hinchada -= (p.tag==="❤️ Ídolo"?20:5);
        g.squad = g.squad.filter(x=>x.id!==p.id);
        if(p.tag==="❤️ Ídolo") g.memory.soldIdols.push({name:p.name, season:g.season});
        return `Vendiste a ${p.name}. ${p.tag==="❤️ Ídolo" ? "La hinchada está devastada." : "El plantel quedó sorprendido."}`;
      }},
      {label:"Hablar con él", action(g,p){ g.reputacion += 2; return `Tuviste una charla franca con ${p.name}. Se calmó la situación.`; }}
    ]; }
  },
  {
    title: "🎂 El capitán quiere retirarse",
    getText(p){ return `${p.name} dice que está pensando en retirarse a fin de año.`; },
    options(p){ return [
      {label:"Convencerlo de seguir", action(g,p){ g.hinchada += 5; return `Lograste convencer a ${p.name} de seguir un año más.`; }},
      {label:`Organizarle un partido despedida (+${money(15000)}, +hinchada)`, action(g,p){
        g.hinchada += 12; g.dinero += 15000; g.moneyGenerated += 15000; g.reputacion += 3;
        g.squad = g.squad.filter(x=>x.id!==p.id);
        return `El partido despedida de ${p.name} fue un éxito total.`; }}
    ]; }
  }
];

// Titulares de diario según tipo de resultado (para variar el texto)
const NEWS_HEADLINES = {
  bueno: [
    "INCREÍBLE: EL CLUB VIVE UN MOMENTO SOÑADO",
    "LA HINCHADA ESTALLA DE ALEGRÍA",
    "TODO SALE BIEN EN EL CLUB",
    "EL PRESIDENTE ES OVACIONADO POR LA HINCHADA"
  ],
  malo: [
    "ESCÁNDALO EN EL CLUB",
    "LA HINCHADA EXPLOTA DE BRONCA",
    "PREOCUPACIÓN EN LA DIRIGENCIA",
    "OTRO PAPELÓN DEL PRESIDENTE"
  ],
  neutro: [
    "NOVEDADES EN EL CLUB",
    "SIGUE LA ACTUALIDAD DEL EQUIPO",
    "LA SEMANA DEL CLUB, PASO A PASO"
  ]
};

function pickHeadlineType(delta){
  if(delta > 3) return pick(NEWS_HEADLINES.bueno);
  if(delta < -3) return pick(NEWS_HEADLINES.malo);
  return pick(NEWS_HEADLINES.neutro);
}

/* ==========================================================================
   MEJORA GRATUITA DE INICIO DE TEMPORADA
   Al arrancar cada temporada, el presidente elige UNA mejora para el club.
   No tiene contrapartida (a diferencia de los eventos de RANDOM_EVENTS, que
   siempre tienen riesgo). Es una ventaja fija para potenciar al equipo.
   ========================================================================== */
const SEASON_BOOST_OPTIONS = [
    {
    label:"🧠 Psicólogo deportivo",
    stat:"calidad",
    amount:3,
    result:"El club contrató un psicólogo deportivo. El plantel llega más preparado mentalmente."
  },

  {
    label:"🎺 Fiesta para la hinchada",
    stat:"hinchada",
    amount:8,
    result:"El club organizó una fiesta multitudinaria. La hinchada arrancó la temporada ilusionada."
  },

  {
    label:"📱 Campaña en redes",
    stat:"reputacion",
    amount:4,
    result:"Una campaña en redes renovó la imagen del club y generó mucha repercusión."
  },

  {
    label:"🏪 Renovar la tienda oficial",
    stat:"dinero",
    amount:30000,
    result:"La nueva tienda oficial fue un éxito y aumentó las ventas de merchandising."
  },

  {
    label:"⚽ Mejorar las inferiores",
    stat:"calidad",
    amount:5,
    result:"Se invirtió en las inferiores y varios juveniles empezaron a entrenar con la primera."
  },

  {
    label:"🚌 Micro nuevo",
    stat:"reputacion",
    amount:4,
    result:"El club compró un micro nuevo. Por primera vez, el plantel llega a los partidos sin sufrir una odisea."
  },

  {
    label:"🎟️ Abonos populares",
    stat:"hinchada",
    amount:5,
    result:"Se lanzaron abonos accesibles y miles de hinchas volvieron a acompañar al equipo."
  },

  {
    label:"💼 Curso de gestión dirigencial",
    stat:"reputacion",
    amount:6,
    result:"El presidente hizo un curso de gestión. Sorprendentemente, esta vez aprendió algo."
  },
  {label:"🏋️ Pretemporada física intensiva", stat:"calidad", amount:4,
    result:"El cuerpo técnico armó una pretemporada exigente. El plantel llega mejor physicamente."},
  {label:"📣 Campaña de socios", stat:"hinchada", amount:6,
    result:"La campaña sumó nuevos socios y reavivó el entusiasmo de la hinchada."},
  {label:"🤝 Acuerdo comercial menor", stat:"dinero", amount:25000,
    result:"Se cerró un pequeño acuerdo comercial que reforzó las arcas del club."},
  {label:"🎤 Rueda de prensa cuidada", stat:"reputacion", amount:5,
    result:"El presidente dio una rueda de prensa prolija que cayó muy bien en los medios."}
];

/* ==========================================================================
   EVENTOS MAYORES (cada cierta cantidad aleatoria de temporadas)
   Son eventos narrativos de mayor impacto que ocurren solos (no son una
   decisión con opciones), para bien o para mal. Algunos afectan las
   estadísticas de forma permanente, otros solo durante la temporada en
   curso (mediante game.flow.seasonQualityModifier).
   ========================================================================== */
const MAJOR_EVENTS = [
    {
    headline: "🦆 UN PATO SE METIÓ EN EL ESTADIO",
    text(g){
      return `Un pato apareció durante el partido y recorrió la cancha durante varios minutos. Nadie sabe de dónde salió.`;
    },
    effect(g){
      g.hinchada += 5;
      g.reputacion += 2;
    }
  },

  {
    headline: "🔥 EL PRESIDENTE SE PELEÓ CON UN PANELISTA",
    text(g){
      return `Una discusión televisiva entre el presidente y un reconocido panelista deportivo terminó a los gritos y se convirtió en el tema de la semana.`;
    },
    effect(g){
      g.hinchada += 8;
      g.reputacion -= 6;
    }
  },

  {
    headline: "💰 APARECIÓ DINERO EN UN CAJÓN",
    text(g){
      return `Durante una remodelación del estadio encontraron una importante suma de dinero en un viejo cajón de la dirigencia. Nadie sabe de quién es.`;
    },
    effect(g){
      if(Math.random() < 0.5){
        g.dinero += 300000;
      } else {
        g.reputacion -= 10;
      }
    }
  },

  {
    headline: "📸 EL DT FUE VISTO EN LA CANCHA DEL RIVAL",
    text(g){
      return `Una foto del entrenador entrando a la cancha del clásico rival generó todo tipo de rumores. El club tuvo que salir a explicar la situación.`;
    },
    effect(g){
      g.hinchada -= 8;
      g.reputacion -= 5;
    }
  },

  {
    headline: "🎙️ EL PRESIDENTE DIJO 'ESTAMOS PARA CAMPEONAR'",
    text(g){
      return `En una conferencia de prensa dijiste que el objetivo era salir campeón. Ahora cada partido será juzgado bajo esa declaración.`;
    },
    effect(g){
      g.hinchada += 7;
      g.flow.seasonQualityModifier += 3;
    }
  },

  {
    headline: "📉 EL EQUIPO QUEDÓ AFUERA DE UN RANKING DE INTERNET",
    text(g){
      return `Un ranking internacional publicó una lista de los clubes más importantes del continente y tu club no apareció. La dirigencia decidió tomárselo personalmente.`;
    },
    effect(g){
      g.reputacion -= 4;
      g.hinchada -= 3;
    }
  },
  {
    headline: "🎉 EL ÍDOLO VUELVE A CASA",
    text(g){ return `Un histórico ídolo de ${g.clubName} anunció que vuelve para retirarse en el club. El plantel y la hinchada están eufóricos.`; },
    effect(g){ g.calidad += 8; g.hinchada += 10; }
  },
  {
    headline: "😬 LA DECLARACIÓN QUE INCOMODÓ AL VESTUARIO",
    text(g){ return `Una vieja declaración tuya volvió a circular en un mal momento. Los dirigentes no están nada contentos, y el plantel juega con la cabeza en otro lado durante toda la temporada.`; },
    effect(g){ g.reputacion -= 10; g.flow.seasonQualityModifier -= 6; }
  },
  {
    headline: "💎 SE REVELÓ UNA PERLITA DE LAS INFERIORES",
    text(g){ return `Un chico de las inferiores tuvo una actuación descomunal en un amistoso y ya todos hablan de él en el barrio.`; },
    effect(g){ g.calidad += 5; g.hinchada += 5; g.careerPoints += 5; }
  },
  {
    headline: "🚑 CRISIS DE LESIONES EN EL PLANTEL",
    text(g){ return `Varios jugadores importantes se lesionaron casi al mismo tiempo. El cuerpo médico está desbordado y el equipo llega mermado a los partidos de esta temporada.`; },
    effect(g){ g.flow.seasonQualityModifier -= 10; }
  },
  {
    headline: "💰 UN SPONSOR HISTÓRICO RENUEVA POR MÁS DINERO",
    text(g){ return `Un sponsor de toda la vida decidió renovar su contrato con el club por una cifra mayor a la esperada.`; },
    effect(g){ g.dinero += 45000; g.moneyGenerated += 45000; }
  },
  {
    headline: "⚖️ MULTA DE LA AFA POR INCIDENTES EN LA CANCHA",
    text(g){ return `Incidentes de la hinchada en el último partido derivaron en una multa económica y un llamado de atención institucional.`; },
    effect(g){ g.dinero -= 20000; g.reputacion -= 5; }
  },
  {
    headline: "🌟 EL PLANTEL SE COMPENETRÓ COMO NUNCA",
    text(g){ return `El grupo de jugadores armó una química excelente en la pretemporada. Se nota en cada entrenamiento.`; },
    effect(g){ g.flow.seasonQualityModifier += 8; }
  },
  {
    headline: "📉 RUMORES DE CRISIS INSTITUCIONAL",
    text(g){ return `Trascendió una interna entre dirigentes que generó ruido en los medios. La hinchada está desconfiada.`; },
    effect(g){ g.hinchada -= 8; g.reputacion -= 4; }
  }
];
