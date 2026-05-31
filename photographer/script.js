// Navbar scroll
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Gallery filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

// Lightbox
const photos = [
  { title: 'Golden Hour Portrait', cat: 'Portrait', bg: 'linear-gradient(160deg,#667eea 0%,#764ba2 100%)' },
  { title: 'Dusk Over Manhattan', cat: 'Landscape', bg: 'linear-gradient(160deg,#f093fb 0%,#f5576c 100%)' },
  { title: 'Vogue Editorial', cat: 'Editorial', bg: 'linear-gradient(160deg,#4facfe 0%,#00f2fe 100%)' },
  { title: 'Brooklyn Streets', cat: 'Street', bg: 'linear-gradient(160deg,#43e97b 0%,#38f9d7 100%)' },
  { title: 'Silhouette Study', cat: 'Portrait', bg: 'linear-gradient(160deg,#fa709a 0%,#fee140 100%)' },
  { title: 'Alpine Sunrise', cat: 'Landscape', bg: 'linear-gradient(160deg,#a18cd1 0%,#fbc2eb 100%)' },
  { title: 'Brand Campaign', cat: 'Editorial', bg: 'linear-gradient(160deg,#ffecd2 0%,#fcb69f 100%)' },
  { title: 'Rain & Reflections', cat: 'Street', bg: 'linear-gradient(160deg,#2af598 0%,#009efd 100%)' },
  { title: 'Studio Portrait', cat: 'Portrait', bg: 'linear-gradient(160deg,#f9d423 0%,#ff4e50 100%)' },
];
let current = 0;

function openLightbox(idx) {
  current = idx;
  updateLightbox();
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const p = photos[current];
  document.getElementById('lbImg').style.background = p.bg;
  document.getElementById('lbTitle').textContent = p.title;
  document.getElementById('lbCat').textContent = p.cat;
}

function prevPhoto() { current = (current - 1 + photos.length) % photos.length; updateLightbox(); }
function nextPhoto() { current = (current + 1) % photos.length; updateLightbox(); }

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') prevPhoto();
  if (e.key === 'ArrowRight') nextPhoto();
});

// Mobile menu
document.getElementById('menuToggle')?.addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});

// Contact form
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('successMsg');
  msg.style.display = 'block';
  e.target.reset();
  setTimeout(() => msg.style.display = 'none', 5000);
}

// Scroll animations
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.service-card, .testimonial-card, .award-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  obs.observe(el);
});
