/**
 * Theme manager — Dark / Light mode
 */
(function () {
  const STORAGE_KEY = 'portfolioTheme';
  let _theme = localStorage.getItem(STORAGE_KEY) ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function apply(theme) {
    _theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = theme === 'dark'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    });
    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  }

  function toggle() { apply(_theme === 'dark' ? 'light' : 'dark'); }
  function getTheme() { return _theme; }

  function createToggleButton() {
    const btn = document.createElement('button');
    btn.className = 'theme-toggle-btn';
    btn.title = 'Toggle theme';
    btn.onclick = toggle;
    return btn;
  }

  // Apply immediately to prevent flash
  document.documentElement.setAttribute('data-theme', _theme);

  // Expose globally
  window.themeManager = { apply, toggle, getTheme, createToggleButton };
  window.toggleTheme = toggle;

  document.addEventListener('DOMContentLoaded', () => {
    apply(_theme);
    // Auto-attach to any .theme-toggle-btn already in DOM
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.onclick = toggle;
    });
  });
})();
