/**
 * template-loader.js
 * Makes all portfolio templates data-driven from PortfolioStore.
 * Include AFTER portfolio-store.js on any template page.
 */
const TemplateLoader = (() => {

  // Social media SVG icons (same as developer template)
  const SOCIAL_ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>'
  };

  const SOCIAL_ORDER = ['github','linkedin','twitter','facebook','telegram','tiktok','youtube'];
  const AVATAR_COLORS = ['#6c63ff','#3182ce','#22c55e','#f7971e','#ec4899','#06b6d4','#a855f7'];

  function get(k) { return PortfolioStore.get()[k] || PortfolioStore.DEFAULTS[k]; }

  // Generic text setter
  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el && value) el.textContent = value;
  }

  function setHTML(selector, value) {
    const el = document.querySelector(selector);
    if (el && value !== undefined) el.innerHTML = value;
  }

  function setAttr(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  }

  // Render social links into a container
  function renderSocial(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const social = get('social');
    el.innerHTML = SOCIAL_ORDER
      .filter(k => social[k])
      .map(k => `<a href="${social[k]}" class="social-link-item" data-platform="${k}" aria-label="${k}" target="_blank" rel="noopener noreferrer">${SOCIAL_ICONS[k]||''}</a>`)
      .join('');
  }

  // Render profile photo into an avatar element
  function renderProfilePhoto(selector, initialsSelector) {
    const data = PortfolioStore.get();
    const profile = data.profile || {};
    if (profile.photo) {
      const el = document.querySelector(selector);
      if (el) el.innerHTML = `<img src="${profile.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" alt="Profile" />`;
      const initEl = document.querySelector(initialsSelector);
      if (initEl) initEl.style.display = 'none';
    }
  }

  // Render services into a container
  function renderServices(containerId, template) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const services = get('services');
    if (!services.length) return;

    if (template === 'company') {
      el.innerHTML = services.map(s => `
        <div class="service-card">
          <div class="service-icon" style="color:${s.color}">${s.icon}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>`).join('');
    } else if (template === 'freelancer') {
      el.innerHTML = services.slice(0,3).map((s,i) => `
        <div class="service-card">
          <div class="sc-icon">${s.icon}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          ${s.price ? `<div class="sc-price">${s.price}</div>` : ''}
        </div>`).join('');
    } else if (template === 'agency') {
      el.innerHTML = services.slice(0,6).map(s => `
        <div class="service-item">
          <span class="si-icon">${s.icon}</span>
          <div class="si-content">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </div>`).join('');
    }
  }

  // Render team members
  function renderTeam(containerId, template) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const team = get('team');
    if (!team.length) return;

    el.innerHTML = team.map((m, i) => {
      const initials = m.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const photoHTML = m.photo
        ? `<img src="${m.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" alt="${m.name}" />`
        : `<span style="font-size:1.5rem;font-weight:700;color:white">${initials}</span>`;
      const avatarBg = m.photo ? '' : `background:${AVATAR_COLORS[i%AVATAR_COLORS.length]}`;
      return `
        <div class="team-card">
          <div class="team-photo" style="${avatarBg};width:80px;height:80px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;overflow:hidden;">${photoHTML}</div>
          <h3 class="team-name">${m.name}</h3>
          <div class="team-role">${m.role}</div>
          <p class="team-bio">${m.bio}</p>
          <div class="team-social" style="display:flex;gap:.5rem;justify-content:center;margin-top:.75rem">
            ${m.linkedin ? `<a href="${m.linkedin}" target="_blank" style="color:inherit;opacity:.6">${SOCIAL_ICONS.linkedin}</a>` : ''}
            ${m.twitter ? `<a href="${m.twitter}" target="_blank" style="color:inherit;opacity:.6">${SOCIAL_ICONS.twitter}</a>` : ''}
          </div>
        </div>`;
    }).join('');
  }

  // Render gallery items
  function renderGallery(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const gallery = get('gallery');
    if (!gallery.length) return;

    el.innerHTML = gallery.map(item => {
      const bg = item.imageUrl
        ? `background:url('${item.imageUrl}') center/cover no-repeat`
        : `background:${item.color}`;
      return `
        <div class="gallery-item" data-category="${item.category}" style="${bg};border-radius:8px;cursor:pointer;aspect-ratio:1;overflow:hidden;position:relative;">
          <div style="position:absolute;inset:0;background:rgba(0,0,0,0);transition:background .3s;display:flex;align-items:flex-end;padding:.75rem;" class="gallery-overlay">
            <span style="color:white;font-size:.8rem;font-weight:600;opacity:0;transition:opacity .3s">${item.title}</span>
          </div>
        </div>`;
    }).join('');

    // hover effect
    el.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.querySelector('.gallery-overlay').style.background = 'rgba(0,0,0,.45)';
        item.querySelector('span').style.opacity = '1';
      });
      item.addEventListener('mouseleave', () => {
        item.querySelector('.gallery-overlay').style.background = 'rgba(0,0,0,0)';
        item.querySelector('span').style.opacity = '0';
      });
    });
  }

  // Render stats
  function renderStats(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const stats = get('stats');
    const children = el.querySelectorAll('[data-stat]');
    if (children.length) {
      children.forEach((child, i) => {
        const s = stats[i];
        if (!s) return;
        const valEl = child.querySelector('[data-stat-value]') || child.querySelector('.stat-num,.stat-value,.sc-value,.s-value');
        const lblEl = child.querySelector('[data-stat-label]') || child.querySelector('.stat-label,.sc-label,.s-label');
        if (valEl) valEl.textContent = s.value;
        if (lblEl) lblEl.textContent = s.label;
      });
    }
  }

  // Render FAQ items
  function renderFaq(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const faq = get('faq');
    if (!faq.length) return;

    el.innerHTML = faq.map(item => `
      <div class="faq-item">
        <button class="faq-q" onclick="this.classList.toggle('open');this.nextElementSibling.classList.toggle('open')">
          ${item.question}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div class="faq-a"><p>${item.answer}</p></div>
      </div>`).join('');
  }

  // Render work/portfolio items
  function renderWork(containerId, template) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const work = get('work');
    if (!work.length) return;

    if (template === 'agency') {
      el.innerHTML = work.map(w => `
        <div class="work-item">
          <div class="wi-preview" style="background:${w.color};border-radius:12px;height:180px;margin-bottom:1.25rem"></div>
          <div class="wi-cat">${w.category}</div>
          <h3>${w.title}</h3>
          <p>${w.desc}</p>
          <div class="wi-tags">${w.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        </div>`).join('');
    } else if (template === 'freelancer') {
      el.innerHTML = work.slice(0,3).map(w => `
        <div class="work-case">
          <div class="wc-preview" style="background:${w.color};height:160px;border-radius:10px;margin-bottom:1rem"></div>
          <div class="wc-meta">
            <span class="wc-cat">${w.category}</span>
            <span class="wc-client">${w.client}</span>
          </div>
          <h3 class="wc-title">${w.title}</h3>
          <p class="wc-desc">${w.desc}</p>
          <div class="wc-tags">${w.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        </div>`).join('');
    }
  }

  // Render pricing plans
  function renderPricing(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const pricing = get('pricing');
    if (!pricing.length) return;

    el.innerHTML = pricing.map(p => `
      <div class="pricing-card${p.featured?' featured':''}">
        ${p.featured ? '<div class="pricing-badge">Most Popular</div>' : ''}
        <div class="pricing-name">${p.name}</div>
        <div class="pricing-price">${p.price}${p.period ? `<span> /${p.period}</span>` : ''}</div>
        <div class="pricing-desc">${p.desc}</div>
        <ul class="pricing-features">
          ${p.features.map(f=>`<li>${f}</li>`).join('')}
        </ul>
        <button class="btn${p.featured?' btn-primary':' btn-outline'}" style="width:100%;justify-content:center;margin-top:auto">${p.cta}</button>
      </div>`).join('');
  }

  // Render hero content
  function renderHero(options) {
    // options: { headlineSelector, subSelector, cta1Selector, cta2Selector }
    const hero = get('hero');
    if (options.headlineSelector && hero.headline) setText(options.headlineSelector, hero.headline);
    if (options.subSelector && hero.subheading) setText(options.subSelector, hero.subheading);
    if (options.cta1Selector && hero.cta1) setText(options.cta1Selector, hero.cta1);
    if (options.cta2Selector && hero.cta2) setText(options.cta2Selector, hero.cta2);
  }

  // Apply all FABs
  function renderFABs() {
    if (document.getElementById('templateFABs')) return;
    const fab = document.createElement('div');
    fab.id = 'templateFABs';
    fab.className = 'portfolio-admin-strip';
    fab.innerHTML = `
      <a href="../dashboard/index.html" class="admin-fab dashboard" title="Dashboard">⚙️</a>
      <a href="../analytics/index.html" class="admin-fab analytics" title="Analytics">📈</a>
      <a href="../qr-portfolio/index.html" class="admin-fab qr" title="QR Code">📱</a>
      <a href="../resume-builder/index.html" class="admin-fab resume" title="Resume Builder">📄</a>`;
    document.body.appendChild(fab);
  }

  // Inject language switcher
  function renderLangSwitcher(containerId) {
    if (typeof injectLanguageSwitcher === 'function') {
      injectLanguageSwitcher(document.getElementById(containerId));
    }
  }

  return {
    get,
    setText, setHTML, setAttr,
    renderSocial, renderProfilePhoto,
    renderServices, renderTeam, renderGallery,
    renderStats, renderFaq, renderWork, renderPricing,
    renderHero, renderFABs, renderLangSwitcher,
    SOCIAL_ICONS, SOCIAL_ORDER, AVATAR_COLORS
  };
})();
