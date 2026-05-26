/* =============================================
   FRANCO DENTAL — script.js
   Lógica del sitio principal (index.html)
   ============================================= */

/* ---- HEADER: scroll effect ---- */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ---- HERO SLIDER ---- */
const slides = document.querySelectorAll('.slide');
let current = 0;

function nextSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

if (slides.length > 1) {
  setInterval(nextSlide, 4500);
}

/* ---- SMOOTH SCROLL para links del nav ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- ANIMACIÓN: aparición al hacer scroll ---- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.service-card, .team-card, .why-item, .stat, .contact-detail'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.visible, .service-card, .team-card, .why-item, .stat, .contact-detail')
    .forEach(el => {
      el.classList.add('visible');
    });
});

/* Aplicar clase visible */
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

/* ---- FORMULARIO: feedback básico ---- */
const formBtn = document.querySelector('.form-submit');
if (formBtn) {
  formBtn.addEventListener('click', () => {
    const nombre = document.querySelector('input[type="text"]')?.value.trim();
    const email  = document.querySelector('input[type="email"]')?.value.trim();
    if (!nombre || !email) {
      alert('Por favor completa nombre y correo electrónico.');
      return;
    }
    formBtn.textContent = '¡Mensaje enviado!';
    formBtn.style.background = '#2dbb80';
    setTimeout(() => {
      formBtn.textContent = 'Enviar mensaje';
      formBtn.style.background = '';
    }, 3000);
  });
}