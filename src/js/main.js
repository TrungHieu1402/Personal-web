import '../css/main.css';
import { initI18n } from './i18n.js';
import { initStickyHeader, initMobileMenu, initScrollSpy } from './navigation.js';
import { initReveal } from './animations.js';
import { initBackToTop } from './back-to-top.js';

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = year;
  });
}

window.__appReady = true;
initI18n();
initStickyHeader();
initMobileMenu();
initScrollSpy();
initReveal();
initYear();
initBackToTop();
