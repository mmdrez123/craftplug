(() => {
  "use strict";
  const nav = document.getElementById("navlinks");
  function addArticlesLink() {
    if (nav && !document.getElementById("cpArticlesNav")) {
      const a = document.createElement("a");
      a.id = "cpArticlesNav";
      a.href = "articles.html";
      a.textContent = "✎ مقاله‌ها";
      nav.append(a);
    }
  }
  function refreshAdminLink() {
    if (!nav) return;
    let isAdmin = false;
    try {
      isAdmin =
        typeof currentUser === "function" && currentUser()?.role === "admin";
    } catch {}
    const current = document.getElementById("cpAdminNav");
    if (isAdmin && !current) {
      const a = document.createElement("a");
      a.id = "cpAdminNav";
      a.href = "dashboard.html#cpOffice";
      a.textContent = "⚙ پنل مدیریت";
      nav.append(a);
    } else if (!isAdmin && current) current.remove();
  }
  refreshAdminLink();
  for (const evt of [
    "cpSigned",
    "cpAccountChanged",
    "cpSessionChecked",
    "storage",
    "focus",
  ])
    window.addEventListener(evt, refreshAdminLink);
  document
    .getElementById("accountLogout")
    ?.addEventListener("click", () => setTimeout(refreshAdminLink, 1200));
  addArticlesLink();
})();
