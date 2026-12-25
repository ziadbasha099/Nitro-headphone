// Shopping cart state. Storage and catalogue are injected so it is testable.
import { CART_STORAGE_KEY } from './config.js';
import { createLogger } from './logger.js';
import { clampQuantity } from './pricing.js';
import { PRODUCTS } from './products.js';

const log = createLogger('cart');

export class Cart {
  /**
   * @param {Pick<Storage, 'getItem' | 'setItem'> | null} storage
   * @param {typeof PRODUCTS} [catalogue]
   * @example const cart = new Cart(window.localStorage); cart.add('red', 2);
   */
  constructor(storage, catalogue = PRODUCTS) {
    this.storage = storage;
    this.catalogue = catalogue;
    /** @type {Map<string, number>} */
    this.quantities = this.#load();
  }

  /** @param {string} key @param {number} quantity @returns {number} Units actually added. */
  add(key, quantity) {
    const before = this.quantities.get(key) ?? 0;
    this.setQuantity(key, before + quantity);
    return (this.quantities.get(key) ?? 0) - before;
  }

  /** @param {string} key @param {number} quantity */
  setQuantity(key, quantity) {
    if (!Object.hasOwn(this.catalogue, key)) throw new RangeError(`Unknown product: ${key}`);
    const safe = clampQuantity(quantity, this.catalogue[key].stock);
    if (safe > 0) this.quantities.set(key, safe);
    this.#save();
  }

  /** @param {string} key */
  remove(key) {
    this.quantities.delete(key);
    this.#save();
  }

  clear() {
    this.quantities.clear();
    this.#save();
  }

  /** @returns {Array<{key: string, quantity: number, name: string, color: string, lineTotal: number}>} */
  lines() {
    return [...this.quantities].map(([key, quantity]) => {
      const { name, colorName, priceValue } = this.catalogue[key];
      return { key, quantity, name, color: colorName, lineTotal: priceValue * quantity };
    });
  }

  /** @returns {number} */
  count() {
    return this.lines().reduce((sum, line) => sum + line.quantity, 0);
  }

  /** @returns {number} */
  total() {
    return this.lines().reduce((sum, line) => sum + line.lineTotal, 0);
  }

  // Stored data is untrusted: keep only known products with valid quantities.
  #load() {
    try {
      const saved = JSON.parse(this.storage?.getItem(CART_STORAGE_KEY) ?? '{}');
      const entries = Object.entries(saved ?? {})
        .filter(([key, value]) => Object.hasOwn(this.catalogue, key) && Number.isInteger(value) && value > 0)
        .map(([key, value]) => [key, clampQuantity(value, this.catalogue[key].stock)]);
      return new Map(entries);
    } catch (error) {
      log.error('Could not read the saved cart; starting empty.', error);
      return new Map();
    }
  }

  #save() {
    try {
      this.storage?.setItem(CART_STORAGE_KEY, JSON.stringify(Object.fromEntries(this.quantities)));
    } catch (error) {
      log.error('Could not save the cart; it will last for this page only.', error);
    }
  }
}

/** @returns {Storage | null} localStorage, or null when the browser blocks it. */
export function safeStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    log.error('Browser storage is unavailable.', error);
    return null;
  }
}
