/**
 * PortfolioStore — central localStorage data manager
 * All dashboard data lives here
 */
const PortfolioStore = (() => {
  const KEY = 'portfolioData';

  const DEFAULTS = {
    auth: { username: 'admin', password: 'admin2024' },
    profile: {
      name: 'Alex Chen',
      title: 'Full-Stack Developer',
      bio: 'I build exceptional digital experiences — from scalable backend APIs to pixel-perfect UIs. Passionate about clean code, performance, and developer experience.',
      email: 'alex@example.com',
      phone: '+1 (555) 000-0000',
      location: 'San Francisco, CA',
      website: '',
      photo: null,
      resumeUrl: ''
    },
    social: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      facebook: '',
      telegram: '',
      tiktok: '',
      youtube: '',
      twitter: 'https://twitter.com'
    },
    projects: [
      { id: 'p1', title: 'CloudFlow Dashboard', desc: 'Real-time analytics platform for monitoring cloud infrastructure. Processes 1M+ events/day.', tech: ['React', 'Node.js', 'WebSocket', 'PostgreSQL'], github: '#', demo: '#', featured: true, order: 0 },
      { id: 'p2', title: 'OpenAuth SDK', desc: 'Open-source authentication library supporting OAuth 2.0, SAML, and magic links. 2.3k GitHub stars.', tech: ['TypeScript', 'OAuth 2.0', 'JWT'], github: '#', demo: '', featured: false, order: 1 },
      { id: 'p3', title: 'AI Content Scheduler', desc: 'SaaS platform using GPT-4 to generate, schedule, and publish social media content.', tech: ['Next.js', 'OpenAI', 'Prisma', 'Stripe'], github: '#', demo: '#', featured: true, order: 2 },
    ],
    skills: [
      { id: 's1', name: 'React / Next.js', category: 'Frontend', pct: 95 },
      { id: 's2', name: 'TypeScript', category: 'Frontend', pct: 90 },
      { id: 's3', name: 'CSS / Tailwind', category: 'Frontend', pct: 88 },
      { id: 's4', name: 'Node.js / Express', category: 'Backend', pct: 92 },
      { id: 's5', name: 'PostgreSQL', category: 'Backend', pct: 85 },
      { id: 's6', name: 'AWS', category: 'Cloud & DevOps', pct: 88 },
      { id: 's7', name: 'Docker / K8s', category: 'Cloud & DevOps', pct: 83 },
    ],
    education: [
      { id: 'e1', degree: 'B.S. Computer Science', institution: 'UC Berkeley', year: '2018', gpa: '3.8', description: 'Graduated with honors. Focus on distributed systems and human-computer interaction.' }
    ],
    experience: [
      { id: 'x1', role: 'Senior Full-Stack Engineer', company: 'Stripe', duration: '2021 – Present', current: true, description: 'Lead engineer on the dashboard team. Built real-time analytics features used by 500k+ merchants.' },
      { id: 'x2', role: 'Software Engineer', company: 'Airbnb', duration: '2018 – 2021', current: false, description: 'Worked on the search infrastructure team. Improved search latency by 40%.' },
    ],
    certificates: [
      { id: 'c1', name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: '2022', credentialUrl: '#' },
      { id: 'c2', name: 'Google Cloud Professional', issuer: 'Google', date: '2023', credentialUrl: '#' },
    ],
    settings: { theme: 'dark', language: 'en', portfolioUrl: window.location.origin + '/developer/index.html' }
  };

  function get() {
    try { return JSON.parse(localStorage.getItem(KEY)) || DEFAULTS; }
    catch { return DEFAULTS; }
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.error('Store save failed', e); }
  }

  function update(fn) { const d = get(); fn(d); save(d); return d; }

  function reset() { localStorage.removeItem(KEY); }

  // CRUD helpers
  function addItem(section, item) {
    return update(d => {
      item.id = section[0] + Date.now();
      d[section] = d[section] || [];
      d[section].push(item);
    });
  }

  function updateItem(section, id, patch) {
    return update(d => {
      const idx = d[section].findIndex(i => i.id === id);
      if (idx > -1) Object.assign(d[section][idx], patch);
    });
  }

  function deleteItem(section, id) {
    return update(d => { d[section] = d[section].filter(i => i.id !== id); });
  }

  return { get, save, update, reset, addItem, updateItem, deleteItem, DEFAULTS };
})();

// Testimonials store (separate key)
const TestimonialsStore = (() => {
  const KEY = 'portfolioTestimonials';

  const SAMPLE = [
    { id: 't1', name: 'Sarah Chen', role: 'Product Manager', company: 'Airbnb', message: 'Alex delivered the project ahead of schedule with exceptional quality. Their attention to detail and communication skills are outstanding.', rating: 5, approved: true, date: '2024-01-15' },
    { id: 't2', name: 'Marcus Johnson', role: 'CTO', company: 'TechStart', message: 'Working with Alex was a pleasure. They understood our requirements perfectly and the code quality was top-notch.', rating: 5, approved: true, date: '2024-02-20' },
  ];

  function get() {
    try { return JSON.parse(localStorage.getItem(KEY)) || SAMPLE; }
    catch { return SAMPLE; }
  }

  function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }

  function add(item) {
    const data = get();
    item.id = 't' + Date.now();
    item.approved = false;
    item.date = new Date().toISOString().split('T')[0];
    data.push(item);
    save(data);
    return item;
  }

  function approve(id) {
    const data = get();
    const item = data.find(t => t.id === id);
    if (item) { item.approved = true; save(data); }
  }

  function reject(id) {
    const data = get().filter(t => t.id !== id);
    save(data);
  }

  function getApproved() { return get().filter(t => t.approved); }
  function getPending() { return get().filter(t => !t.approved); }

  return { get, add, approve, reject, getApproved, getPending };
})();
