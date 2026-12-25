// Home page: colour switching, testimonial tilt and the studio video.
import { Cart, safeStorage } from './cart.js';
import { DEFAULT_PRODUCT_KEY, PRODUCTS, isProductKey } from './products.js';
import { applyTheme, initSharedUi, markSelected, renderCartCount } from './ui.js';

const TILT_DEGREES = 10;
const LIFT_PIXELS = 4;
const PERCENT = 100;

/** @param {[string, string, string]} parts Text before, emphasised, and after. */
function renderHeroTitle([before, emphasis, after]) {
  const highlighted = document.createElement('em');
  highlighted.textContent = emphasis;
  document.querySelector('.hero-title').replaceChildren(before, highlighted, after);
}

/** @param {string} key */
function selectProduct(key) {
  if (!isProductKey(key)) return;
  applyTheme(PRODUCTS[key]);
  renderHeroTitle(PRODUCTS[key].heroTitle);
  markSelected(key);
  document.querySelectorAll('[data-shop-link]').forEach((link) => {
    link.href = `shop.html?product=${key}`;
  });
}

/** @param {HTMLElement} card @param {MouseEvent} event */
function tiltCard(card, event) {
  const box = card.getBoundingClientRect();
  const ratioX = (event.clientX - box.left) / box.width;
  const ratioY = (event.clientY - box.top) / box.height;
  const rotateY = (ratioX * 2 - 1) * TILT_DEGREES;
  const rotateX = (1 - ratioY * 2) * TILT_DEGREES;
  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-${LIFT_PIXELS}px)`;
  card.style.setProperty('--mx', `${ratioX * PERCENT}%`);
  card.style.setProperty('--my', `${ratioY * PERCENT}%`);
}

function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const video = document.querySelector('.reel-video');
    video?.removeAttribute('autoplay');
    video?.pause();
    return;
  }
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('.t-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => tiltCard(card, event));
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

document.querySelectorAll('.swatch').forEach((button) => {
  button.addEventListener('click', () => selectProduct(button.dataset.product));
});
initSharedUi();
initMotion();
selectProduct(DEFAULT_PRODUCT_KEY);
renderCartCount(new Cart(safeStorage()).count());
