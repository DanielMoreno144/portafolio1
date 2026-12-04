/* ==========================================================
   tema.js — cambio de paleta de colores (panel "Colores")
   Los colores de cada paleta están en css/tema.css
   ========================================================== */
(function () {
  var MODOS = { azul: "dark", beige: "light", medianoche: "dark", arena: "dark" };
  var root = document.documentElement;

  function aplicar(nombre) {
    if (!MODOS[nombre]) { nombre = "azul"; }
    root.setAttribute("data-palette", nombre);
    root.setAttribute("data-bs-theme", MODOS[nombre]);
    var radio = document.getElementById("pal-" + nombre);
    if (radio) { radio.checked = true; }
    guardar("portafolio-paleta", nombre);
  }

  document.querySelectorAll('input[name="paleta"]').forEach(function (r) {
    r.addEventListener("change", function () { aplicar(r.value); });
  });
  aplicar(leer("portafolio-paleta") || "azul");
})();
