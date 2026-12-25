// Single source of truth for the product catalogue.
export const DEFAULT_PRODUCT_KEY = 'black';

export const PRODUCTS = Object.freeze({
  black: {
    accent:'#E8E8ED', accentSoft:'rgba(232,232,237,.14)', accentGlow:'rgba(232,232,237,.35)', onAccent:'#0A0A0C',
    name:'Nitro Core', tagline:'الأداء الصامت، القوة الكاملة',
    desc:'توازن صوتي دقيق مصمم لساعات العمل الطويلة والاستخدام اليومي، مع محركات 40 ملم توفر وضوحًا في كل التفاصيل من أعمق الترددات إلى أدقها.',
    heroTitle: ['اشعر ', 'بكل نبضة', ' من صوتك'],
    heroSub:'سماعات نيترو مصممة لمن يرفض التسويات: صوت نقي، عزل ضوضاء فعّال، وبطارية تدوم لساعات من الأداء الحقيقي.',
    battery:'40H', anc:'-35dB', weight:'280g', bt:'5.3', charge:'10min→3H', price:'$249', priceValue: 249, oldPriceValue: 299, stock: 34,
    colorName:'أسود كربوني'
  },
  green: {
    accent:'#8FBF67', accentSoft:'rgba(143,191,103,.16)', accentGlow:'rgba(143,191,103,.4)', onAccent:'#0A0A0C',
    name:'Nitro Aero', tagline:'خفة الحركة، عمق الصوت',
    desc:'مصممة لمن يعيش في حركة دائمة؛ خامات قابلة للتنفس ووزن خفيف مع صوت متوازن يرافقك من الصباح حتى آخر مشوار.',
    heroTitle: ['تحرّك ', 'بخفة تامة', ' بلا حدود'],
    heroSub:'سماعات نيترو Aero مصممة للمساحات المفتوحة والحركة الدائمة: خفيفة، مريحة، وبصوت يواكب إيقاع يومك.',
    battery:'45H', anc:'-32dB', weight:'260g', bt:'5.4', charge:'10min→4H', price:'$279', priceValue: 279, oldPriceValue: 329, stock: 19,
    colorName:'أخضر الغابة'
  },
  red: {
    accent:'#E63946', accentSoft:'rgba(230,57,70,.16)', accentGlow:'rgba(230,57,70,.4)', onAccent:'#FFFFFF',
    name:'Nitro Pulse', tagline:'طاقة خام، صوت بلا حدود',
    desc:'باص عميق واستجابة فورية صُمما خصيصًا للاعبين ومحبي الأداء العالي، بهيكل مقاوم يواكب أعلى سرعاتك دون أي تنازل.',
    heroTitle: ['أطلق ', 'طاقتك الخام', ' الآن'],
    heroSub:'Nitro Pulse صُممت للحظات التي لا تحتمل التأخير: باس عميق، استجابة فورية، وطاقة لا تنطفئ.',
    battery:'38H', anc:'-38dB', weight:'290g', bt:'5.3', charge:'5min→3H', price:'$329', priceValue: 329, oldPriceValue: 379, stock: 6,
    colorName:'أحمر نيترو'
  }
});

/**
 * @param {unknown} key
 * @returns {boolean} True only for a real catalogue key (not inherited ones).
 */
export function isProductKey(key) {
  return typeof key === 'string' && Object.hasOwn(PRODUCTS, key);
}
