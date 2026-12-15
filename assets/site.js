// Huguenot Healthcare site: language, menu, header, reveals and the scroll sequences.
(function () {
  var root = document.documentElement;
  var KEY = 'hh-lang';
  root.classList.add('js');

  // Korean is the default. English only when chosen (toggle or ?lang=en).
  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ko' || q === 'en') return q;
    try { var s = localStorage.getItem(KEY); if (s === 'ko' || s === 'en') return s; } catch (e) {}
    return 'ko';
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
    if (typeof onScroll === 'function') requestAnimationFrame(onScroll);
  }
  setLang(initialLang());

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var onScroll;

  document.addEventListener('DOMContentLoaded', function () {
    setLang(root.getAttribute('data-lang'));
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });

    // Menu
    var btn = document.querySelector('.menu-btn');
    var nav = document.querySelector('.nav');
    if (btn && nav) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        document.body.classList.toggle('menu-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open'); document.body.classList.remove('menu-open'); });
      });
    }

    var y = document.getElementById('y');
    if (y) y.textContent = new Date().getFullYear();

    // Reveal once on entry
    var pending = Array.prototype.slice.call(document.querySelectorAll('[data-reveal], .draw-on-view'));
    function reveal(vh) {
      if (!pending.length) return;
      pending = pending.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.88 && r.bottom > 0 && (r.width || r.height)) { el.classList.add('in'); return false; }
        return true;
      });
    }

    // Count-up numbers
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, end = +el.dataset.count, t0 = null;
        if (reduce) { el.textContent = end; return; }
        function step(t) {
          if (!t0) t0 = t;
          var k = Math.min((t - t0) / 1400, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: .6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

    // Split statement paragraphs into words
    // Keeps <br> and the highlighted lead line (.hl) intact
    function splitWords(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var words = n.textContent.split(/\s+/).filter(Boolean);
          if (!words.length) return;
          var span = document.createElement('span');
          span.innerHTML = words.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
          node.replaceChild(span, n);
        } else if (n.nodeType === 1 && n.nodeName !== 'BR') splitWords(n);
      });
    }
    document.querySelectorAll('.statement p.big').forEach(splitWords);

    // "What we do" chapters drive the sticky stage
    var scenes = document.querySelectorAll('.stage .scene');
    var counter = document.querySelector('.stage .count');
    var chaps = document.querySelectorAll('.chap');
    var stageEl = document.querySelector('.stage');
    var activeChap = -1;
    function pickChapter(vh) {
      if (!chaps.length) return;
      var ref = vh / 2;
      if (window.innerWidth <= 880 && stageEl) ref = (Math.max(stageEl.getBoundingClientRect().bottom, 0) + vh) / 2;
      var best = 0, bestD = Infinity;
      chaps.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs(r.top + r.height / 2 - ref);
        if (d < bestD) { bestD = d; best = i; }
      });
      if (best === activeChap) return;
      activeChap = best;
      chaps.forEach(function (c, i) { c.classList.toggle('on', i === best); });
      scenes.forEach(function (s, j) { s.classList.toggle('on', j === best); });
      if (counter) counter.textContent = (best + 1) + ' / ' + scenes.length;
    }

    var header = document.querySelector('.site-header');
    var pins = document.querySelectorAll('[data-pin]');

    onScroll = function () {
      if (header) header.classList.toggle('solid', window.scrollY > 40 || !document.body.classList.contains('has-hero'));
      var vh = window.innerHeight;
      pickChapter(vh);
      reveal(vh);
      pins.forEach(function (sec) {
        var r = sec.getBoundingClientRect();
        var span = r.height - vh;
        var p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 1;
        sec.style.setProperty('--p', p.toFixed(4));
        if (sec.classList.contains('statement')) {
          var ws = sec.querySelectorAll('p.big:not([hidden]) .w');
          var visible = Array.prototype.filter.call(ws, function (w) { return w.offsetParent !== null; });
          var lit = Math.round(p * 1.15 * visible.length);
          visible.forEach(function (w, i) { w.classList.toggle('lit', reduce || i < lit); });
        }
        if (sec.classList.contains('op-track')) {
          var steps = sec.querySelectorAll('.op-steps li');
          var fig = sec.querySelector('.op-fig');
          var n = steps.length;
          var k = reduce ? n : Math.min(n, Math.floor(p * n * 1.08) + 1);
          steps.forEach(function (li, i) { li.classList.toggle('on', i === k - 1); li.classList.toggle('done', i < k - 1); });
          if (fig) for (var j = 1; j <= n; j++) fig.classList.toggle('s' + j, j <= k);
          var c = sec.querySelector('.op-stage .count');
          if (c) c.textContent = k + ' / ' + n;
        }
        if (sec.classList.contains('route')) {
          var lis = sec.querySelectorAll('.nodes li');
          var last = -1;
          lis.forEach(function (li, i) { var on = reduce || p >= i / (lis.length - 1) - 0.001; li.classList.toggle('done', on); if (on) last = i; });
          lis.forEach(function (li, i) { li.classList.toggle('cur', i === last); });
        }
      });
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  });
})();
