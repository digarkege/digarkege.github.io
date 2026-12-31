/* Kaydırınca başlayan hareketler. data-canli taşıyan bir öğe ekrana girince "gorundu" sınıfını alır,
   ekrandan çıkınca bırakır; böylece her görünüşte baştan oynar. Hareketin kendisi site.css dosyasında. */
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

  // Ekrana girince başlar.
  var giris = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('gorundu');
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

  // Ekrandan tamamen çıkınca sıfırlanır; yeniden görününce baştan oynar.
  var cikis = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) entry.target.classList.remove('gorundu');
    });
  }, { threshold: 0 });

  els.forEach(function (el) { giris.observe(el); cikis.observe(el); });
})();
