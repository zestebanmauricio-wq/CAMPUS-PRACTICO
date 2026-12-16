// Calificación rápida por estrellas (se guarda en este dispositivo) + guardia para páginas sin widget.
(function () {
  document.querySelectorAll('.stars').forEach(function (box) {
    var key = 'cp-rating-' + (box.dataset.product || 'producto');
    var btns = Array.prototype.slice.call(box.querySelectorAll('button'));
    var msg = document.getElementById(box.dataset.msg);
    function paint(v) {
      btns.forEach(function (b) { b.classList.toggle('on', Number(b.dataset.v) <= v); });
    }
    var saved = localStorage.getItem(key);
    if (saved && msg) {
      paint(Number(saved));
      msg.textContent = 'Tu calificación: ' + saved + '/5 (guardada en este dispositivo)';
    }
    btns.forEach(function (b) {
      b.addEventListener('mouseenter', function () { paint(Number(b.dataset.v)); });
      b.addEventListener('focus', function () { paint(Number(b.dataset.v)); });
      b.addEventListener('click', function () {
        var v = Number(b.dataset.v);
        try { localStorage.setItem(key, String(v)); } catch (e) {}
        paint(v);
        if (msg) msg.textContent = '¡Gracias! Marcaste ' + v + '/5. Cuéntanos qué te pareció en los comentarios.';
      });
    });
    box.addEventListener('mouseleave', function () { paint(Number(localStorage.getItem(key) || 0)); });
  });
})();
