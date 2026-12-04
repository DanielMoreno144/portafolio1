/* ==========================================================
   utilidades.js — funciones pequeñas que usan los demás archivos
   ========================================================== */

function el(tag, cls, texto) {
  var n = document.createElement(tag);
  if (cls) { n.className = cls; }
  if (texto) { n.textContent = texto; }
  return n;
}

/* Icono del conjunto definido en index.html (#i-nombre) */
function icono(nombre) {
  var ns = "http://www.w3.org/2000/svg";
  var s = document.createElementNS(ns, "svg");
  s.setAttribute("class", "icon");
  s.setAttribute("aria-hidden", "true");
  var u = document.createElementNS(ns, "use");
  u.setAttribute("href", "#i-" + nombre);
  s.appendChild(u);
  return s;
}

function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

function aviso(texto) {
  document.getElementById("avisoTexto").textContent = texto;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("aviso"), { delay: 2400 }).show();
}

/* Enlace externo que se abre en otra pestaña. Si no hay dirección, queda desactivado. */
function enlaceExterno(url, texto, cls, icon, pendiente) {
  var n;
  if (url) {
    n = el("a", cls); n.href = url; n.target = "_blank"; n.rel = "noopener";
  } else {
    n = el("button", cls); n.type = "button"; n.disabled = true; n.title = pendiente || "Enlace pendiente";
  }
  if (icon) { n.appendChild(icono(icon)); }
  if (texto) { n.appendChild(document.createTextNode(texto)); }
  else { n.setAttribute("aria-label", pendiente || "Enlace"); }
  return n;
}

function visitar(url, cls) {
  var n = enlaceExterno(url, "Visitar página", cls, null, "Enlace pendiente");
  if (url) { n.appendChild(icono("arrow")); }
  return n;
}
