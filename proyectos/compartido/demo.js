/* Demos de Lanzate: en vez de escribirle a un negocio que no existe, muestran cómo llegaría el mensaje. */
(function () {
  var rubro = document.body.getAttribute("data-rubro");
  var wa = "https://wa.me/5491166035111?text=" + encodeURIComponent("Hola, vi la demo de " + rubro + " y quiero una web así para mi negocio.");
  document.querySelectorAll("[data-demo-quiero]").forEach(function (a) { a.href = wa; });
  var d = document.createElement("dialog");
  d.className = "demo-dialogo";
  d.setAttribute("aria-labelledby", "demo-titulo");
  d.innerHTML = '<h2 id="demo-titulo">Así llegaría el mensaje</h2><p>En una web real se abre WhatsApp con este texto listo para enviar:</p><div class="demo-globo"></div>' +
    '<div class="demo-acciones"><a target="_blank" rel="noopener">Quiero una web así</a><button type="button">Seguir mirando</button></div>';
  document.body.appendChild(d);
  d.querySelector("a").href = wa;
  d.querySelector("button").addEventListener("click", function () { d.close(); });
  d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  window.demoMensaje = function (texto) { d.querySelector(".demo-globo").textContent = texto; d.showModal(); };
  document.querySelectorAll("[data-demo-msg]").forEach(function (b) {
    b.addEventListener("click", function () { window.demoMensaje(b.getAttribute("data-demo-msg")); });
  });
})();
