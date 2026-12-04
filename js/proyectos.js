/* ==========================================================
   proyectos.js — dibuja tecnologías, estadísticas y proyectos
   a partir de lo que escribiste en datos.js
   ========================================================== */
(function () {
  var total = PROYECTOS.length;

  function contar(id) {
    return PROYECTOS.filter(function (p) { return p.tecnologias.indexOf(id) !== -1; }).length;
  }

  /* Fila de tecnologías de la portada */
  var fila = document.getElementById("techRow");
  TECNOLOGIAS.forEach(function (t) {
    var li = el("li", "tech-chip", t.sigla);
    li.title = t.nombre;
    fila.appendChild(li);
  });

  /* Tarjetas de tecnologías con barra de progreso (las más usadas primero) */
  var rejilla = document.getElementById("techGrid");
  TECNOLOGIAS.slice().sort(function (a, b) { return contar(b.id) - contar(a.id); }).forEach(function (t) {
    var n = contar(t.id), pct = Math.round((n / total) * 100);
    var col = el("div", "col"), tile = el("div", "tile"), top = el("div", "tile-top");
    top.appendChild(el("span", "tile-ico", t.sigla));
    top.appendChild(el("span", "tile-name", t.nombre));
    top.appendChild(el("span", "tile-count", n + " de " + total));
    var prog = el("div", "progress");
    prog.setAttribute("role", "progressbar");
    prog.setAttribute("aria-label", t.nombre + ": usado en " + n + " de " + total + " proyectos");
    prog.setAttribute("aria-valuenow", String(pct));
    prog.setAttribute("aria-valuemin", "0");
    prog.setAttribute("aria-valuemax", "100");
    var barra = el("div", "progress-bar");
    barra.style.width = pct + "%";
    prog.appendChild(barra);
    tile.appendChild(top); tile.appendChild(prog); col.appendChild(tile); rejilla.appendChild(col);
  });

  /* Estadísticas (se calculan con tus datos) */
  var areas = {};
  PROYECTOS.forEach(function (p) { areas[p.cat] = true; });
  var datos = [
    { ico: "folder", num: String(total), txt: "Proyectos construidos" },
    { ico: "layers", num: String(Object.keys(areas).length), txt: "Áreas: web, móvil y datos" },
    { ico: "code", num: String(TECNOLOGIAS.length), txt: "Tecnologías usadas" },
    { ico: "users", num: "Equipo", txt: "Trabajo con otros desarrolladores" }
  ];
  var cont = document.getElementById("stats");
  datos.forEach(function (d) {
    var s = el("div", "stat"), ic = el("span", "stat-ico"), t = el("div");
    ic.appendChild(icono(d.ico));
    t.appendChild(el("div", "stat-num", d.num));
    t.appendChild(el("div", "stat-label", d.txt));
    s.appendChild(ic); s.appendChild(t); cont.appendChild(s);
  });

  /* Ventana de detalle */
  var ventana = new bootstrap.Modal(document.getElementById("detalle"));
  function abrir(p) {
    document.getElementById("detalleTitulo").textContent = p.titulo;
    var b = document.getElementById("detalleBanner");
    b.className = "modal-banner " + p.tono; b.textContent = p.etiqueta;
    document.getElementById("detalleTexto").textContent = p.texto;
    var ul = document.getElementById("detalleLista"); ul.textContent = "";
    p.aportes.forEach(function (a) { ul.appendChild(el("li", "", a)); });
    var st = document.getElementById("detalleStack"); st.textContent = "";
    p.stack.forEach(function (s) { st.appendChild(el("span", "chip", s)); });
    var lk = document.getElementById("detalleLinks"); lk.textContent = "";
    lk.appendChild(visitar(p.demo, "btn btn-primary"));
    if (p.codigo) { lk.appendChild(enlaceExterno(p.codigo, "Ver código", "btn btn-outline-primary", "github")); }
    ventana.show();
  }

  /* Tarjetas de proyectos */
  var grid = document.getElementById("grid");
  PROYECTOS.forEach(function (p, i) {
    var col = el("div", "col"); col.dataset.cat = p.cat;
    var card = el("article", "card h-100");
    var shot = el("div", "shot " + p.tono);
    shot.appendChild(el("span", "shot-num", String(i + 1).padStart(2, "0")));
    shot.appendChild(el("span", "shot-tag", p.etiqueta));
    var body = el("div", "card-body d-flex flex-column gap-3");
    body.appendChild(el("h3", "", p.titulo));
    body.appendChild(el("p", "", p.texto));
    var chips = el("div", "chips");
    p.stack.forEach(function (s) { chips.appendChild(el("span", "chip", s)); });
    body.appendChild(chips);
    var pie = el("div", "card-links mt-auto");
    pie.appendChild(visitar(p.demo, "btn btn-primary btn-sm"));
    var det = el("button", "btn btn-outline-primary btn-sm", "Ver detalles");
    det.type = "button";
    det.addEventListener("click", function () { abrir(p); });
    pie.appendChild(det);
    if (p.codigo) { pie.appendChild(enlaceExterno(p.codigo, "Código", "", "github")); }
    body.appendChild(pie);
    card.appendChild(shot); card.appendChild(body); col.appendChild(card); grid.appendChild(col);
  });

  /* Filtros */
  document.querySelectorAll("#filtros .nav-link").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.f;
      document.querySelectorAll("#filtros .nav-link").forEach(function (x) {
        var on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      grid.querySelectorAll(".col").forEach(function (c) { c.hidden = !(f === "todos" || c.dataset.cat === f); });
    });
  });
})();
