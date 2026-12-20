(function(){
  'use strict';
  // Keep --header-h equal to the real rendered header so sticky panels and
  // anchor scroll offsets never slide under it (fonts, wrapping, zoom).
  function syncHeader(){
    var h = document.querySelector('.site-head');
    if (!h) return;
    var px = Math.round(h.getBoundingClientRect().height);
    if (px > 0) document.documentElement.style.setProperty('--header-h', px + 'px');
  }
  syncHeader();
  window.addEventListener('resize', syncHeader);
  window.addEventListener('load', syncHeader);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeader);
})();
(function(){
  'use strict';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || calm) return;
  document.documentElement.classList.add('motion');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
})();
