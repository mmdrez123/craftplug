(() => {
  const key = "craftplug-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let choice;
  function read() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }
  function apply(value) {
    choice = ["light", "dark", "nether", "end"].includes(value) ? value : null;
    const dark = choice ? choice !== "light" : system.matches;
    root.dataset.realm = choice || (dark ? "dark" : "light");
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark
      ? "#080e19"
      : "#f3f7fc";
    const button = document.getElementById("themeSwitch");
    if (button) {
      button.value = root.dataset.realm;
    }
  }
  apply(read());
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeSwitch");
    if (!toggle) return;
    const menu = document.createElement("select");
    menu.id = "themeSwitch";
    menu.setAttribute("aria-label", "انتخاب تم");
    menu.innerHTML =
      '<option value="light">☀ روز</option><option value="dark">☾ شب</option><option value="nether">🔥 ندر</option><option value="end">✦ اند</option>';
    toggle.replaceWith(menu);
    apply(choice);
    menu.onchange = () => {
      apply(menu.value);
      try {
        localStorage.setItem(key, choice);
      } catch {}
    };
  });
  system.addEventListener("change", () => apply(choice));
  window.addEventListener("storage", (e) => {
    if (e.key === key || e.key === null) apply(read());
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) apply(read());
  });
})();
