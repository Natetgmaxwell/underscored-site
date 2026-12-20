(function(){
  'use strict';
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var dots = [].slice.call(document.querySelectorAll('.deck-nav a'));
  if (!slides.length || !dots.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setActive(id){
    dots.forEach(function(a){
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { threshold: 0.5 });
    slides.forEach(function(s){ io.observe(s); });
  } else {
    setActive(slides[0].id);
  }

  // Arrow keys move between slides, like a deck.
  function currentIndex(){
    var mid = window.scrollY + window.innerHeight / 2;
    var best = 0, bestD = Infinity;
    slides.forEach(function(s, i){
      var r = s.getBoundingClientRect();
      var c = window.scrollY + r.top + r.height / 2;
      var d = Math.abs(c - mid);
      if (d < bestD){ bestD = d; best = i; }
    });
    return best;
  }
  document.addEventListener('keydown', function(e){
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key !== 'ArrowDown' && e.key !== 'PageDown' && e.key !== 'ArrowUp' && e.key !== 'PageUp') return;
    var i = currentIndex();
    var next = (e.key === 'ArrowDown' || e.key === 'PageDown') ? i + 1 : i - 1;
    if (next < 0 || next >= slides.length) return;
    e.preventDefault();
    slides[next].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
})();
