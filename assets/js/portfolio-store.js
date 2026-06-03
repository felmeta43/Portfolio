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
    settings: { theme: 'dark', language: 'en', portfolioUrl: '', activeTemplate: 'developer' },

    branding: {
      companyName: 'NovaTech Solutions',
      companyTagline: 'Building Tomorrow\'s Technology Today',
      companyDesc: 'We are a team of passionate technologists dedicated to building innovative digital solutions that transform businesses.',
      agencyName: 'Luminary Studio',
      agencyTagline: 'We Build Digital Experiences',
      agencyDesc: 'Award-winning creative studio specializing in brand identity, digital design, and immersive web experiences.',
      photographerName: 'Elena Vasquez',
      photographerTagline: 'Capturing Life\'s Most Beautiful Moments',
      photographerBio: 'Award-winning photographer with 10+ years of experience. Specializing in landscapes, portraits, and editorial photography across 40+ countries.',
      freelancerTagline: 'I Help Businesses Grow Online',
      freelancerBio: 'Freelance designer & developer crafting beautiful, functional websites and brand experiences for 5+ years.',
    },

    hero: {
      headline: 'Building Tomorrow\'s Technology Today',
      subheading: 'We craft digital experiences that transform businesses and delight users at every touchpoint.',
      cta1: 'Get Started',
      cta2: 'Learn More',
    },

    services: [
      { id: 'sv1', icon: '🚀', title: 'Web Development', desc: 'Custom web applications built with cutting-edge technologies. Scalable, fast, and secure.', price: 'From $999', color: '#3182ce', features: ['Custom Design', 'Responsive', 'SEO Optimized', 'Fast Performance'] },
      { id: 'sv2', icon: '📱', title: 'Mobile Development', desc: 'Native and cross-platform mobile apps for iOS and Android that users love.', price: 'From $1,999', color: '#6c63ff', features: ['iOS & Android', 'High Performance', 'Offline Support', 'Push Notifications'] },
      { id: 'sv3', icon: '☁️', title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure, DevOps pipelines, and managed services.', price: 'From $499/mo', color: '#22c55e', features: ['AWS / GCP / Azure', 'CI/CD Pipelines', 'Auto-Scaling', '24/7 Monitoring'] },
      { id: 'sv4', icon: '🔒', title: 'Cybersecurity', desc: 'Comprehensive security audits, penetration testing, and compliance solutions.', price: 'From $1,499', color: '#f7971e', features: ['Security Audits', 'Pen Testing', 'Compliance', 'Training'] },
      { id: 'sv5', icon: '🤖', title: 'AI & Machine Learning', desc: 'Intelligent automation and AI-powered solutions tailored to your industry.', price: 'Custom', color: '#a855f7', features: ['NLP / Vision', 'Predictive Analytics', 'Automation', 'Model Training'] },
      { id: 'sv6', icon: '📊', title: 'Data Analytics', desc: 'Turn raw data into actionable business intelligence with custom dashboards.', price: 'From $799', color: '#ec4899', features: ['Custom Dashboards', 'Data Pipelines', 'Reports', 'Real-time Insights'] },
    ],

    team: [
      { id: 'tm1', name: 'Sarah Johnson', role: 'CEO & Co-Founder', bio: 'Visionary leader with 15+ years in enterprise technology. Previously VP Engineering at Salesforce.', photo: null, linkedin: '#', twitter: '#' },
      { id: 'tm2', name: 'Michael Park', role: 'CTO', bio: 'Architecture perfectionist who has scaled systems to millions of users. Ex-Google SRE.', photo: null, linkedin: '#', twitter: '#' },
      { id: 'tm3', name: 'Emma Williams', role: 'Head of Design', bio: 'Award-winning designer with a passion for pixel-perfect interfaces. Led design at Figma.', photo: null, linkedin: '#', twitter: '#' },
      { id: 'tm4', name: 'David Chen', role: 'Lead Developer', bio: 'Full-stack wizard and open source contributor with 200+ GitHub stars on his projects.', photo: null, linkedin: '#', twitter: '#' },
    ],

    gallery: [
      { id: 'gl1', title: 'Mountain Sunrise', category: 'landscape', imageUrl: '', color: 'linear-gradient(135deg, #667eea, #764ba2)' },
      { id: 'gl2', title: 'Urban Life', category: 'street', imageUrl: '', color: 'linear-gradient(135deg, #f093fb, #f5576c)' },
      { id: 'gl3', title: 'Ocean Calm', category: 'landscape', imageUrl: '', color: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'gl4', title: 'Portrait — Maya', category: 'portrait', imageUrl: '', color: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
      { id: 'gl5', title: 'Night City', category: 'street', imageUrl: '', color: 'linear-gradient(135deg, #fa709a, #fee140)' },
      { id: 'gl6', title: 'The Elder', category: 'portrait', imageUrl: '', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
      { id: 'gl7', title: 'Desert Storm', category: 'landscape', imageUrl: '', color: 'linear-gradient(135deg, #ffecd2, #fcb69f)' },
      { id: 'gl8', title: 'Food Art', category: 'food', imageUrl: '', color: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)' },
      { id: 'gl9', title: 'Architecture', category: 'architecture', imageUrl: '', color: 'linear-gradient(135deg, #d4fc79, #96e6a1)' },
    ],

    stats: [
      { id: 'st1', value: '150+', label: 'Projects Completed', icon: '🚀' },
      { id: 'st2', value: '80+', label: 'Happy Clients', icon: '🤝' },
      { id: 'st3', value: '10+', label: 'Years Experience', icon: '📅' },
      { id: 'st4', value: '15+', label: 'Awards Won', icon: '🏆' },
    ],

    faq: [
      { id: 'fq1', question: 'What is your development process?', answer: 'We follow an agile methodology with weekly sprints, daily standups, and continuous delivery. You get a working version of your product every two weeks.' },
      { id: 'fq2', question: 'How long does a typical project take?', answer: 'Timelines depend on scope. A simple website takes 2-4 weeks, while a full web application typically takes 3-6 months. We provide detailed estimates before starting.' },
      { id: 'fq3', question: 'Do you provide ongoing maintenance?', answer: 'Yes! We offer monthly maintenance packages that include bug fixes, security updates, performance monitoring, and content updates.' },
      { id: 'fq4', question: 'What technologies do you work with?', answer: 'We are technology-agnostic. Our core stack includes React, Node.js, PostgreSQL, and AWS, but we also work with Vue, Python, MongoDB, and more.' },
      { id: 'fq5', question: 'Can I see your previous work?', answer: 'Absolutely! Check our portfolio section for case studies. We can also provide references from previous clients upon request.' },
    ],

    work: [
      { id: 'wk1', title: 'E-Commerce Platform', client: 'ShopGlobal', category: 'Web Dev', desc: 'Full-featured e-commerce solution with inventory management, payment processing, and real-time analytics.', color: 'linear-gradient(135deg,#a855f7,#6366f1)', tags: ['React', 'Node.js', 'Stripe', 'PostgreSQL'] },
      { id: 'wk2', title: 'Brand Identity & Website', client: 'StartupX', category: 'Design', desc: 'Complete brand overhaul including logo, color system, typography, and a high-converting landing page.', color: 'linear-gradient(135deg,#ec4899,#f59e0b)', tags: ['Branding', 'UI/UX', 'Webflow', 'Strategy'] },
      { id: 'wk3', title: 'Fitness Mobile App', client: 'FitLife Inc.', category: 'Mobile', desc: 'Cross-platform fitness app with workout tracking, nutrition logging, and social challenges.', color: 'linear-gradient(135deg,#06b6d4,#3b82f6)', tags: ['React Native', 'Firebase', 'Redux'] },
      { id: 'wk4', title: 'SaaS Dashboard', client: 'DataSync', category: 'Web Dev', desc: 'Complex B2B analytics dashboard with real-time data streaming, custom reports, and team collaboration.', color: 'linear-gradient(135deg,#10b981,#059669)', tags: ['Vue.js', 'FastAPI', 'WebSockets', 'Redis'] },
    ],

    pricing: [
      { id: 'pc1', name: 'Starter', price: '$999', period: 'project', desc: 'Perfect for small businesses and personal projects.', features: ['5-Page Website', 'Mobile Responsive', 'Contact Form', 'SEO Basics', '30-Day Support'], featured: false, cta: 'Get Started' },
      { id: 'pc2', name: 'Professional', price: '$2,499', period: 'project', desc: 'The complete solution for growing businesses.', features: ['15-Page Website', 'Custom Design', 'CMS Integration', 'SEO Package', 'Analytics Setup', '3-Month Support'], featured: true, cta: 'Most Popular' },
      { id: 'pc3', name: 'Enterprise', price: 'Custom', period: '', desc: 'Tailored solutions for large organizations.', features: ['Unlimited Pages', 'Custom Features', 'API Integration', 'Priority Support', 'Dedicated Manager', 'SLA Guarantee'], featured: false, cta: 'Contact Us' },
    ],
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
