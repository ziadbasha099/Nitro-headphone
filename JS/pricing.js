// Pure money and quantity helpers (no DOM), covered by tests/.
import { MIN_QUANTITY } from './config.js';

const PERCENT = 100;
const MONEY_DECIMALS = 2;

/** @param {number} amount @returns {string} e.g. "$249.00" */
export function formatMoney(amount) {
  if (!Number.isFinite(amount)) throw new TypeError(`Invalid amount: ${amount}`);
  return `$${amount.toFixed(MONEY_DECIMALS)}`;
}

/** @param {number} price @param {number} oldPrice @returns {number} Whole discount percent. */
export function discountPercent(price, oldPrice) {
  if (!(oldPrice > 0) || price >= oldPrice) return 0;
  return Math.round((1 - price / oldPrice) * PERCENT);
}

/**
 * @param {unknown} quantity Any input, including strings from storage.
 * @param {number} stock Upper bound.
 * @returns {number} Integer between 0 (no stock) and stock.
 */
export function clampQuantity(quantity, stock) {
  const whole = Math.trunc(Number(quantity));
  const safe = Number.isFinite(whole) ? whole : MIN_QUANTITY;
  return Math.min(Math.max(safe, MIN_QUANTITY), Math.max(stock, 0));
}
