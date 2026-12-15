(() => {
  const key = 'craftplug-theme';
  const root = document.documentElement;
  const read = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  let choice = read();
  if (!['light', 'dark'].includes(choice)) choice = 'light';

  function apply(value) {
    choice = ['light', 'dark'].includes(value) ? value : 'light';
    const dark = choice === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#080e19' : '#f4f8ff';

    const button = document.getElementById('themeSwitch');
    if (button) {
      button.title = dark ? 'تغییر به تم روشن' : 'تغییر به تم تیره';
      button.setAttribute('aria-label', button.title);
    }
  }

  apply(choice);

  document.addEventListener('DOMContentLoaded', () => {
    apply(choice);
    const button = document.getElementById('themeSwitch');
    if (!button) return;
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, choice); } catch {}
    });
  });

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      const stored = read();
      apply(['light', 'dark'].includes(stored) ? stored : 'light');
    }
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      const stored = read();
      apply(['light', 'dark'].includes(stored) ? stored : 'light');
    }
  });
})();