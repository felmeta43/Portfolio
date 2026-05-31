// Nav scroll
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.borderBottomColor =
    window.scrollY > 50 ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.08)';
});

// Mobile menu
document.getElementById('menuBtn')?.addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Parallax orbs
window.addEventListener('mousemove', e => {
  const orbs = document.querySelectorAll('.orb');
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 0.4;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// Scroll animations
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0) scale(1)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.work-item, .service-item, .process-step, .testi-card, .aig-cell').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px) scale(0.98)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  obs.observe(el);
});

// Form
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('successMsg');
  msg.style.display = 'block';
  e.target.reset();
  setTimeout(() => msg.style.display = 'none', 5000);
}
