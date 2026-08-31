const PRODUCTS = {
  black: {
    accent:'#E8E8ED', accentSoft:'rgba(232,232,237,.14)', accentGlow:'rgba(232,232,237,.35)', onAccent:'#0A0A0C',
    name:'Nitro Core', tagline:'الأداء الصامت، القوة الكاملة',
    desc:'توازن صوتي دقيق مصمم لساعات العمل الطويلة والاستخدام اليومي، مع محركات 40 ملم توفر وضوحًا في كل التفاصيل من أعمق الترددات إلى أدقها.',
    battery:'40H', anc:'-35dB', weight:'280g', bt:'5.3', charge:'10min→3H',
    price:'$249', priceValue:249, oldPriceValue:299,
    colorName:'أسود كربوني',
    stock: 34
  },
  green: {
    accent:'#8FBF67', accentSoft:'rgba(143,191,103,.16)', accentGlow:'rgba(143,191,103,.4)', onAccent:'#0A0A0C',
    name:'Nitro Aero', tagline:'خفة الحركة، عمق الصوت',
    desc:'مصممة لمن يعيش في حركة دائمة؛ خامات قابلة للتنفس ووزن خفيف مع صوت متوازن يرافقك من الصباح حتى آخر مشوار.',
    battery:'45H', anc:'-32dB', weight:'260g', bt:'5.4', charge:'10min→4H',
    price:'$279', priceValue:279, oldPriceValue:329,
    colorName:'أخضر الغابة',
    stock: 19
  },
  red: {
    accent:'#E63946', accentSoft:'rgba(230,57,70,.16)', accentGlow:'rgba(230,57,70,.4)', onAccent:'#FFFFFF',
    name:'Nitro Pulse', tagline:'طاقة خام، صوت بلا حدود',
    desc:'باص عميق واستجابة فورية صُمما خصيصًا للاعبين ومحبي الأداء العالي، بهيكل مقاوم يواكب أعلى سرعاتك دون أي تنازل.',
    battery:'38H', anc:'-38dB', weight:'290g', bt:'5.3', charge:'5min→3H',
    price:'$329', priceValue:329, oldPriceValue:379,
    colorName:'أحمر نيترو',
    stock: 6
  }
};

const root = document.documentElement;
let currentKey = 'black';
let qty = 1;
let cartCount = 0;

function paramProduct(){
  const params = new URLSearchParams(window.location.search);
  const p = params.get('product');
  return PRODUCTS[p] ? p : 'black';
}

function formatMoney(n){
  return '$' + n.toFixed(2);
}

function applyProduct(key){
  const p = PRODUCTS[key];
  if(!p) return;
  currentKey = key;

  root.style.setProperty('--accent', p.accent);
  root.style.setProperty('--accent-soft', p.accentSoft);
  root.style.setProperty('--accent-glow', p.accentGlow);
  root.style.setProperty('--on-accent', p.onAccent);

  document.querySelectorAll('[data-field]').forEach(el=>{
    const field = el.dataset.field;
    if(p[field] !== undefined) el.textContent = p[field];
  });

  document.querySelector('.price-old').textContent = formatMoney(p.oldPriceValue);
  const off = Math.round((1 - p.priceValue / p.oldPriceValue) * 100);
  document.querySelector('.price-off').textContent = `-${off}%`;

  document.querySelectorAll('[data-img]').forEach(img=>{
    img.classList.toggle('hidden', img.dataset.img !== key);
  });

  document.querySelectorAll('.swatch').forEach(s=>{
    s.classList.toggle('active', s.dataset.product === key);
  });
  document.querySelectorAll('.thumb').forEach(t=>{
    t.classList.toggle('active', t.dataset.product === key);
  });

  const stockBadge = document.getElementById('stockBadge');
  if(p.stock <= 10){
    stockBadge.textContent = `متبقي ${p.stock} قطع فقط`;
    stockBadge.classList.add('low');
  } else {
    stockBadge.textContent = 'متوفر';
    stockBadge.classList.remove('low');
  }

  document.body.dataset.product = key;
  updateTotal();
}

function updateTotal(){
  const p = PRODUCTS[currentKey];
  document.getElementById('totalValue').textContent = formatMoney(p.priceValue * qty);
}

function setQty(n){
  const p = PRODUCTS[currentKey];
  qty = Math.min(Math.max(n, 1), p.stock);
  document.getElementById('qtyValue').textContent = qty;
  updateTotal();
}

function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=> toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.swatch, .thumb').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    applyProduct(btn.dataset.product);
    setQty(1);
  });
});

document.getElementById('qtyMinus').addEventListener('click', ()=> setQty(qty - 1));
document.getElementById('qtyPlus').addEventListener('click', ()=> setQty(qty + 1));

document.getElementById('addCartBtn').addEventListener('click', ()=>{
  cartCount += qty;
  document.getElementById('cartCount').textContent = cartCount;
  showToast(`تمت إضافة ${qty} × ${PRODUCTS[currentKey].name} إلى السلة`);
});

document.getElementById('buyNowBtn').addEventListener('click', ()=>{
  const p = PRODUCTS[currentKey];
  showToast(`جارٍ تحويلك لإتمام شراء ${qty} × ${p.name} بقيمة ${formatMoney(p.priceValue * qty)}`);
});

applyProduct(paramProduct());
