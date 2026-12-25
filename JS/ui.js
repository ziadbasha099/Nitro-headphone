// Shared DOM behaviour used by more than one page.
import { AUTHOR, TOAST_DURATION_MS } from './config.js';
import { isValidEmail } from './validation.js';

const REVEAL_THRESHOLD = 0.15;
const THEME_VARIABLES = Object.freeze({
  '--accent': 'accent', '--accent-soft': 'accentSoft', '--accent-glow': 'accentGlow', '--on-accent': 'onAccent',
});
let toastTimer;

/** @param {Record<string, string>} product Applies the product colours and text fields. */
export function applyTheme(product) {
  for (const [variable, field] of Object.entries(THEME_VARIABLES)) {
    document.documentElement.style.setProperty(variable, product[field]);
  }
  document.querySelectorAll('[data-field]').forEach((element) => {
    const value = product[element.dataset.field];
    if (value !== undefined) element.textContent = value;
  });
}

/** @param {string} key Shows the images and marks the pickers of one product. */
export function markSelected(key) {
  document.querySelectorAll('[data-img]').forEach((image) => {
    image.classList.toggle('hidden', image.dataset.img !== key);
  });
  document.querySelectorAll('.swatch, .thumb').forEach((button) => {
    const isActive = button.dataset.product === key;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  document.body.dataset.product = key;
}

/** @param {string} message */
export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), TOAST_DURATION_MS);
}

/** @param {number} count Writes the cart size into every badge. */
export function renderCartCount(count) {
  document.querySelectorAll('[data-cart-count]').forEach((element) => {
    element.textContent = String(count);
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  const setOpen = (isOpen) => {
    links.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  links.addEventListener('click', (event) => event.target.closest('a') && setOpen(false));
  document.addEventListener('keydown', (event) => event.key === 'Escape' && setOpen(false));
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: REVEAL_THRESHOLD });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = isValidEmail(form.elements.email.value);
    showToast(isValid ? 'نموذج تجريبي: البريد صحيح ولم يُحفظ.' : 'البريد الإلكتروني غير صحيح.');
    if (isValid) form.reset();
  });
}

function renderAuthor() {
  document.querySelectorAll('[data-author]').forEach((link) => {
    link.textContent = AUTHOR.name;
    link.href = AUTHOR.github;
  });
}

/** Wires everything common to all pages. */
export function initSharedUi() {
  initMobileMenu();
  initReveal();
  initNewsletter();
  renderAuthor();
}
