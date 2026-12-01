'use strict';
// Shared by the English and Spanish pages. Content is static HTML; this only adds
// the mobile menu, the footer year and progressive reveal motion.
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
if (menu && nav) {
  const openLabel = menu.dataset.open || 'Open navigation';
  const closeLabel = menu.dataset.close || 'Close navigation';
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', openLabel);
    nav.classList.remove('open');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? closeLabel : openLabel);
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
  });
  window.matchMedia('(min-width:1001px)').addEventListener('change', closeMenu);
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Progressive motion: without JavaScript, content remains fully visible.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold: .06});
  document.querySelectorAll('.intro>div,.section-heading,.approach-lead,.steps article,.about-copy,.teacher-card,.student-story,.faq-list,.program-card,.mentorship-card,.cohort-card')
    .forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}
