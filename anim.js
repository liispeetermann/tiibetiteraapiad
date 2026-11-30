/* When a page is opened straight from disk (file://), folder links such as "artiklid/" would show a file list.
   Point them at the folder's index.html instead. On the live site (http/https) nothing changes. */
(function () {
  if (location.protocol !== 'file:') return;
  document.querySelectorAll('a[href]').forEach(function (a) {
    if (a.protocol === 'file:' && /\/$/.test(a.pathname)) a.pathname += 'index.html';
  });
})();

/* Gentle fade-and-rise as content scrolls into view.
   Skipped when the visitor prefers reduced motion or the browser lacks IntersectionObserver. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var selector = [
    '.sec:not(.hero):not(.footer) .fe > .b:not(.shape)',
    '.post-card',
    '.post-body .pb.text > *',
    '.post-body .pb:not(.text)',
    '.post-title'
  ].join(',');

  var els = Array.prototype.slice.call(document.querySelectorAll(selector));
  if (!els.length) return;

  document.documentElement.classList.add('anim-ready');

  var io = new IntersectionObserver(function (entries) {
    // Stagger items that appear together, at most 4 steps
    var batch = entries.filter(function (e) { return e.isIntersecting; });
    batch.forEach(function (e, i) {
      e.target.style.transitionDelay = Math.min(i, 4) * 70 + 'ms';
      e.target.classList.add('anim-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  els.forEach(function (el) {
    el.classList.add('anim');
    io.observe(el);
  });

  // Clean up after the animation so the transform never interferes with layout
  document.addEventListener('transitionend', function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains('anim-in') && e.propertyName === 'opacity') {
      t.classList.remove('anim', 'anim-in');
      t.style.transitionDelay = '';
    }
  });
})();
