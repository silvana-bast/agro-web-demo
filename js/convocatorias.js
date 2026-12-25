// ============================================================
//  PANEL DE CONVOCATORIAS: este es el archivo que se actualiza
// ============================================================
//  - Fechas en formato AÑO-MES-DÍA, por ejemplo "2027-02-09".
//  - El estado (Abierta, Próxima, Cerrada) se calcula solo con las fechas.
//  - Si aún no hay fecha, deja desde: "" y hasta: "" y escribe la referencia.
//  - tema: "riego", "suelos", "comunidad", "ambiente" o "negocio"
const REVISADO = "2026-12-25"; // cambia esta fecha cada vez que revises el panel

const CONVOCATORIAS = [
  {
    institucion: "CNR · Ley de Riego",
    nombre: "Pequeña agricultura para mujeres (concurso 206-2026)",
    detalle: "Bonificación para obras de riego de pequeñas agricultoras. Incluye la Región de Coquimbo.",
    tema: "riego",
    desde: "2026-11-18",
    hasta: "2026-12-28",
    referencia: "",
    enlace: "https://www.cnr.gob.cl/agricultores/calendario-de-concurso/",
    foto: "img/campo.jpg",
  },
  {
    institucion: "CNR · Ley de Riego",
    nombre: "Emergencias para obras definitivas (concurso 31-2026)",
    detalle: "Obras de riego definitivas por emergencia. Regiones de Atacama, Coquimbo y Valparaíso.",
    tema: "riego",
    desde: "2026-12-09",
    hasta: "2026-12-29",
    referencia: "",
    enlace: "https://www.cnr.gob.cl/agricultores/calendario-de-concurso/",
    foto: "img/cultivo.jpg",
  },
  {
    institucion: "INDAP · SIRSD-S",
    nombre: "Recuperación de suelos degradados",
    detalle: "Financia planes de manejo para recuperar o mantener suelos agropecuarios.",
    tema: "suelos",
    desde: "",
    hasta: "",
    referencia: "En 2026, Coquimbo postuló del 9 de febrero al 30 de marzo.",
    enlace: "https://www.indap.gob.cl/concursos/todos-los-concursos",
    foto: "img/cerros.jpg",
  },
  {
    institucion: "Gobierno Regional de Coquimbo",
    nombre: "Fondos Concursables",
    detalle: "Subvenciones para proyectos de organizaciones privadas sin fines de lucro.",
    tema: "comunidad",
    desde: "",
    hasta: "",
    referencia: "En 2026 se postuló del 9 de febrero al 13 de marzo.",
    enlace: "https://www.gorecoquimbo.cl/fondos-concursables-2026",
    foto: "img/valle.jpg",
  },
  {
    institucion: "Sercotec",
    nombre: "Capital Semilla Emprende Coquimbo",
    detalle: "Apoyo para poner en marcha un negocio nuevo.",
    tema: "negocio",
    desde: "",
    hasta: "",
    referencia: "En 2026 se postuló entre fines de abril y mediados de mayo.",
    enlace: "https://www.sercotec.cl/convocatoria/capital-semilla-emprende-region-de-coquimbo-2026/",
    foto: "img/negocio.jpg",
  },
  {
    institucion: "Ministerio del Medio Ambiente",
    nombre: "Fondo de Protección Ambiental 2027",
    detalle: "Proyectos ambientales de organizaciones y comunidades.",
    tema: "ambiente",
    desde: "2026-08-28",
    hasta: "2026-10-14",
    referencia: "",
    enlace: "https://fondos.mma.gob.cl/",
    foto: "img/lago.jpg",
  },
];
