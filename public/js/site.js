// Small site-wide behaviour: the menu and the privacy notice. No tracking.

// Menu: items with an arrow open their list of pages on hover (computers) or on tap/click (phones).
(function () {
  var items = document.querySelectorAll('.nav li');
  function closeAll(except) {
    items.forEach(function (li) {
      if (li !== except && li.classList.contains('open')) {
        li.classList.remove('open');
        var b = li.querySelector('button.nav-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  }
  document.querySelectorAll('.nav button.nav-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = btn.parentElement;
      var open = !li.classList.contains('open');
      closeAll(li);
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) btn.blur();
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav li.open')) closeAll(null);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
(function () {
  var box = document.getElementById('cookie-notice');
  var ok = document.getElementById('cookie-ok');
  if (!box || !ok) return;
  try {
    if (localStorage.getItem('privacy-ok') === '1') return;
  } catch (e) { /* storage blocked: still show the notice */ }
  box.classList.add('show');
  ok.addEventListener('click', function () {
    try { localStorage.setItem('privacy-ok', '1'); } catch (e) {}
    box.classList.remove('show');
  });
})();

// Gentle motion: sections marked "rv" fade up as they scroll into view, and figures marked
// data-count count up once. Nothing moves for visitors who ask their device for reduced motion.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = document.querySelectorAll('.rv, .lt .lc > *, .lt .seq > li, .lt .h2, .lt .kicker');
  document.documentElement.classList.add('reveal-on');
  items.forEach(function (el) { el.classList.add('rv'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });

  var nums = document.querySelectorAll('[data-count]');
  var no = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      no.unobserve(e.target);
      var el = e.target, end = +el.getAttribute('data-count'), t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min((t - t0) / 1600, 1);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3)))) + (el.getAttribute('data-suffix') || '');
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: .4 });
  nums.forEach(function (el) { no.observe(el); });
})();
