const PRODUCTS = {
    black: {
      accent:'#E8E8ED', accentSoft:'rgba(232,232,237,.14)', accentGlow:'rgba(232,232,237,.35)', onAccent:'#0A0A0C',
      name:'Nitro Core', tagline:'الأداء الصامت، القوة الكاملة',
      desc:'توازن صوتي دقيق مصمم لساعات العمل الطويلة والاستخدام اليومي، مع محركات 40 ملم توفر وضوحًا في كل التفاصيل من أعمق الترددات إلى أدقها.',
      heroTitle:'اشعر <em>بكل نبضة</em> من صوتك',
      heroSub:'سماعات نيترو مصممة لمن يرفض التسويات: صوت نقي، عزل ضوضاء فعّال، وبطارية تدوم لساعات من الأداء الحقيقي.',
      battery:'40H', anc:'-35dB', weight:'280g', bt:'5.3', charge:'10min→3H', price:'$249',
      colorName:'أسود كربوني'
    },
    green: {
      accent:'#8FBF67', accentSoft:'rgba(143,191,103,.16)', accentGlow:'rgba(143,191,103,.4)', onAccent:'#0A0A0C',
      name:'Nitro Aero', tagline:'خفة الحركة، عمق الصوت',
      desc:'مصممة لمن يعيش في حركة دائمة؛ خامات قابلة للتنفس ووزن خفيف مع صوت متوازن يرافقك من الصباح حتى آخر مشوار.',
      heroTitle:'تحرّك <em>بخفة تامة</em> بلا حدود',
      heroSub:'سماعات نيترو Aero مصممة للمساحات المفتوحة والحركة الدائمة: خفيفة، مريحة، وبصوت يواكب إيقاع يومك.',
      battery:'45H', anc:'-32dB', weight:'260g', bt:'5.4', charge:'10min→4H', price:'$279',
      colorName:'أخضر الغابة'
    },
    red: {
      accent:'#E63946', accentSoft:'rgba(230,57,70,.16)', accentGlow:'rgba(230,57,70,.4)', onAccent:'#FFFFFF',
      name:'Nitro Pulse', tagline:'طاقة خام، صوت بلا حدود',
      desc:'باص عميق واستجابة فورية صُمما خصيصًا للاعبين ومحبي الأداء العالي، بهيكل مقاوم يواكب أعلى سرعاتك دون أي تنازل.',
      heroTitle:'أطلق <em>طاقتك الخام</em> الآن',
      heroSub:'Nitro Pulse صُممت للحظات التي لا تحتمل التأخير: باس عميق، استجابة فورية، وطاقة لا تنطفئ.',
      battery:'38H', anc:'-38dB', weight:'290g', bt:'5.3', charge:'5min→3H', price:'$329',
      colorName:'أحمر نيترو'
    }
  };

  const root = document.documentElement;

  function applyProduct(key, animateSwatch=true){
    const p = PRODUCTS[key];
    if(!p) return;

    root.style.setProperty('--accent', p.accent);
    root.style.setProperty('--accent-soft', p.accentSoft);
    root.style.setProperty('--accent-glow', p.accentGlow);
    root.style.setProperty('--on-accent', p.onAccent);

    document.querySelectorAll('[data-field]').forEach(el=>{
      const field = el.dataset.field;
      if(p[field] !== undefined){
        el.textContent = p[field];
      }
    });

    document.querySelectorAll('[data-field-html]').forEach(el=>{
      const field = el.dataset.fieldHtml;
      if(p[field] !== undefined){
        el.innerHTML = p[field];
      }
    });

    document.querySelectorAll('[data-img]').forEach(img=>{
      img.classList.toggle('hidden', img.dataset.img !== key);
    });
    document.querySelectorAll('[data-img2]').forEach(img=>{
      img.classList.toggle('hidden', img.dataset.img2 !== key);
    });

    document.querySelectorAll('.swatch').forEach(s=>{
      s.classList.toggle('active', s.dataset.product === key);
    });

    document.body.dataset.product = key;
  }

  document.querySelectorAll('.swatch').forEach(btn=>{
    btn.addEventListener('click', ()=> applyProduct(btn.dataset.product));
  });

  applyProduct('black');

  // 3D tilt for testimonial cards
  const tCards = document.querySelectorAll('.t-card');
  const supportsHover = window.matchMedia('(hover: hover)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(supportsHover && !reduceMotion){
    tCards.forEach(card=>{
      card.addEventListener('mousemove', (e)=>{
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateY = ((x - cx) / cx) * 10;
        const rotateX = -((y - cy) / cy) * 10;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.setProperty('--mx', `${(x/rect.width)*100}%`);
        card.style.setProperty('--my', `${(y/rect.height)*100}%`);
      });
      card.addEventListener('mouseleave', ()=>{
        card.style.transform = '';
      });
    });
  }

  // scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
