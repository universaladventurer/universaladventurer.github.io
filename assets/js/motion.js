/* Scroll-reveal for page content (~1 KB, no dependencies).
   Elements already on screen at load fade in with a short stagger;
   the rest reveal once as they scroll into view. */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains('motion')) return;
  window.__motionReady = true;

  var targets = document.querySelectorAll(
    '.page__title, .page__content > *:not(.cv-section), ' +
    '.archive > *:not(.cv-section), .cv-section > *'
  );
  var STAGGER = 0.07, MAX_DELAY = 0.5;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var vh = window.innerHeight, i = 0;
  targets.forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) {
      el.style.setProperty('--motion-delay', Math.min(i++ * STAGGER, MAX_DELAY) + 's');
    }
  });

  // Revealing an element also reveals everything before it, so nothing stays
  // hidden after a fast scroll, an anchor jump, or a reload mid-page.
  var list = Array.prototype.slice.call(targets), done = 0;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var k = list.indexOf(e.target);
      for (; done <= k; done++) {
        list[done].classList.add('is-visible');
        io.unobserve(list[done]);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  targets.forEach(function (el) { io.observe(el); });
})();
