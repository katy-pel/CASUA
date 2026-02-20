// js/main.js

// ─── 1. NAVIGATION SCROLL SHADOW ────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 20);
}, { passive: true });

// ─── 2. HAMBURGER MENU ──────────────────────────────────────────
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.classList.toggle('is-open');
  document.body.style.overflow = isOpen ? '' : 'hidden';
});

// Zavření přes close button
const closeBtn = document.querySelector('.mobile-menu__close');
closeBtn?.addEventListener('click', closeMobileMenu);

// Zavření kliknutím na odkaz
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  hamburger?.setAttribute('aria-expanded', 'false');
  mobileMenu?.classList.remove('is-open');
  document.body.style.overflow = '';
}

// ─── 3. SMOOTH SCROLL ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── 4. SCROLL REVEAL ───────────────────────────────────────────
const revealElements = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
revealElements.forEach(el => observer.observe(el));
