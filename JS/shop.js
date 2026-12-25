// Product page: colour, quantity and add-to-cart.
import { Cart, safeStorage } from './cart.js';
import { LOW_STOCK_THRESHOLD, MIN_QUANTITY } from './config.js';
import { clampQuantity, discountPercent, formatMoney } from './pricing.js';
import { DEFAULT_PRODUCT_KEY, PRODUCTS, isProductKey } from './products.js';
import { applyTheme, initSharedUi, markSelected, renderCartCount, showToast } from './ui.js';

const cart = new Cart(safeStorage());
const selection = { key: DEFAULT_PRODUCT_KEY, quantity: MIN_QUANTITY };
const byId = (id) => document.getElementById(id);

/** @param {number} quantity */
function setQuantity(quantity) {
  const { priceValue, stock } = PRODUCTS[selection.key];
  selection.quantity = clampQuantity(quantity, stock);
  byId('qtyValue').textContent = String(selection.quantity);
  byId('totalValue').textContent = formatMoney(priceValue * selection.quantity);
}

/** @param {number} stock */
function renderStock(stock) {
  const isLow = stock <= LOW_STOCK_THRESHOLD;
  byId('stockBadge').textContent = isLow ? `متبقي ${stock} قطع فقط` : 'متوفر';
  byId('stockBadge').classList.toggle('low', isLow);
}

/** @param {string} key */
function selectProduct(key) {
  const product = PRODUCTS[key];
  selection.key = key;
  applyTheme(product);
  markSelected(key);
  document.querySelector('.price-old').textContent = formatMoney(product.oldPriceValue);
  document.querySelector('.price-off').textContent = `-${discountPercent(product.priceValue, product.oldPriceValue)}%`;
  renderStock(product.stock);
  setQuantity(MIN_QUANTITY);
}

/** @returns {number} Units added (0 when the stock limit is reached). */
function addSelectionToCart() {
  const added = cart.add(selection.key, selection.quantity);
  renderCartCount(cart.count());
  return added;
}

function bindEvents() {
  document.querySelectorAll('.swatch, .thumb').forEach((button) => {
    button.addEventListener('click', () => selectProduct(button.dataset.product));
  });
  byId('qtyMinus').addEventListener('click', () => setQuantity(selection.quantity - 1));
  byId('qtyPlus').addEventListener('click', () => setQuantity(selection.quantity + 1));
  byId('addCartBtn').addEventListener('click', () => {
    const added = addSelectionToCart();
    const { name } = PRODUCTS[selection.key];
    showToast(added > 0 ? `تمت إضافة ${added} × ${name} إلى السلة` : 'وصلت إلى الحد المتاح من المخزون');
  });
  byId('buyNowBtn').addEventListener('click', () => {
    // Raise to the selected quantity instead of adding it twice.
    const inCart = cart.quantities.get(selection.key) ?? 0;
    cart.setQuantity(selection.key, Math.max(inCart, selection.quantity));
    window.location.assign('checkout.html');
  });
}

const requested = new URLSearchParams(window.location.search).get('product');
initSharedUi();
bindEvents();
selectProduct(isProductKey(requested) ? requested : DEFAULT_PRODUCT_KEY);
renderCartCount(cart.count());
