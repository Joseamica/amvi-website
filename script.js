/* ===== AMVI Holdings — interactions ===== */
(function () {
  'use strict';

  // Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Sticky nav state
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('is-stuck');
    else nav.classList.remove('is-stuck');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  function closeMenu() {
    links.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  // Language toggle (persisted)
  var langBtn = document.getElementById('langToggle');
  var STORAGE = 'amvi-lang';
  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
      var val = el.getAttribute('data-' + lang);
      if (val !== null) el.textContent = val;
    });
    langBtn.classList.toggle('is-es', lang === 'es');
    try { localStorage.setItem(STORAGE, lang); } catch (e) {}
  }
  var saved = 'en';
  try { saved = localStorage.getItem(STORAGE) || 'en'; } catch (e) {}
  if (saved === 'es') applyLang('es');
  else langBtn.classList.remove('is-es');
  langBtn.addEventListener('click', function () {
    var next = document.documentElement.lang === 'es' ? 'en' : 'es';
    applyLang(next);
  });

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = (en.target.dataset.delay || '0') + 'ms';
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    // stagger items within shared parents
    var groups = {};
    reveals.forEach(function (el) {
      var p = el.parentElement;
      groups[p] = (groups[p] || 0);
      el.dataset.delay = (groups[p] * 90);
      groups[p]++;
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
