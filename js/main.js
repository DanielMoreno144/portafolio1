/* ==========================================================
   main.js — menú, contacto, CV y foto
   ========================================================== */
(function () {
  /* CV */
  document.getElementById("cvSlot").appendChild(
    enlaceExterno(CONFIG.cv, "Descargar CV", "btn btn-outline-primary btn-lg", "download", "Añade tu CV en js/datos.js")
  );

  /* Redes y correo */
  var redes = document.getElementById("redes");
  redes.appendChild(enlaceExterno(CONFIG.github, "", "btn btn-outline-primary social", "github", "GitHub pendiente"));
  redes.appendChild(enlaceExterno(CONFIG.linkedin, "", "btn btn-outline-primary social", "linkedin", "LinkedIn pendiente"));
  if (CONFIG.github) { redes.firstChild.setAttribute("aria-label", "GitHub"); }
  if (CONFIG.linkedin) { redes.children[1].setAttribute("aria-label", "LinkedIn"); }

  function copiar(texto, mensaje) {
    try {
      navigator.clipboard.writeText(texto).then(
        function () { aviso(mensaje); },
        function () { aviso("Selecciona el texto para copiarlo"); }
      );
    } catch (e) { aviso("Selecciona el texto para copiarlo"); }
  }
  var lista = document.getElementById("contactos");
  var li = el("li", "list-group-item"), d = el("div");
  d.appendChild(el("small", "", "Correo"));
  d.appendChild(el("b", "", CONFIG.correo));
  var bc = el("button", "btn btn-outline-primary btn-sm", "Copiar"); bc.type = "button";
  bc.addEventListener("click", function () { copiar(CONFIG.correo, "Correo copiado"); });
  li.appendChild(d); li.appendChild(bc); lista.appendChild(li);
  document.getElementById("btnEscribir").addEventListener("click", function () { copiar(CONFIG.correo, "Correo copiado"); });

  /* Foto: si no existe img/foto.jpg se muestra la imagen de ejemplo */
  var foto = document.getElementById("foto");
  function ejemplo() { foto.removeEventListener("error", ejemplo); foto.src = "img/foto-ejemplo.svg"; }
  foto.addEventListener("error", ejemplo);
  if (foto.complete && foto.naturalWidth === 0) { ejemplo(); }

  /* Resaltar la sección visible en el menú */
  try { new bootstrap.ScrollSpy(document.body, { target: "#navMain", rootMargin: "-20% 0px -60% 0px", smoothScroll: true }); } catch (e) {}

  /* Cerrar el menú del celular al elegir una sección */
  document.querySelectorAll("#menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      var m = document.getElementById("menu");
      if (m.classList.contains("show")) { bootstrap.Collapse.getOrCreateInstance(m).hide(); }
    });
  });
})();
