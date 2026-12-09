// Huguenot Healthcare site: language toggle and mobile menu.
(function () {
  var root = document.documentElement;
  var KEY = 'hh-lang';

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ko' || q === 'en') return q;
    try { var s = localStorage.getItem(KEY); if (s === 'ko' || s === 'en') return s; } catch (e) {}
    return (navigator.language || 'ko').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
  }

  setLang(initialLang());

  document.addEventListener('DOMContentLoaded', function () {
    setLang(root.getAttribute('data-lang'));
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });
    var btn = document.querySelector('.menu-btn');
    var nav = document.querySelector('.nav');
    if (btn && nav) {
      btn.addEventListener('click', function () {
        btn.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
      });
    }
    var y = document.getElementById('y');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
