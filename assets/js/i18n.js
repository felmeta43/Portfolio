/**
 * i18n — Multi-language support
 * Supports: English (en), Amharic (am), Afaan Oromo (om)
 */
const TRANSLATIONS = {
  en: {
    // Nav
    'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects',
    'nav.contact': 'Contact', 'nav.resume': 'Resume', 'nav.education': 'Education',
    'nav.experience': 'Experience', 'nav.testimonials': 'Testimonials',
    // Hero
    'hero.greeting': "Hello, I'm", 'hero.available': 'Available for work',
    'hero.cta.work': 'View My Work', 'hero.cta.contact': 'Get In Touch',
    // Sections
    'section.about': 'About Me', 'section.skills': 'Skills & Technologies',
    'section.projects': 'Featured Projects', 'section.contact': 'Get In Touch',
    'section.education': 'Education', 'section.experience': 'Experience',
    'section.certificates': 'Certificates', 'section.testimonials': 'What People Say',
    // Buttons
    'btn.download_cv': 'Download CV', 'btn.view_all': 'View All',
    'btn.send_message': 'Send Message', 'btn.hire_me': 'Hire Me',
    'btn.live_demo': 'Live Demo', 'btn.view_code': 'View Code',
    'btn.leave_testimonial': 'Leave a Testimonial', 'btn.submit': 'Submit',
    'btn.view_portfolio': 'View Portfolio', 'btn.get_qr': 'Get QR Code',
    'btn.build_resume': 'Build Resume', 'btn.view_analytics': 'View Analytics',
    // Forms
    'form.name': 'Your Name', 'form.email': 'Email Address',
    'form.subject': 'Subject', 'form.message': 'Your Message',
    'form.rating': 'Rating', 'form.role': 'Your Role / Title',
    'form.company': 'Company (optional)',
    // Theme
    'theme.dark': 'Dark Mode', 'theme.light': 'Light Mode',
    // About labels
    'about.location': 'Location', 'about.education': 'Education',
    'about.experience': 'Experience', 'about.email': 'Email',
    // Misc
    'misc.featured': 'Featured', 'misc.present': 'Present',
    'misc.all_rights': 'All rights reserved.',
    'misc.no_projects': 'No projects yet. Add some in the dashboard!',
    'misc.no_skills': 'No skills yet.',
    'misc.pending': 'pending approval',
    'misc.years_exp': 'Years Exp.',
    'misc.projects_done': 'Projects Done',
    'misc.happy_clients': 'Happy Clients',
    'misc.github_stars': 'GitHub Stars',
    // Languages
    'lang.en': 'English', 'lang.am': 'አማርኛ', 'lang.om': 'Afaan Oromo',
  },

  am: {
    // Nav
    'nav.about': 'ስለ እኔ', 'nav.skills': 'ክህሎቶች', 'nav.projects': 'ፕሮጀክቶች',
    'nav.contact': 'ያግኙኝ', 'nav.resume': 'ሲቪ', 'nav.education': 'ትምህርት',
    'nav.experience': 'ልምድ', 'nav.testimonials': 'አስተያየቶች',
    // Hero
    'hero.greeting': 'ሰላም፣ እኔ ነኝ', 'hero.available': 'ለሥራ ዝግጁ ነኝ',
    'hero.cta.work': 'ሥራዎቼን ይመልከቱ', 'hero.cta.contact': 'ያግኙኝ',
    // Sections
    'section.about': 'ስለ እኔ', 'section.skills': 'ክህሎቶችና ቴክኖሎጂ',
    'section.projects': 'ዋና ፕሮጀክቶቼ', 'section.contact': 'ያግኙኝ',
    'section.education': 'ትምህርት', 'section.experience': 'የሥራ ልምድ',
    'section.certificates': 'ሰርቲፊኬቶች', 'section.testimonials': 'የደንበኞች አስተያየት',
    // Buttons
    'btn.download_cv': 'ሲቪ አውርዱ', 'btn.view_all': 'ሁሉንም ይመልከቱ',
    'btn.send_message': 'መልዕክት ላኩ', 'btn.hire_me': 'ቀጥሩኝ',
    'btn.live_demo': 'ቀጥታ ሙከራ', 'btn.view_code': 'ኮድ ይመልከቱ',
    'btn.leave_testimonial': 'አስተያየት ይስጡ', 'btn.submit': 'አስገቡ',
    'btn.view_portfolio': 'ፖርትፎሊዮ ይመልከቱ', 'btn.get_qr': 'QR ኮድ ያግኙ',
    'btn.build_resume': 'ሲቪ ይፍጠሩ', 'btn.view_analytics': 'ስታቲስቲክስ ይመልከቱ',
    // Forms
    'form.name': 'ስምዎ', 'form.email': 'ኢሜል አድራሻ',
    'form.subject': 'ርዕሰ ጉዳይ', 'form.message': 'መልዕክትዎ',
    'form.rating': 'ደረጃ', 'form.role': 'ሙያዎ / ማዕረግዎ',
    'form.company': 'ድርጅት (አማራጭ)',
    // Theme
    'theme.dark': 'ጨለማ ሁነታ', 'theme.light': 'ብርሃን ሁነታ',
    // About labels
    'about.location': 'አድራሻ', 'about.education': 'ትምህርት',
    'about.experience': 'ልምድ', 'about.email': 'ኢሜል',
    // Misc
    'misc.featured': 'ዋና', 'misc.present': 'አሁን',
    'misc.all_rights': 'መብቱ በህግ የተጠበቀ ነው።',
    'misc.no_projects': 'ፕሮጀክት የለም። ዳሽቦርዱ ላይ ይጨምሩ!',
    'misc.no_skills': 'ክህሎቶች አልተጨመሩም።',
    'misc.pending': 'ማረጋገጫ በመጠባበቅ ላይ',
    'misc.years_exp': 'ዓመት ልምድ',
    'misc.projects_done': 'የተጠናቀቁ ፕሮጀክቶች',
    'misc.happy_clients': 'ደስተኛ ደንበኞች',
    'misc.github_stars': 'የ GitHub ኮከቦች',
    // Languages
    'lang.en': 'English', 'lang.am': 'አማርኛ', 'lang.om': 'Afaan Oromo',
  },

  om: {
    // Nav
    'nav.about': "Waa'ee Koo", 'nav.skills': 'Dandeettii', 'nav.projects': 'Pirojektoota',
    'nav.contact': 'Na Qunnamaa', 'nav.resume': 'CV', 'nav.education': 'Barnootaa',
    'nav.experience': 'Muuxannoo', 'nav.testimonials': 'Ragaalee',
    // Hero
    'hero.greeting': 'Akkam, ani', 'hero.available': "Hojii fudhachuuf qophaa'aa",
    'hero.cta.work': 'Hojii Koo Ilaali', 'hero.cta.contact': 'Na Qunnamaa',
    // Sections
    'section.about': "Waa'ee Koo", 'section.skills': 'Dandeettii fi Teeknoolojii',
    'section.projects': 'Pirojektiiwwan Filatamoo', 'section.contact': 'Na Qunnamaa',
    'section.education': 'Barnootaa', 'section.experience': 'Muuxannoo Hojii',
    'section.certificates': 'Saartifikeetti', 'section.testimonials': 'Yaada Maamiltoota',
    // Buttons
    'btn.download_cv': 'CV Buufadhu', 'btn.view_all': 'Hunda Ilaali',
    'btn.send_message': 'Ergaa Ergi', 'btn.hire_me': 'Na Ramadi',
    'btn.live_demo': 'Demo Ilaali', 'btn.view_code': 'Koodii Ilaali',
    'btn.leave_testimonial': 'Yaada Kee Kenni', 'btn.submit': 'Galchi',
    'btn.view_portfolio': 'Portfolioo Ilaali', 'btn.get_qr': 'QR Koodii Argadhu',
    'btn.build_resume': 'CV Ijaaruu', 'btn.view_analytics': 'Ibsa Daawwannaa',
    // Forms
    'form.name': 'Maqaa Kee', 'form.email': 'Teessoo Email',
    'form.subject': 'Mata-duree', 'form.message': 'Ergaa Kee',
    'form.rating': 'Sadarkaa', 'form.role': 'Gahee / Tajaajila Kee',
    'form.company': 'Dhaabbata (dirqama miti)',
    // Theme
    'theme.dark': 'Haalli Dukkana', 'theme.light': 'Haalli Ifaa',
    // About labels
    'about.location': 'Teessoo', 'about.education': 'Barnootaa',
    'about.experience': 'Muuxannoo', 'about.email': 'Email',
    // Misc
    'misc.featured': 'Filatamaata', 'misc.present': 'Ammaatti',
    'misc.all_rights': 'Mirgi kan eegame.',
    'misc.no_projects': 'Pirojektii hin jiru. Daashboorditti ida\'i!',
    'misc.no_skills': 'Dandeettii hin jiru.',
    'misc.pending': 'mirkaneessaa eegaa',
    'misc.years_exp': "Wagg. Muux.",
    'misc.projects_done': 'Pirojektii Xumuraman',
    'misc.happy_clients': 'Maamiltoota Gammadan',
    'misc.github_stars': 'Urjii GitHub',
    // Languages
    'lang.en': 'English', 'lang.am': 'አማርኛ', 'lang.om': 'Afaan Oromo',
  }
};

let _currentLang = localStorage.getItem('portfolioLang') || 'en';

function t(key) {
  return (TRANSLATIONS[_currentLang] || {})[key] || TRANSLATIONS.en[key] || key;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  _currentLang = lang;
  localStorage.setItem('portfolioLang', lang);
  applyTranslations();
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function getCurrentLang() { return _currentLang; }

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === _currentLang);
  });
  document.documentElement.lang = _currentLang;
}

function injectLanguageSwitcher(container) {
  const wrap = document.createElement('div');
  wrap.className = 'lang-switcher';
  wrap.innerHTML = `
    <button class="lang-btn${_currentLang==='en'?' active':''}" data-lang="en" onclick="setLanguage('en')">EN</button>
    <button class="lang-btn${_currentLang==='am'?' active':''}" data-lang="am" onclick="setLanguage('am')">አማ</button>
    <button class="lang-btn${_currentLang==='om'?' active':''}" data-lang="om" onclick="setLanguage('om')">OM</button>
  `;
  if (container) container.appendChild(wrap);
  return wrap;
}

document.addEventListener('DOMContentLoaded', applyTranslations);
