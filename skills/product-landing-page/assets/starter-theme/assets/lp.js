(function () {
  if (window.__lpReady) return;
  window.__lpReady = true;

  // Lazy videos: load near the screen, pause when they leave it.
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var v = entry.target;
      if (entry.isIntersecting) {
        if (!v.getAttribute('src')) v.src = v.dataset.src;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else if (!v.paused) v.pause();
    });
  }, { rootMargin: '250px 0px' }) : null;

  function watchVideos() {
    document.querySelectorAll('.lp video[data-src]').forEach(function (v) {
      if (v._lp) return;
      v._lp = true;
      v.muted = true;
      if (io) io.observe(v); else v.src = v.dataset.src;
    });
  }

  // Some themes cancel every <summary> click. Keep them away from ours.
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.lp summary')) e.stopPropagation();
  }, true);

  // Sticky bar: on after the hero button scrolls away, off once pricing arrives.
  var bar = null;
  function setupBar() {
    var fresh = Array.prototype.find.call(document.querySelectorAll('[data-lp-bar]'), function (b) { return b !== bar; });
    if (fresh) {
      if (bar) bar.remove();
      bar = fresh;
      document.body.appendChild(bar); // out of the theme's section stacking
      bar.querySelector('[data-lp-bar-buy]').addEventListener('click', function () {
        var buy = document.querySelector('[data-lp-buy]');
        if (buy) buy.click(); // same checkout as the main button
      });
    }
    updateBar();
  }
  function updateBar() {
    if (!bar) return;
    var hero = document.querySelector('[data-lp-hero-button]');
    var pricing = document.getElementById('pricing');
    var on = !!hero && hero.getBoundingClientRect().bottom < 0 &&
      !(pricing && pricing.getBoundingClientRect().top < window.innerHeight * 0.9);
    bar.classList.toggle('is-on', on);
    bar.inert = !on;
    bar.setAttribute('aria-hidden', String(!on));
  }
  window.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);

  function init() { watchVideos(); setupBar(); }
  init();
  ['load', 'reorder', 'unload'].forEach(function (name) {
    document.addEventListener('shopify:section:' + name, function () { setTimeout(init, 60); });
  });
})();
