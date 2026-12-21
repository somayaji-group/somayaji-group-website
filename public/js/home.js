// Home page: the 360° solutions dial in the hero. It cycles through the three solutions
// until the visitor picks one. Tabs and the enquiry form are handled by /js/inner.js. No tracking.
(function () {
  var nodes = [].slice.call(document.querySelectorAll('.node'));
  var sols = [].slice.call(document.querySelectorAll('.sol'));
  var tilesEl = document.querySelector('.sol-tiles');
  if (!tilesEl) return;
  var cur = 0, timer = null;

  function pick(k) {
    cur = k;
    nodes.concat(sols).forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.node === k)); });
    document.querySelectorAll('.orbit .o-arc, .orbit .o-spoke').forEach(function (el) {
      el.classList.toggle('on', +(el.dataset.arc || el.dataset.spoke) === k);
    });
    sols.forEach(function (s) { var bar = s.querySelector('.sol-bar'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; });
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } tilesEl.classList.add('stopped'); }

  nodes.forEach(function (n) { n.addEventListener('click', function () { stop(); pick(+n.dataset.node); }); });
  sols.forEach(function (n) {
    n.addEventListener('click', function () {
      stop();
      pick(+n.dataset.node);
      var tab = document.querySelectorAll('#platform [role="tab"]')[+n.dataset.node];
      if (tab) tab.click();
      var p = document.getElementById('platform');
      if (p) p.scrollIntoView({ behavior: 'smooth' });
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    tilesEl.classList.add('stopped');
    var os = document.querySelector('.orbit svg');
    if (os && os.pauseAnimations) os.pauseAnimations();
  } else {
    timer = setInterval(function () { pick((cur + 1) % 3); }, 4500);
  }
})();
