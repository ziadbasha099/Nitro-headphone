// Cart review and demo checkout. Nothing is sent or stored from the form.
import { Cart, safeStorage } from './cart.js';
import { formatMoney } from './pricing.js';
import { initSharedUi, renderCartCount } from './ui.js';
import { validateCheckout } from './validation.js';

const ORDER_ID_LENGTH = 8;
const cart = new Cart(safeStorage());
const byId = (id) => document.getElementById(id);

/** @param {{key: string, quantity: number, name: string, color: string, lineTotal: number}} line */
function createRow(line) {
  const row = byId('lineTemplate').content.firstElementChild.cloneNode(true);
  row.dataset.key = line.key;
  row.querySelector('.line-name').textContent = `${line.name} · ${line.color}`;
  row.querySelector('.line-qty').textContent = String(line.quantity);
  row.querySelector('.line-total').textContent = formatMoney(line.lineTotal);
  return row;
}

function render() {
  const lines = cart.lines();
  byId('cartLines').replaceChildren(...lines.map(createRow));
  byId('cartTotal').textContent = formatMoney(cart.total());
  byId('emptyCart').hidden = lines.length > 0;
  byId('checkoutGrid').hidden = lines.length === 0;
  renderCartCount(cart.count());
}

/** @param {MouseEvent} event */
function handleLineAction(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { key } = button.closest('[data-key]').dataset;
  const { action } = button.dataset;
  if (action === 'remove') cart.remove(key);
  else cart.setQuantity(key, cart.quantities.get(key) + (action === 'plus' ? 1 : -1));
  render();
}

/** @param {HTMLFormElement} form @param {Record<string, string>} errors */
function showErrors(form, errors) {
  form.querySelectorAll('input').forEach((input) => {
    const message = errors[input.name] ?? '';
    input.setAttribute('aria-invalid', String(Boolean(message)));
    byId(`${input.name}Error`).textContent = message;
  });
  form.querySelector('[aria-invalid="true"]')?.focus();
}

function showConfirmation() {
  byId('orderId').textContent = `NT-${crypto.randomUUID().slice(0, ORDER_ID_LENGTH).toUpperCase()}`;
  byId('orderTotal').textContent = formatMoney(cart.total());
  cart.clear();
  render();
  byId('emptyCart').hidden = true;
  byId('confirmation').hidden = false;
  byId('confirmation').focus();
}

/** @param {Event} event Clears a field's error as soon as it is edited. */
function clearError(event) {
  event.target.removeAttribute('aria-invalid');
  byId(`${event.target.name}Error`).textContent = '';
}

/** @param {SubmitEvent} event */
function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errors = validateCheckout(Object.fromEntries(new FormData(form)));
  showErrors(form, errors);
  if (Object.keys(errors).length === 0 && cart.count() > 0) showConfirmation();
}

initSharedUi();
byId('cartLines').addEventListener('click', handleLineAction);
byId('checkoutForm').addEventListener('submit', handleSubmit);
byId('checkoutForm').addEventListener('input', clearError);
byId('checkoutForm').querySelector('[type="submit"]').disabled = false;
render();
