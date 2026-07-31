(() => {
  'use strict';

  /* ---------- header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 40);
      backToTop.classList.toggle('visible', y > 500);

      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      scrollProgress.style.width = total > 0 ? `${(y / total) * 100}%` : '0%';

      ticking = false;
    });
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- mobile nav ---------- */
  const burger = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobileNav() {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));

  /* ---------- scroll-spy active nav link ---------- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = [...navLinks].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = `#${entry.target.id}`;
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(s => spyObserver.observe(s));

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- hero embers ---------- */
  const embersHost = document.getElementById('heroEmbers');
  const emberCount = window.innerWidth < 640 ? 14 : 26;
  for (let i = 0; i < emberCount; i++) {
    const e = document.createElement('span');
    e.className = 'ember';
    const left = Math.random() * 100;
    const duration = 5 + Math.random() * 6;
    const delay = Math.random() * 8;
    const drift = (Math.random() - 0.5) * 80;
    e.style.left = `${left}%`;
    e.style.animationDuration = `${duration}s`;
    e.style.animationDelay = `${delay}s`;
    e.style.setProperty('--drift', `${drift}px`);
    embersHost.appendChild(e);
  }

  /* ---------- stats count-up ---------- */
  const statEls = document.querySelectorAll('.stat');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const numEl = el.querySelector('.stat-num');
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        numEl.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statObserver.observe(el));

  /* ---------- historia "leer más" ---------- */
  const historiaToggle = document.getElementById('historiaToggle');
  const historiaMore = document.getElementById('historiaMore');
  historiaToggle.addEventListener('click', () => {
    const open = historiaMore.classList.toggle('open');
    historiaToggle.setAttribute('aria-expanded', String(open));
    historiaToggle.innerHTML = open ? 'Leer menos <span aria-hidden="true">↑</span>' : 'Leer más <span aria-hidden="true">→</span>';
  });

  /* ---------- menu modal ---------- */
  const openMenuModal = document.getElementById('openMenuModal');
  const closeMenuModalBtn = document.getElementById('closeMenuModal');
  const menuModalBackdrop = document.getElementById('menuModalBackdrop');
  function openModal() {
    menuModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    menuModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
  openMenuModal.addEventListener('click', openModal);
  closeMenuModalBtn.addEventListener('click', closeModal);
  menuModalBackdrop.addEventListener('click', (e) => { if (e.target === menuModalBackdrop) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- testimonial carousel ---------- */
  const track = document.getElementById('testimonialTrack');
  const slides = track.children.length;
  const dotsHost = document.getElementById('tDots');
  let current = 0;
  let autoTimer;

  for (let i = 0; i < slides; i++) {
    const dot = document.createElement('button');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsHost.appendChild(dot);
  }
  const dots = dotsHost.querySelectorAll('.t-dot');

  function goTo(i) {
    current = (i + slides) % slides;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
    restartAuto();
  }
  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  document.getElementById('tPrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('tNext').addEventListener('click', () => goTo(current + 1));
  restartAuto();

  /* ---------- reservation stepper ---------- */
  const personasInput = document.getElementById('rPersonas');
  document.getElementById('stepperMinus').addEventListener('click', () => {
    personasInput.value = Math.max(1, parseInt(personasInput.value, 10) - 1);
  });
  document.getElementById('stepperPlus').addEventListener('click', () => {
    personasInput.value = Math.min(12, parseInt(personasInput.value, 10) + 1);
  });

  /* ---------- date min/max ---------- */
  const fechaInput = document.getElementById('rFecha');
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 60);
  const fmt = (d) => d.toISOString().split('T')[0];
  fechaInput.min = fmt(today);
  fechaInput.max = fmt(maxDate);

  /* ---------- reservation form ---------- */
  const RESTAURANT_PHONE = '34910456789';
  const RESTAURANT_EMAIL = 'reservas@ilforno.es';

  const form = document.getElementById('reservaForm');
  const formActions = document.getElementById('formActions');
  const successPanel = document.getElementById('reservaSuccess');
  const whatsappConfirm = document.getElementById('whatsappConfirm');
  const emailConfirm = document.getElementById('emailConfirm');

  function setFieldError(field, message) {
    const wrap = field.closest('.field');
    if (!wrap) return;
    const errorEl = wrap.querySelector('.field-error');
    if (message) {
      wrap.classList.add('invalid');
      if (errorEl) errorEl.textContent = message;
    } else {
      wrap.classList.remove('invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateField(field) {
    const value = field.value.trim();
    if (field.hasAttribute('required') && !value) {
      setFieldError(field, 'Este campo es obligatorio');
      return false;
    }
    if (field.id === 'rTelefono' && value) {
      const phoneOk = /^[\d\s()+-]{7,}$/.test(value);
      if (!phoneOk) { setFieldError(field, 'Introduce un teléfono válido'); return false; }
    }
    if (field.id === 'rEmail' && value) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!emailOk) { setFieldError(field, 'Introduce un email válido'); return false; }
    }
    setFieldError(field, '');
    return true;
  }

  ['rNombre', 'rTelefono', 'rEmail', 'rFecha', 'rHora'].forEach(id => {
    const field = document.getElementById(id);
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => { if (field.closest('.field').classList.contains('invalid')) validateField(field); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (form.empresa.value) return; // honeypot

    const requiredFields = ['rNombre', 'rTelefono', 'rFecha', 'rHora'].map(id => document.getElementById(id));
    const emailField = document.getElementById('rEmail');
    let valid = true;
    requiredFields.forEach(f => { if (!validateField(f)) valid = false; });
    if (!validateField(emailField)) valid = false;

    if (!valid) {
      const firstInvalid = form.querySelector('.field.invalid');
      if (firstInvalid) {
        firstInvalid.classList.remove('shake');
        void firstInvalid.offsetWidth;
        firstInvalid.classList.add('shake');
        firstInvalid.querySelector('input,select')?.focus();
      }
      return;
    }

    const data = {
      nombre: form.nombre.value.trim(),
      telefono: form.telefono.value.trim(),
      email: form.email.value.trim(),
      fecha: form.fecha.value,
      hora: form.hora.value,
      personas: form.personas.value,
      notas: form.notas.value.trim(),
    };

    const [y, m, d] = data.fecha.split('-');
    const fechaBonita = `${d}/${m}/${y}`;

    const resumen =
`Hola, quiero reservar mesa en Il Forno:
- Nombre: ${data.nombre}
- Teléfono: ${data.telefono}
- Fecha: ${fechaBonita}
- Hora: ${data.hora}
- Comensales: ${data.personas}${data.notas ? `\n- Notas: ${data.notas}` : ''}`;

    whatsappConfirm.href = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(resumen)}`;
    emailConfirm.href = `mailto:${RESTAURANT_EMAIL}?subject=${encodeURIComponent('Reserva de mesa - Il Forno')}&body=${encodeURIComponent(resumen)}`;

    try {
      const stored = JSON.parse(localStorage.getItem('ilforno_reservas') || '[]');
      stored.push({ ...data, creada: new Date().toISOString() });
      localStorage.setItem('ilforno_reservas', JSON.stringify(stored));
    } catch (err) { /* localStorage no disponible: no bloquea la reserva */ }

    formActions.hidden = true;
    successPanel.hidden = false;
    successPanel.style.animation = 'none';
    void successPanel.offsetWidth;
    successPanel.style.animation = '';
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
