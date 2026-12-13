/* Seletor de tema: claro, escuro e azul. A escolha fica salva no navegador. */
(function () {
  var CORES = { claro: '#faf8f4', escuro: '#14120f', azul: '#0b1628' };
  var root = document.documentElement;

  function atual() { return root.getAttribute('data-theme') || 'claro'; }

  function aplicar(tema, salvar) {
    if (!CORES[tema]) tema = 'claro';
    if (tema === 'claro') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', tema);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', CORES[tema]);
    var botoes = document.querySelectorAll('.tema-switch button');
    for (var i = 0; i < botoes.length; i++) {
      botoes[i].setAttribute('aria-pressed', String(botoes[i].getAttribute('data-tema') === tema));
    }
    if (salvar) { try { localStorage.setItem('tema', tema); } catch (e) {} }
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.tema-switch button');
    if (b) aplicar(b.getAttribute('data-tema'), true);
  });

  // Outra aba mudou o tema: acompanha.
  window.addEventListener('storage', function (ev) {
    if (ev.key === 'tema' && ev.newValue) aplicar(ev.newValue, false);
  });

  aplicar(atual(), false);
})();
