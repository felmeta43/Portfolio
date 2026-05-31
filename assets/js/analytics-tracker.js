/**
 * Analytics Tracker — tracks page visits stored in localStorage
 * Included on every portfolio page
 */
(function () {
  const KEY = 'portfolioAnalytics';

  function getStore() {
    try { return JSON.parse(localStorage.getItem(KEY)) || createStore(); }
    catch { return createStore(); }
  }

  function createStore() {
    return { visits: [], projectViews: {}, totalVisits: 0, uniqueVisits: 0 };
  }

  function save(store) {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {}
  }

  function getCountryFromLang() {
    const lang = (navigator.language || 'en').split('-')[0].toLowerCase();
    const map = {
      am: 'Ethiopia', ti: 'Ethiopia', om: 'Ethiopia', so: 'Somalia',
      en: 'United States', de: 'Germany', fr: 'France', es: 'Spain',
      pt: 'Brazil', zh: 'China', ar: 'Saudi Arabia', ru: 'Russia',
      ja: 'Japan', ko: 'South Korea', hi: 'India', it: 'Italy',
      nl: 'Netherlands', sv: 'Sweden', tr: 'Turkey'
    };
    return map[lang] || 'Other';
  }

  function todayKey() {
    return new Date().toISOString().split('T')[0];
  }

  function trackVisit(page) {
    const store = getStore();
    const today = todayKey();
    const existing = store.visits.find(v => v.date === today);
    if (existing) {
      existing.count++;
      existing.pages = existing.pages || {};
      existing.pages[page] = (existing.pages[page] || 0) + 1;
    } else {
      store.visits.push({
        date: today,
        count: 1,
        country: getCountryFromLang(),
        pages: { [page]: 1 }
      });
    }
    store.totalVisits = (store.totalVisits || 0) + 1;
    // Cap visits array at 90 days
    if (store.visits.length > 90) store.visits = store.visits.slice(-90);
    save(store);
  }

  function trackProjectView(projectId) {
    const store = getStore();
    store.projectViews = store.projectViews || {};
    store.projectViews[projectId] = (store.projectViews[projectId] || 0) + 1;
    save(store);
  }

  function getAnalytics() { return getStore(); }

  // Track current page
  const page = window.location.pathname.split('/').pop() || 'index';
  trackVisit(page);

  // Expose globally
  window.portfolioAnalytics = { trackProjectView, getAnalytics, trackVisit };
})();
