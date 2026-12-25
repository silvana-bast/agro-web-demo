// Número de WhatsApp: solo dígitos, con código de país
const WHATSAPP = "56900000000";

const $ = (id) => document.getElementById(id);

/* ---------- Menú del celular ---------- */
const menu = (abierto) => {
  $("nav").classList.toggle("on", abierto);
  $("mb").setAttribute("aria-expanded", abierto);
};
$("mb").onclick = () => menu(!$("nav").classList.contains("on"));
$("nav").onclick = () => menu(false);

/* ---------- Panel de convocatorias ---------- */
const TEMAS = {
  riego: "Riego",
  suelos: "Suelos",
  comunidad: "Organizaciones",
  ambiente: "Medio ambiente",
  negocio: "Emprendimiento",
};
const aFecha = (texto) => {
  const [a, m, d] = texto.split("-").map(Number);
  return new Date(a, m - 1, d);
};
const mostrar = (texto) =>
  aFecha(texto).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });

// Calcula el estado de una convocatoria según la fecha de hoy
function estado(c) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  if (!c.hasta) return { orden: 2, clase: "pronto", texto: "Por anunciar" };
  if (c.desde && aFecha(c.desde) > hoy) return { orden: 1, clase: "pronto", texto: "Próxima" };
  const dias = Math.round((aFecha(c.hasta) - hoy) / 86400000);
  if (dias < 0) return { orden: 3, clase: "cerrada", texto: "Cerrada" };
  if (dias === 0) return { orden: 0, clase: "urgente", texto: "Cierra hoy" };
  if (dias <= 7)
    return { orden: 0, clase: "urgente", texto: dias === 1 ? "Cierra mañana" : `Cierra en ${dias} días` };
  return { orden: 0, clase: "abierta", texto: "Abierta" };
}

let filtro = "todas";
function pintar() {
  const lista = CONVOCATORIAS.filter((c) => filtro === "todas" || c.tema === filtro).sort(
    (a, b) => estado(a).orden - estado(b).orden || (a.hasta || "9").localeCompare(b.hasta || "9"),
  );
  $("fl").innerHTML = lista
    .map((c) => {
      const e = estado(c);
      const fechas = c.hasta
        ? `<dl><div><dt>Desde</dt><dd>${c.desde ? mostrar(c.desde) : "Por confirmar"}</dd></div>
           <div><dt>Hasta</dt><dd>${mostrar(c.hasta)}</dd></div></dl>`
        : `<p class="ref"><b>Fecha por anunciar.</b> ${c.referencia}</p>`;
      return `<article class="f">
        <div class="foto" style="background-image:url(${c.foto})"><span>${c.institucion}</span></div>
        <div class="cuerpo">
          <span class="e ${e.clase}">${e.texto}</span>
          <h3>${c.nombre}</h3>
          <p>${c.detalle}</p>
          ${fechas}
          <a class="ver" href="${c.enlace}" target="_blank" rel="noopener">Ver convocatoria oficial</a>
        </div>
      </article>`;
    })
    .join("");
  document
    .querySelectorAll("#filtros button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === filtro));
}
$("filtros").innerHTML = [["todas", "Todas"], ...Object.entries(TEMAS)]
  .map(([id, nombre]) => `<button type="button" data-t="${id}">${nombre}</button>`)
  .join("");
$("filtros").onclick = (ev) => {
  if (!ev.target.dataset.t) return;
  filtro = ev.target.dataset.t;
  pintar();
};
$("rev").textContent = mostrar(REVISADO);
pintar();

/* ---------- Orientador ---------- */
$("fo").onsubmit = (ev) => {
  ev.preventDefault();
  filtro = $("q2").value;
  pintar();
  const lista = CONVOCATORIAS.filter((c) => c.tema === filtro);
  const aviso =
    filtro === "comunidad" && $("q1").value !== "org"
      ? "<p>Los Fondos Concursables del GORE son para organizaciones sin fines de lucro. Conversemos para buscar otra alternativa.</p>"
      : "";
  const consejo =
    $("q3").value === "idea"
      ? "Como aún es una idea, parte por definir el problema, el presupuesto y quién será responsable."
      : "Como ya funciona, reúne antecedentes de tu actividad y cotizaciones de lo que quieres mejorar.";
  $("res").innerHTML = `<p><b>Podrías revisar:</b></p>
    <ul>${lista.map((c) => `<li>${c.nombre}: ${estado(c).texto.toLowerCase()}</li>`).join("")}</ul>
    ${aviso}<p>${consejo}</p>
    <p>Es una orientación inicial: los requisitos dependen de las bases vigentes.</p>
    <a class="b" href="#fondos">Ver fechas y enlaces</a>`;
  $("res").hidden = false;
};

/* ---------- Formulario de contacto ---------- */
$("fc").onsubmit = (ev) => {
  ev.preventDefault();
  const texto = `Hola, soy ${$("nom").value}, de ${$("com").value}. Quiero una asesoría para este proyecto: ${$("msg").value}`;
  const vista = document.createElement("pre");
  vista.textContent = texto;
  const boton = document.createElement("a");
  boton.className = "b";
  boton.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  boton.target = "_blank";
  boton.rel = "noopener";
  boton.textContent = "Abrir en WhatsApp";
  $("out").replaceChildren("Tu mensaje está listo. Aún no se ha enviado:", vista, boton);
  $("out").hidden = false;
};
