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
  overview: ['Overview', 'Welcome back to your dashboard'],
  profile: ['Profile', 'Edit your personal information & bio'],
  projects: ['Projects', 'Manage your portfolio projects'],
  skills: ['Skills', 'Manage your technical skills'],
  education: ['Education', 'Manage your educational background'],
  experience: ['Experience', 'Manage your work experience'],
  certificates: ['Certificates', 'Manage your certifications & credentials'],
  testimonials: ['Testimonials', 'Review and approve testimonials'],
  social: ['Social Links', 'Manage your social media profiles'],
  settings: ['Settings', 'Theme, language, data management'],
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
  const renderers = { overview: renderOverview, projects: renderProjects, skills: renderSkills, education: renderEducation, experience: renderExperience, certificates: renderCertificates, testimonials: renderTestimonials, social: renderSocial, settings: renderSettings, profile: loadProfileForm };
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
  `;

  document.getElementById('overviewQuickLinks').innerHTML = `
    ${[
      { icon:'👤', label:'Edit Profile', section:'profile' },
      { icon:'📁', label:'Add Project', section:'projects' },
      { icon:'⚡', label:'Add Skill', section:'skills' },
      { icon:'⭐', label:'Review Testimonials', section:'testimonials' },
      { icon:'🔗', label:'Social Links', section:'social' },
      { icon:'⚙️', label:'Settings', section:'settings' },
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
  { key: 'linkedin', label: 'LinkedIn', icon: '💼', color: '#0a66c2', placeholder: 'https://linkedin.com/in/...' },
  { key: 'github', label: 'GitHub', icon: '🐙', color: '#333', placeholder: 'https://github.com/...' },
  { key: 'facebook', label: 'Facebook', icon: '👤', color: '#1877f2', placeholder: 'https://facebook.com/...' },
  { key: 'telegram', label: 'Telegram', icon: '✈️', color: '#26a5e4', placeholder: 'https://t.me/...' },
  { key: 'tiktok', label: 'TikTok', icon: '🎵', color: '#ff0050', placeholder: 'https://tiktok.com/@...' },
  { key: 'youtube', label: 'YouTube', icon: '▶️', color: '#ff0000', placeholder: 'https://youtube.com/...' },
  { key: 'twitter', label: 'Twitter / X', icon: '𝕏', color: '#1d9bf0', placeholder: 'https://twitter.com/...' },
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
