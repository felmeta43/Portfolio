// Typing animation
const roles = ['"Full-Stack Developer"', '"React Enthusiast"', '"API Architect"', '"Open Source Contributor"', '"Cloud Engineer"'];
let ri = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = roles[ri];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ci + 1);
    ci++;
    if (ci === current.length) { deleting = true; setTimeout(type, 2000); return; }
  } else {
    typingEl.textContent = current.slice(0, ci - 1);
    ci--;
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 50 : 80);
}
type();

// Scroll-triggered skill bars
const sbObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(fill => {
        fill.style.width = fill.style.getPropertyValue('--pct') || fill.dataset.pct + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(el => sbObserver.observe(el));

// Animate elements on scroll
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('animate-in');
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.project-card, .exp-badge, .tech-badge').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  fadeObserver.observe(el);
});
const style = document.createElement('style');
style.textContent = '.animate-in { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

// Navbar scroll effect — theme-aware
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  nav.style.background = window.scrollY > 50
    ? (isLight ? 'rgba(246,248,250,0.98)' : 'rgba(13,17,23,0.98)')
    : (isLight ? 'rgba(246,248,250,0.95)' : 'rgba(13,17,23,0.9)');
});

// Hamburger
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Contact form
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => success.style.display = 'none', 5000);
}
