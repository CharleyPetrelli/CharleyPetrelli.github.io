// Tema (nero predefinito) e lingua (italiano, inglese o spagnolo), ricordati tra le pagine.
(function () {
  var h = document.documentElement, t = null, l = null;
  try { t = localStorage.getItem('cp_tema'); l = localStorage.getItem('cp_lingua'); } catch (e) {}
  h.dataset.tema = t || 'chiaro';
  var b = (navigator.language || 'it').slice(0, 2);
  h.lang = l || (b === 'it' ? 'it' : b === 'es' ? 'es' : 'en');
})();
var ICONE = {
  luna: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sole: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
};
function ic(k) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONE[k] + '</svg>'; }
var TESTI = {
  chiaro: {it: 'Passa al tema chiaro', en: 'Switch to light theme', es: 'Cambiar al tema claro'},
  scuro: {it: 'Passa al tema scuro', en: 'Switch to dark theme', es: 'Cambiar al tema oscuro'}
};
function aggiorna() {
  var h = document.documentElement, l = h.lang, scuro = h.dataset.tema === 'scuro';
  var b = document.getElementById('tema');
  b.innerHTML = ic(scuro ? 'sole' : 'luna');
  b.title = (scuro ? TESTI.chiaro : TESTI.scuro)[l]; b.setAttribute('aria-label', b.title);
  document.querySelectorAll('.lingua button').forEach(function (x) { x.classList.toggle('on', x.dataset.l === l); x.setAttribute('aria-pressed', x.dataset.l === l); });
  var m = document.querySelector('meta[name="titolo-' + l + '"]'); if (m) document.title = m.content;
}
document.addEventListener('DOMContentLoaded', function () {
  aggiorna();
  document.getElementById('tema').onclick = function () {
    var h = document.documentElement, n = h.dataset.tema === 'scuro' ? 'chiaro' : 'scuro';
    h.dataset.tema = n; try { localStorage.setItem('cp_tema', n); } catch (e) {} aggiorna();
  };
  document.querySelectorAll('.lingua button').forEach(function (x) {
    x.onclick = function () { document.documentElement.lang = x.dataset.l; try { localStorage.setItem('cp_lingua', x.dataset.l); } catch (e) {} aggiorna(); };
  });
  var m = document.getElementById('menu');
  if (m) m.onclick = function () { document.querySelector('nav').classList.toggle('aperto'); };
});
