// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Año del footer
document.getElementById('year').textContent = new Date().getFullYear();

// Contadores animados
const counters = document.querySelectorAll('[data-count]');
const runCounter = el => {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = 1400;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString('es-AR');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// Aparición al hacer scroll
const revealEls = document.querySelectorAll('.card, .service, .industry, .steps li, .why, .card-feature, .section__head');
revealEls.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.count) runCounter(e.target);
      else e.target.classList.add('visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
  counters.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
  counters.forEach(el => el.textContent = el.dataset.count);
}

// Formulario de contacto: arma un email con los datos (sin backend)
const form = document.getElementById('contact-form');
const msg = form.querySelector('.form__msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach(f => {
    const ok = f.value.trim() && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    msg.textContent = 'Revisá los campos marcados.';
    msg.className = 'form__msg err';
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const body = `Nombre: ${d.nombre}\nEmpresa: ${d.empresa}\nEmail: ${d.email}\nTeléfono: ${d.telefono}\nInterés: ${d.interes}\n\n${d.mensaje}`;
  window.location.href = `mailto:ventas@sopladorasargentinas.com.ar?subject=${encodeURIComponent('Consulta web - ' + d.interes)}&body=${encodeURIComponent(body)}`;
  msg.textContent = '¡Gracias! Se abrirá tu correo para enviar la consulta.';
  msg.className = 'form__msg ok';
  form.reset();
});
