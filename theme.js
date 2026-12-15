(() => {
  const key = 'craftplug-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let choice;
  function read() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function apply(value) {
    choice = ['light','dark'].includes(value) ? value : null;
    const dark = choice ? choice === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#080e19' : '#f3f7fc';
    const button = document.getElementById('themeSwitch');
    if (button) {
      button.title = dark ? 'تغییر به تم روشن' : 'تغییر به تم تیره';
      button.setAttribute('aria-label', button.title);
    }
  }
  apply(read());
  document.addEventListener('DOMContentLoaded', () => {
    apply(choice);
    document.getElementById('themeSwitch').addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, choice); } catch {}
    });
  });
  system.addEventListener('change', () => apply(choice));
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(read());
  });
  window.addEventListener('pageshow', e => { if (e.persisted) apply(read()); });
})();
