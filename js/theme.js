(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('habiba-theme');
  const setTheme = theme => {
    root.dataset.theme = theme;
    localStorage.setItem('habiba-theme', theme);
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '☼' : '☾';
  };
  setTheme(saved === 'light' ? 'light' : 'dark');
  toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
})();
