/* Kaydırınca başlayan hareketler. data-canli taşıyan bir öğe ekrana girince "gorundu" sınıfını alır;
   hareketin kendisi site.css dosyasında. data-canli="surekli" olanlar ekrandan çıkınca sınıfı bırakır. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('[data-canli]');
  if (!els.length) return;

  // İkonların kendini çizmesi için her çizginin uzunluğu gerekir.
  els.forEach(function (el) {
    el.querySelectorAll('svg:not(.cizgi) *').forEach(function (shape) {
      if (typeof shape.getTotalLength !== 'function') return;
      try { shape.style.setProperty('--u', Math.ceil(shape.getTotalLength()) + 'px'); } catch (e) {}
    });
  });

  document.documentElement.classList.add('canli');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var surekli = entry.target.getAttribute('data-canli') === 'surekli';
      if (entry.isIntersecting) {
        entry.target.classList.add('gorundu');
        if (!surekli) io.unobserve(entry.target);
      } else if (surekli) {
        entry.target.classList.remove('gorundu');
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

  els.forEach(function (el) { io.observe(el); });
})();
