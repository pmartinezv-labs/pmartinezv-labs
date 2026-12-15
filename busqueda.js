const searchIndex = [
  ["Urano, Crono y Zeus","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Hermes, el astuto ladrón","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Prometeo, el ladrón del fuego","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["La caja de Pandora","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Deucalión y Pirra","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Apolo y Dafne","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Hércules y la hidra de Lerna","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El rapto de Europa","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Teseo y el laberinto de Creta","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El vuelo de Ícaro","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Edipo y el enigma de la Esfinge","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El médico Asclepio","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["La cazadora Atalanta","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El desafío de Aracne","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El oro de Midas","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Perseo y la cabeza de Medusa","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Orfeo en el infierno","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["Ulises y el caballo de Troya","Mitos griegos · 1.º de ESO","mitos-griegos.html#relatos"],
  ["El despertar","El hilo de los dioses · Sesión 1","el-hilo-de-los-dioses.html#sesion-1"],
  ["Tras las huellas","El hilo de los dioses · Sesión 2","el-hilo-de-los-dioses.html#sesion-2"],
  ["El lenguaje secreto","El hilo de los dioses · Sesión 3","el-hilo-de-los-dioses.html#sesion-3"],
  ["La encrucijada","El hilo de los dioses · Sesión 4","el-hilo-de-los-dioses.html#sesion-4"],
  ["El desafío de las ideas","El hilo de los dioses · Sesión 5","el-hilo-de-los-dioses.html#sesion-5"],
  ["El taller creativo","El hilo de los dioses · Sesión 6","el-hilo-de-los-dioses.html#sesion-6"],
  ["El oráculo que se equivoca","El hilo de los dioses · Sesión 7","el-hilo-de-los-dioses.html#sesion-7"],
  ["El arte de revisar","El hilo de los dioses · Sesión 8","el-hilo-de-los-dioses.html#sesion-8"],
  ["La última página","El hilo de los dioses · Sesión 9","el-hilo-de-los-dioses.html#sesion-9"],

  ["Literatura", "1.º de ESO", "1-eso.html#temas-5"],
  ["El hilo de los dioses", "Lectura · 1.º de ESO", "el-hilo-de-los-dioses.html"],
  [
    "1.º de Bachillerato",
    "",
    "1-bachillerato.html"
  ],
  [
    "1.º de ESO",
    "",
    "1-eso.html"
  ],
  [
    "Ortografía",
    "1.º de ESO",
    "1-eso.html#temas-1"
  ],
  [
    "Mayúsculas",
    "1.º de ESO",
    "1-eso.html#tema-1-1"
  ],
  [
    "Acentuación",
    "1.º de ESO",
    "1-eso.html#tema-1-2"
  ],
  [
    "Tilde diacrítica",
    "1.º de ESO",
    "1-eso.html#tema-1-3"
  ],
  [
    "Gramática",
    "1.º de ESO",
    "1-eso.html#temas-2"
  ],
  [
    "El sustantivo",
    "1.º de ESO",
    "1-eso.html#tema-2-1"
  ],
  [
    "Los determinantes",
    "1.º de ESO",
    "1-eso.html#tema-2-2"
  ],
  [
    "Los pronombres",
    "1.º de ESO",
    "1-eso.html#tema-2-3"
  ],
  [
    "El grupo nominal",
    "1.º de ESO",
    "1-eso.html#tema-2-4"
  ],
  [
    "El adjetivo",
    "1.º de ESO",
    "1-eso.html#tema-2-5"
  ],
  [
    "El verbo",
    "1.º de ESO",
    "1-eso.html#tema-2-6"
  ],
  [
    "El adverbio",
    "1.º de ESO",
    "1-eso.html#tema-2-7"
  ],
  [
    "La preposición",
    "1.º de ESO",
    "1-eso.html#tema-2-8"
  ],
  [
    "La conjunción",
    "1.º de ESO",
    "1-eso.html#tema-2-9"
  ],
  [
    "La interjección",
    "1.º de ESO",
    "1-eso.html#tema-2-10"
  ],
  [
    "Comunicación y escritura",
    "1.º de ESO",
    "1-eso.html#temas-3"
  ],
  [
    "La comunicación",
    "1.º de ESO",
    "1-eso.html#tema-3-1"
  ],
  [
    "La noticia",
    "1.º de ESO",
    "1-eso.html#tema-3-2"
  ],
  [
    "El relato",
    "1.º de ESO",
    "1-eso.html#tema-3-3"
  ],
  [
    "Mi autobiografía",
    "1.º de ESO",
    "1-eso.html#tema-3-4"
  ],
  [
    "Lectura",
    "1.º de ESO",
    "1-eso.html#temas-4"
  ],
  [
    "Mitología", "1.º de ESO · Lectura", "mitos-griegos.html"
  ],
  [
    "Mitos griegos", "1.º de ESO · Mitología", "mitos-griegos.html"
  ],
  [
    "Comprensión lectora",
    "1.º de ESO",
    "1-eso.html#tema-4-1"
  ],
  [
    "2.º de Bachillerato",
    "",
    "2-bachillerato.html"
  ],
  [
    "2.º de ESO",
    "",
    "2-eso.html"
  ],
  [
    "Gramática y léxico",
    "2.º de ESO",
    "2-eso.html#temas-1"
  ],
  [
    "Clases de palabras",
    "2.º de ESO",
    "2-eso.html#tema-1-1"
  ],
  [
    "Grupos sintácticos",
    "2.º de ESO",
    "2-eso.html#tema-1-2"
  ],
  [
    "Sujeto y predicado",
    "2.º de ESO",
    "2-eso.html#tema-1-3"
  ],
  [
    "Comunicación y escritura",
    "2.º de ESO",
    "2-eso.html#temas-2"
  ],
  [
    "Narración y descripción",
    "2.º de ESO",
    "2-eso.html#tema-2-1"
  ],
  [
    "El diálogo",
    "2.º de ESO",
    "2-eso.html#tema-2-2"
  ],
  [
    "Redacciones de autoconocimiento",
    "2.º de ESO",
    "2-eso.html#tema-2-3"
  ],
  [
    "Lectura y literatura",
    "2.º de ESO",
    "2-eso.html#temas-3"
  ],
  [
    "El cuento y la moraleja",
    "2.º de ESO",
    "2-eso.html#tema-3-1"
  ],
  [
    "El conde Lucanor",
    "2.º de ESO",
    "2-eso.html#tema-3-2"
  ],
  [
    "3.º de ESO",
    "",
    "3-eso.html"
  ],
  [
    "Literatura",
    "3.º de ESO",
    "3-eso.html#temas-1"
  ],
  [
    "Contexto de la Edad Media",
    "3.º de ESO",
    "3-eso.html#tema-1-1"
  ],
  [
    "Lírica popular: jarchas, cantigas y villancicos",
    "3.º de ESO",
    "3-eso.html#tema-1-2"
  ],
  [
    "Mester de juglaría y Cantar de mio Cid",
    "3.º de ESO",
    "3-eso.html#tema-1-3"
  ],
  [
    "Mester de clerecía: Berceo y el Arcipreste de Hita",
    "3.º de ESO",
    "3-eso.html#tema-1-4"
  ],
  [
    "Don Juan Manuel y El conde Lucanor",
    "3.º de ESO",
    "3-eso.html#tema-1-5"
  ],
  [
    "Jorge Manrique y las Coplas",
    "3.º de ESO",
    "3-eso.html#tema-1-6"
  ],
  [
    "La Celestina",
    "3.º de ESO",
    "3-eso.html#tema-1-7"
  ],
  [
    "Comunicación y escritura",
    "3.º de ESO",
    "3-eso.html#temas-2"
  ],
  [
    "El texto explicativo",
    "3.º de ESO",
    "3-eso.html#tema-2-1"
  ],
  [
    "Planificación, redacción y revisión",
    "3.º de ESO",
    "3-eso.html#tema-2-2"
  ],
  [
    "Lecturas",
    "3.º de ESO",
    "3-eso.html#temas-3"
  ],
  [
    "Relatos fantásticos y de terror",
    "3.º de ESO",
    "3-eso.html#tema-3-1"
  ],
  [
    "Rebeldes",
    "3.º de ESO",
    "3-eso.html#tema-3-2"
  ],
  [
    "4.º de ESO",
    "",
    "4-eso.html"
  ],
  [
    "Gramática y léxico",
    "4.º de ESO",
    "4-eso.html#temas-1"
  ],
  [
    "La oración simple",
    "4.º de ESO",
    "4-eso.html#tema-1-1"
  ],
  [
    "La oración compuesta",
    "4.º de ESO",
    "4-eso.html#tema-1-2"
  ],
  [
    "Léxico y formación de palabras",
    "4.º de ESO",
    "4-eso.html#tema-1-3"
  ],
  [
    "Comunicación y escritura",
    "4.º de ESO",
    "4-eso.html#temas-2"
  ],
  [
    "El texto argumentativo",
    "4.º de ESO",
    "4-eso.html#tema-2-1"
  ],
  [
    "Cohesión y conectores",
    "4.º de ESO",
    "4-eso.html#tema-2-2"
  ],
  [
    "Comentario de texto",
    "4.º de ESO",
    "4-eso.html#tema-2-3"
  ],
  [
    "Literatura",
    "4.º de ESO",
    "4-eso.html#temas-3"
  ],
  [
    "Romanticismo y Realismo",
    "4.º de ESO",
    "4-eso.html#tema-3-1"
  ],
  [
    "Modernismo y Generación del 98",
    "4.º de ESO",
    "4-eso.html#tema-3-2"
  ],
  [
    "Generación del 27",
    "4.º de ESO",
    "4-eso.html#tema-3-3"
  ],
  [
    "Literatura contemporánea",
    "4.º de ESO",
    "4-eso.html#tema-3-4"
  ]
];

const query = document.querySelector('#consulta');
const results = document.querySelector('#resultados');
const searchStatus = document.querySelector('#resultados-estado');

function normalizeSearch(text) {
  return text.toLocaleLowerCase('es').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
}

query.addEventListener('input', () => {
  const terms = normalizeSearch(query.value).split(/\s+/).filter(Boolean);
  results.replaceChildren();
  searchStatus.textContent = '';
  if (!terms.length) return;

  const matches = searchIndex.filter(([title, course]) => {
    const entry = normalizeSearch(title + ' ' + course);
    return terms.every(term => entry.includes(term));
  });
  const visible = matches.slice(0, 20);
  searchStatus.textContent = matches.length > visible.length
    ? `Se muestran ${visible.length} de ${matches.length} resultados. Puedes concretar la búsqueda.`
    : matches.length === 1 ? '1 resultado.' : `${matches.length} resultados.`;
  for (const [title, course, url] of visible) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.addEventListener('click', () => { query.value=''; setTimeout(()=>query.dispatchEvent(new Event('input')),0); });
    link.textContent = course ? `${title} · ${course}` : title;
    item.append(link);
    results.append(item);
  }
});

document.addEventListener('keydown', e => { if(e.key==='Escape'){query.value='';query.dispatchEvent(new Event('input'))} });
document.addEventListener('click', e => { if(!e.target.closest('.search-panel')){query.value='';query.dispatchEvent(new Event('input'))} });

 // Guía de estudio compartida por las páginas con buscador.
 (() => {
   const assistant = document.createElement('script');
   assistant.src = new URL('auri.js?v=679e4b46', document.currentScript?.src || document.baseURI).href;
   document.head.append(assistant);
 })();
