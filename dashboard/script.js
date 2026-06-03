// Auth guard
if (sessionStorage.getItem('portfolioAuth') !== 'true') {
  window.location.href = 'login.html';
}

// ── Helpers ──
function toast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `${type === 'success' ? '✅' : '❌'} ${msg}`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
});

// ── Navigation ──
const sectionTitles = {
  overview:     ['Overview',        'Welcome back to your dashboard'],
  profile:      ['Profile',         'Edit your personal information & bio'],
  projects:     ['Projects',        'Manage your portfolio projects'],
  skills:       ['Skills',          'Manage your technical skills'],
  education:    ['Education',       'Manage your educational background'],
  experience:   ['Experience',      'Manage your work experience'],
  certificates: ['Certificates',    'Manage your certifications & credentials'],
  testimonials: ['Testimonials',    'Review and approve testimonials'],
  social:       ['Social Links',    'Manage your social media profiles'],
  branding:     ['Branding & Hero', 'Edit names, taglines, and hero copy for each template'],
  services:     ['Services',        'Manage services offered (company / agency templates)'],
  team:         ['Team',            'Manage team members (company template)'],
  gallery:      ['Gallery',         'Manage photo gallery (photographer template)'],
  stats:        ['Stats',           'Edit key statistics shown across templates'],
  faq:          ['FAQ',             'Manage frequently asked questions'],
  work:         ['Portfolio Work',  'Manage featured work / case studies (agency & freelancer)'],
  pricing:      ['Pricing',         'Manage pricing plans'],
  settings:     ['Settings',        'Theme, language, data management'],
};

function showSection(name, btn) {
  document.querySelectorAll('.section-page').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`section-${name}`).classList.add('active');
  if (btn) btn.classList.add('active');
  const [title, sub] = sectionTitles[name] || [name, ''];
  document.getElementById('topbarTitle').textContent = title;
  document.getElementById('topbarSub').textContent = sub;
  // Render section
  const renderers = {
    overview:     renderOverview,
    projects:     renderProjects,
    skills:       renderSkills,
    education:    renderEducation,
    experience:   renderExperience,
    certificates: renderCertificates,
    testimonials: renderTestimonials,
    social:       renderSocial,
    settings:     renderSettings,
    profile:      loadProfileForm,
    branding:     renderBranding,
    services:     renderServices,
    team:         renderTeam,
    gallery:      renderGallery,
    stats:        renderStats,
    faq:          renderFaq,
    work:         renderWork,
    pricing:      renderPricing,
  };
  if (renderers[name]) renderers[name]();
  // Close sidebar on mobile
  if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }
function logout() { sessionStorage.removeItem('portfolioAuth'); window.location.href = 'login.html'; }

// ── OVERVIEW ──
function renderOverview() {
  const data = PortfolioStore.get();
  const pending = TestimonialsStore.getPending().length;
  const analytics = JSON.parse(localStorage.getItem('portfolioAnalytics') || '{}');
  const totalVisits = analytics.totalVisits || 0;

  document.getElementById('overviewStats').innerHTML = `
    <div class="stat-card"><div class="stat-icon">📁</div><div class="stat-value">${(data.projects||[]).length}</div><div class="stat-label">Projects</div></div>
    <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-value">${(data.skills||[]).length}</div><div class="stat-label">Skills</div></div>
    <div class="stat-card"><div class="stat-icon">⭐</div><div class="stat-value">${pending}</div><div class="stat-label">Pending Testimonials</div></div>
    <div class="stat-card"><div class="stat-icon">👁️</div><div class="stat-value">${totalVisits}</div><div class="stat-label">Total Visits</div></div>
    <div class="stat-card"><div class="stat-icon">🏆</div><div class="stat-value">${(data.certificates||[]).length}</div><div class="stat-label">Certificates</div></div>
    <div class="stat-card"><div class="stat-icon">💼</div><div class="stat-value">${(data.experience||[]).length}</div><div class="stat-label">Experiences</div></div>
    <div class="stat-card"><div class="stat-icon">🛠️</div><div class="stat-value">${(data.services||[]).length}</div><div class="stat-label">Services</div></div>
    <div class="stat-card"><div class="stat-icon">👥</div><div class="stat-value">${(data.team||[]).length}</div><div class="stat-label">Team Members</div></div>
    <div class="stat-card"><div class="stat-icon">🖼️</div><div class="stat-value">${(data.gallery||[]).length}</div><div class="stat-label">Gallery Items</div></div>
  `;

  document.getElementById('overviewQuickLinks').innerHTML = `
    ${[
      { icon:'👤', label:'Edit Profile',        section:'profile' },
      { icon:'📁', label:'Add Project',          section:'projects' },
      { icon:'⚡', label:'Add Skill',            section:'skills' },
      { icon:'⭐', label:'Review Testimonials',  section:'testimonials' },
      { icon:'🔗', label:'Social Links',         section:'social' },
      { icon:'🏢', label:'Branding & Hero',      section:'branding' },
      { icon:'🛠️', label:'Services',            section:'services' },
      { icon:'👥', label:'Team',                 section:'team' },
      { icon:'🖼️', label:'Gallery',             section:'gallery' },
      { icon:'💰', label:'Pricing',              section:'pricing' },
      { icon:'⚙️', label:'Settings',            section:'settings' },
    ].map(q => `<button onclick="showSection('${q.section}', document.querySelector('[data-section=${q.section}]'))"
      style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:1.25rem;cursor:pointer;color:var(--text);font-size:.9rem;display:flex;align-items:center;gap:.75rem;font-family:inherit;transition:border-color .2s"
      onmouseover="this.style.borderColor='rgba(108,99,255,.4)'" onmouseout="this.style.borderColor='var(--border)'">
      <span style="font-size:1.3rem">${q.icon}</span> ${q.label}
    </button>`).join('')}
  `;

  // Update pending badge
  const badge = document.getElementById('pendingBadge');
  badge.textContent = pending;
  badge.style.display = pending > 0 ? '' : 'none';

  // Update sidebar avatar
  updateSidebarHeader(data);
}

function updateSidebarHeader(data) {
  const profile = data.profile || {};
  const name = profile.name || 'Admin';
  document.getElementById('sidebarName').textContent = name;
  const av = document.getElementById('sidebarAvatar');
  if (profile.photo) {
    av.innerHTML = `<img src="${profile.photo}" alt="avatar" />`;
  } else {
    av.textContent = (name[0] || 'A').toUpperCase();
  }
}

// ── PROFILE ──
function loadProfileForm() {
  const data = PortfolioStore.get();
  const p = data.profile || {};
  document.getElementById('pf-name').value = p.name || '';
  document.getElementById('pf-title').value = p.title || '';
  document.getElementById('pf-bio').value = p.bio || '';
  document.getElementById('pf-email').value = p.email || '';
  document.getElementById('pf-phone').value = p.phone || '';
  document.getElementById('pf-location').value = p.location || '';
  document.getElementById('pf-website').value = p.website || '';
  document.getElementById('bioCount').textContent = (p.bio || '').length + ' / 300';

  const preview = document.getElementById('photoPreview');
  document.getElementById('photoInitials').style.display = '';
  if (p.photo) {
    document.getElementById('photoInitials').style.display = 'none';
    preview.style.background = 'none';
    preview.innerHTML = `<img src="${p.photo}" alt="Profile photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
  } else {
    preview.innerHTML = `<span id="photoInitials">${(p.name||'AC').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span>`;
  }
}

function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  if (file.size > 3 * 1024 * 1024) { toast('Image too large (max 3MB)', 'error'); return; }
  const reader = new FileReader();
  reader.onload = e => {
    const preview = document.getElementById('photoPreview');
    preview.innerHTML = `<img src="${e.target.result}" alt="Profile photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
    preview._pendingPhoto = e.target.result;
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  document.getElementById('photoPreview').innerHTML = `<span id="photoInitials">?</span>`;
  document.getElementById('photoPreview')._pendingPhoto = null;
}

function saveProfile() {
  const preview = document.getElementById('photoPreview');
  PortfolioStore.update(d => {
    d.profile = d.profile || {};
    d.profile.name = document.getElementById('pf-name').value.trim();
    d.profile.title = document.getElementById('pf-title').value.trim();
    d.profile.bio = document.getElementById('pf-bio').value.trim();
    d.profile.email = document.getElementById('pf-email').value.trim();
    d.profile.phone = document.getElementById('pf-phone').value.trim();
    d.profile.location = document.getElementById('pf-location').value.trim();
    d.profile.website = document.getElementById('pf-website').value.trim();
    if (preview._pendingPhoto !== undefined) d.profile.photo = preview._pendingPhoto;
  });
  updateSidebarHeader(PortfolioStore.get());
  toast('Profile saved!');
}

// ── PROJECTS ──
function renderProjects() {
  const { projects = [] } = PortfolioStore.get();
  const list = document.getElementById('projectsList');
  if (!projects.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No projects yet. Click "+ Add Project" to get started.</p>'; return; }
  list.innerHTML = projects.map(p => `
    <div class="list-item">
      <div class="list-item-content">
        <div class="list-item-title">${p.title} ${p.featured ? '<span class="featured-badge">Featured</span>' : ''}</div>
        <div class="list-item-sub">${p.desc ? p.desc.slice(0, 100) + (p.desc.length > 100 ? '…' : '') : ''}</div>
        <div class="list-item-tags">${(p.tech||[]).map(t=>`<span class="list-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openProjectModal('${p.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('projects','${p.id}',renderProjects)">🗑</button>
      </div>
    </div>`).join('');
}

function openProjectModal(id) {
  document.getElementById('proj-id').value = '';
  document.getElementById('proj-title').value = '';
  document.getElementById('proj-desc').value = '';
  document.getElementById('proj-tech').value = '';
  document.getElementById('proj-github').value = '';
  document.getElementById('proj-demo').value = '';
  document.getElementById('proj-featured').checked = false;
  document.getElementById('projectModalTitle').textContent = id ? 'Edit Project' : 'Add Project';
  if (id) {
    const p = PortfolioStore.get().projects.find(x => x.id === id);
    if (p) {
      document.getElementById('proj-id').value = p.id;
      document.getElementById('proj-title').value = p.title || '';
      document.getElementById('proj-desc').value = p.desc || '';
      document.getElementById('proj-tech').value = (p.tech || []).join(', ');
      document.getElementById('proj-github').value = p.github || '';
      document.getElementById('proj-demo').value = p.demo || '';
      document.getElementById('proj-featured').checked = !!p.featured;
    }
  }
  openModal('projectModal');
}

function saveProject() {
  const id = document.getElementById('proj-id').value;
  const item = {
    title: document.getElementById('proj-title').value.trim(),
    desc: document.getElementById('proj-desc').value.trim(),
    tech: document.getElementById('proj-tech').value.split(',').map(t => t.trim()).filter(Boolean),
    github: document.getElementById('proj-github').value.trim(),
    demo: document.getElementById('proj-demo').value.trim(),
    featured: document.getElementById('proj-featured').checked,
  };
  if (!item.title) { toast('Project title is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('projects', id, item);
  else PortfolioStore.addItem('projects', item);
  closeModal('projectModal');
  renderProjects();
  toast(id ? 'Project updated!' : 'Project added!');
}

// ── SKILLS ──
function renderSkills() {
  const { skills = [] } = PortfolioStore.get();
  const list = document.getElementById('skillsList');
  if (!skills.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No skills yet.</p>'; return; }
  const cats = [...new Set(skills.map(s => s.category))];
  list.innerHTML = cats.map(cat => `
    <div style="margin-bottom:1.25rem">
      <div style="font-size:.75rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.5rem">${cat}</div>
      ${skills.filter(s => s.category === cat).map(s => `
        <div class="list-item" style="margin-bottom:.5rem">
          <div class="list-item-content">
            <div class="list-item-title">${s.name} <span class="pct-badge">${s.pct}%</span></div>
            <div style="background:var(--surface2);height:6px;border-radius:3px;margin-top:.4rem;overflow:hidden">
              <div style="height:100%;background:linear-gradient(90deg,var(--accent),var(--accent2));width:${s.pct}%;border-radius:3px"></div>
            </div>
          </div>
          <div class="item-actions">
            <button class="btn-edit" onclick="openSkillModal('${s.id}')">✏️</button>
            <button class="btn-delete" onclick="deleteItem('skills','${s.id}',renderSkills)">🗑</button>
          </div>
        </div>`).join('')}
    </div>`).join('');
}

function openSkillModal(id) {
  document.getElementById('skill-id').value = '';
  document.getElementById('skill-name').value = '';
  document.getElementById('skill-category').value = 'Frontend';
  document.getElementById('skill-pct').value = 80;
  document.getElementById('skillPctDisplay').textContent = '80%';
  document.getElementById('skillModalTitle').textContent = id ? 'Edit Skill' : 'Add Skill';
  if (id) {
    const s = PortfolioStore.get().skills.find(x => x.id === id);
    if (s) {
      document.getElementById('skill-id').value = s.id;
      document.getElementById('skill-name').value = s.name || '';
      document.getElementById('skill-category').value = s.category || 'Frontend';
      document.getElementById('skill-pct').value = s.pct || 80;
      document.getElementById('skillPctDisplay').textContent = (s.pct || 80) + '%';
    }
  }
  openModal('skillModal');
}

function saveSkill() {
  const id = document.getElementById('skill-id').value;
  const item = {
    name: document.getElementById('skill-name').value.trim(),
    category: document.getElementById('skill-category').value,
    pct: parseInt(document.getElementById('skill-pct').value),
  };
  if (!item.name) { toast('Skill name is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('skills', id, item);
  else PortfolioStore.addItem('skills', item);
  closeModal('skillModal');
  renderSkills();
  toast(id ? 'Skill updated!' : 'Skill added!');
}

// ── EDUCATION ──
function renderEducation() {
  const { education = [] } = PortfolioStore.get();
  const list = document.getElementById('educationList');
  if (!education.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No education entries yet.</p>'; return; }
  list.innerHTML = education.map(e => `
    <div class="list-item">
      <span style="font-size:1.5rem">🎓</span>
      <div class="list-item-content">
        <div class="list-item-title">${e.degree}</div>
        <div class="list-item-sub">${e.institution} · ${e.year || ''}${e.gpa ? ' · GPA: ' + e.gpa : ''}</div>
        ${e.description ? `<div style="font-size:.78rem;color:var(--muted);margin-top:.3rem">${e.description.slice(0,120)}${e.description.length>120?'…':''}</div>` : ''}
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openEduModal('${e.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('education','${e.id}',renderEducation)">🗑</button>
      </div>
    </div>`).join('');
}

function openEduModal(id) {
  ['edu-id','edu-degree','edu-institution','edu-year','edu-gpa','edu-desc'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
  document.getElementById('eduModalTitle').textContent = id ? 'Edit Education' : 'Add Education';
  if (id) {
    const e = PortfolioStore.get().education.find(x => x.id === id);
    if (e) {
      document.getElementById('edu-id').value = e.id;
      document.getElementById('edu-degree').value = e.degree || '';
      document.getElementById('edu-institution').value = e.institution || '';
      document.getElementById('edu-year').value = e.year || '';
      document.getElementById('edu-gpa').value = e.gpa || '';
      document.getElementById('edu-desc').value = e.description || '';
    }
  }
  openModal('eduModal');
}

function saveEducation() {
  const id = document.getElementById('edu-id').value;
  const item = { degree: document.getElementById('edu-degree').value.trim(), institution: document.getElementById('edu-institution').value.trim(), year: document.getElementById('edu-year').value.trim(), gpa: document.getElementById('edu-gpa').value.trim(), description: document.getElementById('edu-desc').value.trim() };
  if (!item.degree || !item.institution) { toast('Degree and institution are required', 'error'); return; }
  if (id) PortfolioStore.updateItem('education', id, item);
  else PortfolioStore.addItem('education', item);
  closeModal('eduModal');
  renderEducation();
  toast(id ? 'Education updated!' : 'Education added!');
}

// ── EXPERIENCE ──
function renderExperience() {
  const { experience = [] } = PortfolioStore.get();
  const list = document.getElementById('experienceList');
  if (!experience.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No experience entries yet.</p>'; return; }
  list.innerHTML = experience.map(x => `
    <div class="list-item">
      <span style="font-size:1.5rem">💼</span>
      <div class="list-item-content">
        <div class="list-item-title">${x.role} ${x.current ? '<span class="featured-badge">Current</span>' : ''}</div>
        <div class="list-item-sub">${x.company} · ${x.duration || ''}</div>
        ${x.description ? `<div style="font-size:.78rem;color:var(--muted);margin-top:.3rem">${x.description.slice(0,120)}${x.description.length>120?'…':''}</div>` : ''}
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openExpModal('${x.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('experience','${x.id}',renderExperience)">🗑</button>
      </div>
    </div>`).join('');
}

function openExpModal(id) {
  ['exp-id','exp-role','exp-company','exp-duration','exp-desc'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('exp-current').checked = false;
  document.getElementById('expModalTitle').textContent = id ? 'Edit Experience' : 'Add Experience';
  if (id) {
    const x = PortfolioStore.get().experience.find(e => e.id === id);
    if (x) {
      document.getElementById('exp-id').value = x.id;
      document.getElementById('exp-role').value = x.role || '';
      document.getElementById('exp-company').value = x.company || '';
      document.getElementById('exp-duration').value = x.duration || '';
      document.getElementById('exp-desc').value = x.description || '';
      document.getElementById('exp-current').checked = !!x.current;
    }
  }
  openModal('expModal');
}

function saveExperience() {
  const id = document.getElementById('exp-id').value;
  const item = { role: document.getElementById('exp-role').value.trim(), company: document.getElementById('exp-company').value.trim(), duration: document.getElementById('exp-duration').value.trim(), description: document.getElementById('exp-desc').value.trim(), current: document.getElementById('exp-current').checked };
  if (!item.role || !item.company) { toast('Role and company are required', 'error'); return; }
  if (id) PortfolioStore.updateItem('experience', id, item);
  else PortfolioStore.addItem('experience', item);
  closeModal('expModal');
  renderExperience();
  toast(id ? 'Experience updated!' : 'Experience added!');
}

// ── CERTIFICATES ──
function renderCertificates() {
  const { certificates = [] } = PortfolioStore.get();
  const list = document.getElementById('certificatesList');
  if (!certificates.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No certificates yet.</p>'; return; }
  list.innerHTML = certificates.map(c => `
    <div class="list-item">
      <span style="font-size:1.5rem">🏆</span>
      <div class="list-item-content">
        <div class="list-item-title">${c.name}</div>
        <div class="list-item-sub">${c.issuer} · ${c.date || ''}</div>
        ${c.credentialUrl ? `<a href="${c.credentialUrl}" target="_blank" style="font-size:.78rem;color:var(--accent);text-decoration:none">View credential →</a>` : ''}
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openCertModal('${c.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('certificates','${c.id}',renderCertificates)">🗑</button>
      </div>
    </div>`).join('');
}

function openCertModal(id) {
  ['cert-id','cert-name','cert-issuer','cert-date','cert-url'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('certModalTitle').textContent = id ? 'Edit Certificate' : 'Add Certificate';
  if (id) {
    const c = PortfolioStore.get().certificates.find(x => x.id === id);
    if (c) {
      document.getElementById('cert-id').value = c.id;
      document.getElementById('cert-name').value = c.name || '';
      document.getElementById('cert-issuer').value = c.issuer || '';
      document.getElementById('cert-date').value = c.date || '';
      document.getElementById('cert-url').value = c.credentialUrl || '';
    }
  }
  openModal('certModal');
}

function saveCertificate() {
  const id = document.getElementById('cert-id').value;
  const item = { name: document.getElementById('cert-name').value.trim(), issuer: document.getElementById('cert-issuer').value.trim(), date: document.getElementById('cert-date').value.trim(), credentialUrl: document.getElementById('cert-url').value.trim() };
  if (!item.name) { toast('Certificate name is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('certificates', id, item);
  else PortfolioStore.addItem('certificates', item);
  closeModal('certModal');
  renderCertificates();
  toast(id ? 'Certificate updated!' : 'Certificate added!');
}

// ── Shared delete helper ──
function deleteItem(section, id, rerender) {
  if (!confirm('Delete this item?')) return;
  PortfolioStore.deleteItem(section, id);
  rerender();
  toast('Deleted.');
}

// ── TESTIMONIALS ──
let _testiTab = 'pending';
function showTestiTab(tab, btn) {
  _testiTab = tab;
  document.querySelectorAll('.testi-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderTestimonials();
}

function renderTestimonials() {
  const items = _testiTab === 'pending' ? TestimonialsStore.getPending() : TestimonialsStore.getApproved();
  const cont = document.getElementById('testiContent');
  if (!items.length) { cont.innerHTML = `<p style="color:var(--muted);padding:1rem">No ${_testiTab} testimonials.</p>`; return; }
  cont.innerHTML = items.map(t => `
    <div class="testi-card">
      <div class="testi-meta">
        <div><div class="testi-name">${t.name}</div><div class="testi-role">${t.role}${t.company ? ' @ ' + t.company : ''}</div></div>
        <div>
          <div class="testi-stars">${'★'.repeat(t.rating || 5)}${'☆'.repeat(5-(t.rating||5))}</div>
          <div class="testi-date">${t.date || ''}</div>
        </div>
      </div>
      <div class="testi-text">"${t.message}"</div>
      <div class="item-actions">
        ${_testiTab === 'pending' ? `<button class="btn-approve" onclick="approveTestimonial('${t.id}')">✓ Approve</button><button class="btn-reject" onclick="rejectTestimonial('${t.id}')">✕ Reject</button>` : `<button class="btn-delete" onclick="rejectTestimonial('${t.id}')">🗑 Remove</button>`}
      </div>
    </div>`).join('');
}

function approveTestimonial(id) { TestimonialsStore.approve(id); renderTestimonials(); toast('Testimonial approved!'); }
function rejectTestimonial(id) { TestimonialsStore.reject(id); renderTestimonials(); toast('Removed.'); }

// ── SOCIAL LINKS ──
const SOCIAL_META = [
  { key: 'linkedin', label: 'LinkedIn',    icon: '💼', color: '#0a66c2', placeholder: 'https://linkedin.com/in/...' },
  { key: 'github',   label: 'GitHub',      icon: '🐙', color: '#333',    placeholder: 'https://github.com/...' },
  { key: 'facebook', label: 'Facebook',    icon: '👤', color: '#1877f2', placeholder: 'https://facebook.com/...' },
  { key: 'telegram', label: 'Telegram',    icon: '✈️', color: '#26a5e4', placeholder: 'https://t.me/...' },
  { key: 'tiktok',   label: 'TikTok',      icon: '🎵', color: '#ff0050', placeholder: 'https://tiktok.com/@...' },
  { key: 'youtube',  label: 'YouTube',     icon: '▶️', color: '#ff0000', placeholder: 'https://youtube.com/...' },
  { key: 'twitter',  label: 'Twitter / X', icon: '𝕏',  color: '#1d9bf0', placeholder: 'https://twitter.com/...' },
];

function renderSocial() {
  const { social = {} } = PortfolioStore.get();
  document.getElementById('socialGrid').innerHTML = SOCIAL_META.map(s => `
    <div class="social-item">
      <div class="social-icon" style="background:${s.color}20;color:${s.color}">${s.icon}</div>
      <div style="flex:1">
        <div style="font-size:.72rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:.2rem">${s.label}</div>
        <input id="social-${s.key}" value="${social[s.key] || ''}" placeholder="${s.placeholder}" style="background:transparent;border:none;padding:0;font-size:.875rem;color:var(--text);width:100%;outline:none" />
      </div>
    </div>`).join('');
}

function saveSocial() {
  PortfolioStore.update(d => {
    d.social = {};
    SOCIAL_META.forEach(s => {
      const val = document.getElementById('social-' + s.key)?.value.trim();
      if (val) d.social[s.key] = val;
    });
  });
  toast('Social links saved!');
}

// ── BRANDING & HERO ──
function renderBranding() {
  const data = PortfolioStore.get();
  const b = data.branding || {};
  const h = data.hero || {};

  // Hero
  document.getElementById('br-headline').value    = h.headline   || '';
  document.getElementById('br-subheading').value  = h.subheading || '';
  document.getElementById('br-cta1').value        = h.cta1       || '';
  document.getElementById('br-cta2').value        = h.cta2       || '';

  // Company
  document.getElementById('br-companyName').value    = b.companyName    || '';
  document.getElementById('br-companyTagline').value = b.companyTagline || '';
  document.getElementById('br-companyDesc').value    = b.companyDesc    || '';

  // Agency
  document.getElementById('br-agencyName').value    = b.agencyName    || '';
  document.getElementById('br-agencyTagline').value = b.agencyTagline || '';
  document.getElementById('br-agencyDesc').value    = b.agencyDesc    || '';

  // Photographer
  document.getElementById('br-photographerName').value    = b.photographerName    || '';
  document.getElementById('br-photographerTagline').value = b.photographerTagline || '';
  document.getElementById('br-photographerBio').value     = b.photographerBio     || '';

  // Freelancer
  document.getElementById('br-freelancerTagline').value = b.freelancerTagline || '';
  document.getElementById('br-freelancerBio').value     = b.freelancerBio     || '';
}

function saveBranding() {
  PortfolioStore.update(d => {
    d.hero = d.hero || {};
    d.hero.headline   = document.getElementById('br-headline').value.trim();
    d.hero.subheading = document.getElementById('br-subheading').value.trim();
    d.hero.cta1       = document.getElementById('br-cta1').value.trim();
    d.hero.cta2       = document.getElementById('br-cta2').value.trim();

    d.branding = d.branding || {};
    d.branding.companyName       = document.getElementById('br-companyName').value.trim();
    d.branding.companyTagline    = document.getElementById('br-companyTagline').value.trim();
    d.branding.companyDesc       = document.getElementById('br-companyDesc').value.trim();
    d.branding.agencyName        = document.getElementById('br-agencyName').value.trim();
    d.branding.agencyTagline     = document.getElementById('br-agencyTagline').value.trim();
    d.branding.agencyDesc        = document.getElementById('br-agencyDesc').value.trim();
    d.branding.photographerName    = document.getElementById('br-photographerName').value.trim();
    d.branding.photographerTagline = document.getElementById('br-photographerTagline').value.trim();
    d.branding.photographerBio     = document.getElementById('br-photographerBio').value.trim();
    d.branding.freelancerTagline   = document.getElementById('br-freelancerTagline').value.trim();
    d.branding.freelancerBio       = document.getElementById('br-freelancerBio').value.trim();
  });
  toast('Branding saved!');
}

// ── SERVICES ──
function renderServices() {
  const { services = [] } = PortfolioStore.get();
  const list = document.getElementById('serviceList');
  if (!services.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No services yet. Click "+ Add Service" to get started.</p>'; return; }
  list.innerHTML = services.map(s => `
    <div class="list-item">
      <span style="font-size:1.8rem;line-height:1">${s.icon || '🛠️'}</span>
      <div class="list-item-content">
        <div class="list-item-title" style="display:flex;align-items:center;gap:.5rem">
          ${s.title}
          ${s.price ? `<span style="font-size:.75rem;color:var(--accent);font-weight:600">${s.price}</span>` : ''}
        </div>
        <div class="list-item-sub">${s.desc ? s.desc.slice(0, 100) + (s.desc.length > 100 ? '…' : '') : ''}</div>
        <div class="list-item-tags">${(s.features||[]).map(f=>`<span class="list-tag">${f}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openServiceModal('${s.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('services','${s.id}',renderServices)">🗑</button>
      </div>
    </div>`).join('');
}

function openServiceModal(id) {
  ['svc-id','svc-icon','svc-title','svc-desc','svc-price','svc-features'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('svc-color').value = '#3182ce';
  document.getElementById('serviceModalTitle').textContent = id ? 'Edit Service' : 'Add Service';
  if (id) {
    const s = PortfolioStore.get().services.find(x => x.id === id);
    if (s) {
      document.getElementById('svc-id').value       = s.id;
      document.getElementById('svc-icon').value     = s.icon     || '';
      document.getElementById('svc-title').value    = s.title    || '';
      document.getElementById('svc-desc').value     = s.desc     || '';
      document.getElementById('svc-price').value    = s.price    || '';
      document.getElementById('svc-color').value    = s.color    || '#3182ce';
      document.getElementById('svc-features').value = (s.features || []).join(', ');
    }
  }
  openModal('serviceModal');
}

function saveService() {
  const id = document.getElementById('svc-id').value;
  const item = {
    icon:     document.getElementById('svc-icon').value.trim(),
    title:    document.getElementById('svc-title').value.trim(),
    desc:     document.getElementById('svc-desc').value.trim(),
    price:    document.getElementById('svc-price').value.trim(),
    color:    document.getElementById('svc-color').value,
    features: document.getElementById('svc-features').value.split(',').map(f => f.trim()).filter(Boolean),
  };
  if (!item.title) { toast('Service title is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('services', id, item);
  else PortfolioStore.addItem('services', item);
  closeModal('serviceModal');
  renderServices();
  toast(id ? 'Service updated!' : 'Service added!');
}

// ── TEAM ──
// Store pending photo between open and save
let _pendingTeamPhoto = undefined;

function renderTeam() {
  const { team = [] } = PortfolioStore.get();
  const list = document.getElementById('teamList');
  if (!team.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No team members yet. Click "+ Add Member" to get started.</p>'; return; }
  list.innerHTML = team.map(m => `
    <div class="list-item">
      <div style="width:48px;height:48px;border-radius:50%;background:var(--surface2);overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.3rem">
        ${m.photo ? `<img src="${m.photo}" style="width:100%;height:100%;object-fit:cover" />` : '👤'}
      </div>
      <div class="list-item-content">
        <div class="list-item-title">${m.name}</div>
        <div class="list-item-sub">${m.role}</div>
        ${m.bio ? `<div style="font-size:.78rem;color:var(--muted);margin-top:.3rem">${m.bio.slice(0,100)}${m.bio.length>100?'…':''}</div>` : ''}
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openTeamModal('${m.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('team','${m.id}',renderTeam)">🗑</button>
      </div>
    </div>`).join('');
}

function openTeamModal(id) {
  ['tm-id','tm-name','tm-role','tm-bio','tm-linkedin','tm-twitter'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  _pendingTeamPhoto = undefined;
  document.getElementById('tmPhotoPreview').innerHTML = '👤';
  document.getElementById('tmPhotoInput').value = '';
  document.getElementById('teamModalTitle').textContent = id ? 'Edit Team Member' : 'Add Team Member';
  if (id) {
    const m = PortfolioStore.get().team.find(x => x.id === id);
    if (m) {
      document.getElementById('tm-id').value       = m.id;
      document.getElementById('tm-name').value     = m.name     || '';
      document.getElementById('tm-role').value     = m.role     || '';
      document.getElementById('tm-bio').value      = m.bio      || '';
      document.getElementById('tm-linkedin').value = m.linkedin || '';
      document.getElementById('tm-twitter').value  = m.twitter  || '';
      const prev = document.getElementById('tmPhotoPreview');
      if (m.photo) {
        prev.innerHTML = `<img src="${m.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
        _pendingTeamPhoto = m.photo;
      }
    }
  }
  openModal('teamModal');
}

function handleTeamPhotoUpload(input) {
  const file = input.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  if (file.size > 3 * 1024 * 1024) { toast('Image too large (max 3MB)', 'error'); return; }
  const reader = new FileReader();
  reader.onload = e => {
    _pendingTeamPhoto = e.target.result;
    document.getElementById('tmPhotoPreview').innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
  };
  reader.readAsDataURL(file);
}

function clearTeamPhoto() {
  _pendingTeamPhoto = null;
  document.getElementById('tmPhotoPreview').innerHTML = '👤';
  document.getElementById('tmPhotoInput').value = '';
}

function saveTeamMember() {
  const id = document.getElementById('tm-id').value;
  const item = {
    name:     document.getElementById('tm-name').value.trim(),
    role:     document.getElementById('tm-role').value.trim(),
    bio:      document.getElementById('tm-bio').value.trim(),
    linkedin: document.getElementById('tm-linkedin').value.trim(),
    twitter:  document.getElementById('tm-twitter').value.trim(),
    photo:    _pendingTeamPhoto !== undefined ? _pendingTeamPhoto : null,
  };
  if (!item.name) { toast('Name is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('team', id, item);
  else PortfolioStore.addItem('team', item);
  closeModal('teamModal');
  renderTeam();
  toast(id ? 'Team member updated!' : 'Team member added!');
}

// ── GALLERY ──
function renderGallery() {
  const { gallery = [] } = PortfolioStore.get();
  const list = document.getElementById('galleryList');
  if (!gallery.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No gallery items yet. Click "+ Add Item" to get started.</p>'; return; }
  list.innerHTML = gallery.map(g => `
    <div class="list-item">
      <div style="width:60px;height:44px;border-radius:6px;background:${g.imageUrl ? 'none' : g.color || 'var(--surface2)'};overflow:hidden;flex-shrink:0">
        ${g.imageUrl ? `<img src="${g.imageUrl}" style="width:100%;height:100%;object-fit:cover" />` : ''}
      </div>
      <div class="list-item-content">
        <div class="list-item-title">${g.title}</div>
        <div class="list-item-sub">${g.category || ''}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openGalleryModal('${g.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('gallery','${g.id}',renderGallery)">🗑</button>
      </div>
    </div>`).join('');
}

function openGalleryModal(id) {
  ['gl-id','gl-title','gl-category','gl-imageUrl','gl-color'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('galleryModalTitle').textContent = id ? 'Edit Gallery Item' : 'Add Gallery Item';
  if (id) {
    const g = PortfolioStore.get().gallery.find(x => x.id === id);
    if (g) {
      document.getElementById('gl-id').value       = g.id;
      document.getElementById('gl-title').value    = g.title    || '';
      document.getElementById('gl-category').value = g.category || '';
      document.getElementById('gl-imageUrl').value = g.imageUrl || '';
      document.getElementById('gl-color').value    = g.color    || '';
    }
  }
  openModal('galleryModal');
}

function saveGalleryItem() {
  const id = document.getElementById('gl-id').value;
  const item = {
    title:    document.getElementById('gl-title').value.trim(),
    category: document.getElementById('gl-category').value.trim(),
    imageUrl: document.getElementById('gl-imageUrl').value.trim(),
    color:    document.getElementById('gl-color').value.trim(),
  };
  if (!item.title) { toast('Title is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('gallery', id, item);
  else PortfolioStore.addItem('gallery', item);
  closeModal('galleryModal');
  renderGallery();
  toast(id ? 'Gallery item updated!' : 'Gallery item added!');
}

// ── STATS ──
function renderStats() {
  const { stats = [] } = PortfolioStore.get();
  document.getElementById('statsList').innerHTML = stats.map((s, idx) => `
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.25rem">
      <div style="font-size:.7rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.75rem">Stat ${idx + 1}</div>
      <input type="hidden" id="stat-id-${idx}" value="${s.id}" />
      <div class="form-group" style="margin-bottom:.6rem"><label style="font-size:.75rem">Icon (emoji)</label>
        <input id="stat-icon-${idx}" value="${s.icon || ''}" placeholder="🚀" maxlength="4" />
      </div>
      <div class="form-group" style="margin-bottom:.6rem"><label style="font-size:.75rem">Value</label>
        <input id="stat-value-${idx}" value="${s.value || ''}" placeholder="150+" />
      </div>
      <div class="form-group"><label style="font-size:.75rem">Label</label>
        <input id="stat-label-${idx}" value="${s.label || ''}" placeholder="Projects Completed" />
      </div>
    </div>`).join('');
}

function saveStats() {
  const { stats = [] } = PortfolioStore.get();
  PortfolioStore.update(d => {
    d.stats = stats.map((s, idx) => ({
      id:    document.getElementById(`stat-id-${idx}`)?.value    || s.id,
      icon:  document.getElementById(`stat-icon-${idx}`)?.value  || s.icon,
      value: document.getElementById(`stat-value-${idx}`)?.value || s.value,
      label: document.getElementById(`stat-label-${idx}`)?.value || s.label,
    }));
  });
  toast('Stats saved!');
}

// ── FAQ ──
function renderFaq() {
  const { faq = [] } = PortfolioStore.get();
  const list = document.getElementById('faqList');
  if (!faq.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No FAQ items yet. Click "+ Add FAQ" to get started.</p>'; return; }
  list.innerHTML = faq.map(f => `
    <div class="list-item">
      <span style="font-size:1.4rem">❓</span>
      <div class="list-item-content">
        <div class="list-item-title">${f.question}</div>
        <div class="list-item-sub">${f.answer ? f.answer.slice(0, 120) + (f.answer.length > 120 ? '…' : '') : ''}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openFaqModal('${f.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('faq','${f.id}',renderFaq)">🗑</button>
      </div>
    </div>`).join('');
}

function openFaqModal(id) {
  ['fq-id','fq-question','fq-answer'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('faqModalTitle').textContent = id ? 'Edit FAQ' : 'Add FAQ';
  if (id) {
    const f = PortfolioStore.get().faq.find(x => x.id === id);
    if (f) {
      document.getElementById('fq-id').value       = f.id;
      document.getElementById('fq-question').value = f.question || '';
      document.getElementById('fq-answer').value   = f.answer   || '';
    }
  }
  openModal('faqModal');
}

function saveFaqItem() {
  const id = document.getElementById('fq-id').value;
  const item = {
    question: document.getElementById('fq-question').value.trim(),
    answer:   document.getElementById('fq-answer').value.trim(),
  };
  if (!item.question) { toast('Question is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('faq', id, item);
  else PortfolioStore.addItem('faq', item);
  closeModal('faqModal');
  renderFaq();
  toast(id ? 'FAQ updated!' : 'FAQ added!');
}

// ── PORTFOLIO WORK ──
function renderWork() {
  const { work = [] } = PortfolioStore.get();
  const list = document.getElementById('workList');
  if (!work.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No portfolio work yet. Click "+ Add Work" to get started.</p>'; return; }
  list.innerHTML = work.map(w => `
    <div class="list-item">
      <div style="width:52px;height:40px;border-radius:6px;background:${w.color || 'var(--surface2)'};flex-shrink:0"></div>
      <div class="list-item-content">
        <div class="list-item-title">${w.title} <span style="font-size:.75rem;color:var(--muted);font-weight:400">${w.client ? '— ' + w.client : ''}</span></div>
        <div class="list-item-sub">${w.category || ''}${w.desc ? ' · ' + w.desc.slice(0, 80) + (w.desc.length > 80 ? '…' : '') : ''}</div>
        <div class="list-item-tags">${(w.tags||[]).map(t=>`<span class="list-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openWorkModal('${w.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('work','${w.id}',renderWork)">🗑</button>
      </div>
    </div>`).join('');
}

function openWorkModal(id) {
  ['wk-id','wk-title','wk-client','wk-category','wk-desc','wk-color','wk-tags'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('workModalTitle').textContent = id ? 'Edit Portfolio Work' : 'Add Portfolio Work';
  if (id) {
    const w = PortfolioStore.get().work.find(x => x.id === id);
    if (w) {
      document.getElementById('wk-id').value       = w.id;
      document.getElementById('wk-title').value    = w.title    || '';
      document.getElementById('wk-client').value   = w.client   || '';
      document.getElementById('wk-category').value = w.category || '';
      document.getElementById('wk-desc').value     = w.desc     || '';
      document.getElementById('wk-color').value    = w.color    || '';
      document.getElementById('wk-tags').value     = (w.tags || []).join(', ');
    }
  }
  openModal('workModal');
}

function saveWorkItem() {
  const id = document.getElementById('wk-id').value;
  const item = {
    title:    document.getElementById('wk-title').value.trim(),
    client:   document.getElementById('wk-client').value.trim(),
    category: document.getElementById('wk-category').value.trim(),
    desc:     document.getElementById('wk-desc').value.trim(),
    color:    document.getElementById('wk-color').value.trim(),
    tags:     document.getElementById('wk-tags').value.split(',').map(t => t.trim()).filter(Boolean),
  };
  if (!item.title) { toast('Project title is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('work', id, item);
  else PortfolioStore.addItem('work', item);
  closeModal('workModal');
  renderWork();
  toast(id ? 'Work item updated!' : 'Work item added!');
}

// ── PRICING ──
function renderPricing() {
  const { pricing = [] } = PortfolioStore.get();
  const list = document.getElementById('pricingList');
  if (!pricing.length) { list.innerHTML = '<p style="color:var(--muted);padding:1rem">No pricing plans yet. Click "+ Add Plan" to get started.</p>'; return; }
  list.innerHTML = pricing.map(p => `
    <div class="list-item">
      <div class="list-item-content">
        <div class="list-item-title">
          ${p.name} <span style="color:var(--accent);font-weight:700">${p.price}${p.period ? ' / ' + p.period : ''}</span>
          ${p.featured ? '<span class="featured-badge">Featured</span>' : ''}
        </div>
        <div class="list-item-sub">${p.desc || ''}</div>
        <div class="list-item-tags">${(p.features||[]).map(f=>`<span class="list-tag">${f}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="btn-edit" onclick="openPricingModal('${p.id}')">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteItem('pricing','${p.id}',renderPricing)">🗑</button>
      </div>
    </div>`).join('');
}

function openPricingModal(id) {
  ['pc-id','pc-name','pc-price','pc-period','pc-desc','pc-features','pc-cta'].forEach(i => { const el=document.getElementById(i); if(el) el.value=''; });
  document.getElementById('pc-featured').checked = false;
  document.getElementById('pricingModalTitle').textContent = id ? 'Edit Pricing Plan' : 'Add Pricing Plan';
  if (id) {
    const p = PortfolioStore.get().pricing.find(x => x.id === id);
    if (p) {
      document.getElementById('pc-id').value       = p.id;
      document.getElementById('pc-name').value     = p.name     || '';
      document.getElementById('pc-price').value    = p.price    || '';
      document.getElementById('pc-period').value   = p.period   || '';
      document.getElementById('pc-desc').value     = p.desc     || '';
      document.getElementById('pc-features').value = (p.features || []).join(', ');
      document.getElementById('pc-cta').value      = p.cta      || '';
      document.getElementById('pc-featured').checked = !!p.featured;
    }
  }
  openModal('pricingModal');
}

function savePricingPlan() {
  const id = document.getElementById('pc-id').value;
  const item = {
    name:     document.getElementById('pc-name').value.trim(),
    price:    document.getElementById('pc-price').value.trim(),
    period:   document.getElementById('pc-period').value.trim(),
    desc:     document.getElementById('pc-desc').value.trim(),
    features: document.getElementById('pc-features').value.split(',').map(f => f.trim()).filter(Boolean),
    cta:      document.getElementById('pc-cta').value.trim(),
    featured: document.getElementById('pc-featured').checked,
  };
  if (!item.name) { toast('Plan name is required', 'error'); return; }
  if (id) PortfolioStore.updateItem('pricing', id, item);
  else PortfolioStore.addItem('pricing', item);
  closeModal('pricingModal');
  renderPricing();
  toast(id ? 'Pricing plan updated!' : 'Pricing plan added!');
}

// ── SETTINGS ──
function renderSettings() {
  const data = PortfolioStore.get();
  const theme = (data.settings || {}).theme || document.documentElement.getAttribute('data-theme') || 'dark';
  const lang = (data.settings || {}).language || localStorage.getItem('portfolioLang') || 'en';
  document.getElementById('opt-dark').classList.toggle('active', theme === 'dark');
  document.getElementById('opt-light').classList.toggle('active', theme === 'light');
  ['en','am','om'].forEach(l => {
    const el = document.getElementById('lang-' + l);
    if (el) el.classList.toggle('active', l === lang);
  });
}

function setThemePref(theme, el) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolioTheme', theme);
  PortfolioStore.update(d => { d.settings = d.settings || {}; d.settings.theme = theme; });
  document.querySelectorAll('[id^="opt-"]').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  toast('Theme updated!');
}

function setLangPref(lang, el) {
  localStorage.setItem('portfolioLang', lang);
  PortfolioStore.update(d => { d.settings = d.settings || {}; d.settings.language = lang; });
  document.querySelectorAll('[id^="lang-"]').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  toast('Language preference saved!');
}

function changePassword() {
  const np = document.getElementById('newPass').value;
  const cp = document.getElementById('confirmPass').value;
  if (!np || np.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }
  if (np !== cp) { toast('Passwords do not match', 'error'); return; }
  PortfolioStore.update(d => { d.auth = d.auth || {}; d.auth.password = np; });
  document.getElementById('newPass').value = '';
  document.getElementById('confirmPass').value = '';
  toast('Password updated!');
}

function exportData() {
  const data = PortfolioStore.get();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'portfolio-data.json'; a.click();
  toast('Data exported!');
}

function importData(input) {
  const file = input.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      PortfolioStore.save(data);
      toast('Data imported! Refreshing...');
      setTimeout(() => location.reload(), 1000);
    } catch { toast('Invalid JSON file', 'error'); }
  };
  reader.readAsText(file);
  input.value = '';
}

function resetData() {
  if (!confirm('This will reset ALL portfolio data to defaults. Are you sure?')) return;
  PortfolioStore.reset();
  toast('Data reset! Refreshing...');
  setTimeout(() => location.reload(), 1000);
}

// ── INIT ──
(function init() {
  // Apply saved theme
  const saved = localStorage.getItem('portfolioTheme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  // Render overview on load
  renderOverview();
})();
