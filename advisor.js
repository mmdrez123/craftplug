(() => {
  const api = "https://craftplug-advisor.sonic222390.workers.dev";
  const videos = document.querySelector("#cpVideos");
  if (videos) {
    videos.innerHTML =
      '<h2>تازه‌های آپارات</h2><div></div><a href="https://www.aparat.com/golabicraftt" target="_blank" rel="noopener">همهٔ ویدیوهای کانال ↗</a>';
    const show = (items) => {
      const clips = items
        .filter((v) => /^\w+$/.test(v.id))
        .map((v) => {
          const a = document.createElement("a");
          a.className = "clip";
          a.href = "https://www.aparat.com/v/" + v.id;
          a.target = "_blank";
          a.rel = "noopener";
          a.innerHTML =
            '<img loading="lazy" src="art/craftplug-logo.png" alt="">';
          a.append("▶  " + v.title);
          return a;
        });
      if (clips.length) videos.querySelector("div").replaceChildren(...clips);
    };
    show([{ id: "rmj2w99", title: "تریلر کرفت پلاگ" }]);
    fetch(api + "/videos")
      .then((r) => r.json())
      .then(show)
      .catch(() => {});
  }
  const root = document.querySelector("#craftAI");
  const samples = [
    "سرور بقا برای ۲۰ نفر با اقتصاد و فروشگاه",
    "اسکای بلاک برای ۱۲ نفر با ویس",
    "رول پلی ۴۰ نفره با نقشه و اقتصاد",
  ];
  root.innerHTML = `<bdi>✦ CraftPlug AI</bdi><h2>چه سروری می‌خوای بسازی؟</h2>
<form><label for="cpRequest">سبک بازی، تعداد بازیکن و امکانات سرور جاوا رو بنویس.</label>
<textarea id="cpRequest" required maxlength="360" rows="2" placeholder="${samples[0]}"></textarea>
${["بقا و بازار", "جزیره و ویس", "نقش‌آفرینی"].map((s, i) => '<button type="button" data-sample="' + i + '">' + s + "</button>").join("")}
<small>برای تحلیل، متن به هوش مصنوعی Cloudflare فرستاده می‌شه. رمز یا اطلاعات شخصی ننویس.</small>
<button type="submit">✦ ساخت برنامهٔ نصب</button></form><output aria-live="polite"></output>`;
  const input = root.querySelector("textarea"),
    out = root.querySelector("output"),
    submit = root.querySelector("[type=submit]");
  for (const b of root.querySelectorAll("[data-sample]"))
    b.onclick = () => {
      input.value = samples[b.dataset.sample];
      input.focus();
    };
  const modes = {
    survival: ["بقا", /بقا|سروایول|survival/],
    creative: ["خلاقانه", /خلاق|کریتیو|creative/],
    skyblock: ["اسکای بلاک", /اسکای|skyblock/],
    roleplay: ["نقش‌آفرینی", /رول ?پلی|نقش|roleplay/],
    pvp: ["نبرد", /نبرد|پی وی پی|pvp/],
  };
  const traits = {
    economy: /اقتصاد|پول|economy/,
    shop: /فروشگاه|بازار|شاپ|shop/,
    map: /نقشه|map/,
    voice: /صوتی|ویس|voice/,
    homes: /خانه|هوم|home/,
    anticheat: /ضد ?تقلب|آنتی ?چیت|anticheat/,
    protection: /محافظت|پروتکت|claim/,
  };
  root.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const text = input.value
      .trim()
      .toLowerCase()
      .replace(/[۰-۹٠-٩]/g, (c) => c.charCodeAt(0) % 16)
      .replaceAll("ي", "ی")
      .replaceAll("ك", "ک")
      .replaceAll("‌", " ");
    if (!text) return;
    submit.disabled = true;
    out.textContent = "در حال بررسی درخواست…";
    let ai = null;
    try {
      const r = await fetch(api + "/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: AbortSignal.timeout(12000),
      });
      const v = await r.json();
      if (r.ok && Object.hasOwn(modes, v.mode) && Array.isArray(v.features))
        ai = v;
    } catch {}
    submit.disabled = false;
    const mode =
      Object.keys(modes).find((k) => modes[k][1].test(text)) ||
      ai?.mode ||
      "survival";
    const n = Number(
      text.match(/(\d+)\s*(?:نفر|بازیکن|پلیر|player)/)?.[1] ||
        ai?.players ||
        20,
    );
    if (!Number.isInteger(n) || n < 1 || n > 500) {
      out.textContent = "تعداد بازیکن رو بین ۱ تا ۵۰۰ نفر وارد کن.";
      return;
    }
    const has = (k) =>
      !new RegExp(
        "(?:بدون |نه )(?:" +
          traits[k].source +
          ")|(?:" +
          traits[k].source +
          ") (?:نمی|نباش)",
      ).test(text) &&
      (traits[k].test(text) || ai?.features.includes(k));
    const plugins = [
      [
        "LuckPerms",
        "تنظیم گروه‌ها و دسترسی‌ها",
        "https://luckperms.net/download",
      ],
    ];
    function add(id) {
      const p = additions.find((x) => x.id === id);
      if (p) plugins.push([p.name, p.desc, p.url]);
    }
    const tips = [];
    if (mode === "skyblock") {
      plugins.push([
        "BentoBox + BSkyBlock",
        "ساخت جزیره و چالش‌ها",
        "https://docs.bentobox.world/",
      ]);
      tips.push(
        "افزونهٔ BSkyBlock را در plugins/BentoBox/addons قرار بده و ساخت جزیره را با /is تست کن.",
      );
    }
    if (mode === "creative") add("fastasyncworldedit");
    if (mode === "survival") add("chunky");
    if (mode === "roleplay") add("simplescore");
    if (mode === "pvp" || has("anticheat")) add("grimac");
    if (has("protection") || (mode === "survival" && !/بدون محافظت/.test(text)))
      add("griefprevention");
    if (has("homes")) add("huskhomes");
    if (has("voice")) {
      add("simple-voice-chat");
      tips.push(
        "برای چت صوتی، مود کلاینت هم لازم است. پورت UDP پیش‌فرض ۲۴۴۵۴ را با میزبان بررسی کن.",
      );
    }
    if (has("map")) add("bluemap");
    if (has("economy") || has("shop")) {
      plugins.push(
        [
          "EssentialsX",
          "مدیریت موجودی و انتقال پول",
          "https://essentialsx.net/downloads.html",
        ],
        [
          "Vault",
          "اتصال اقتصاد به فروشگاه",
          "https://www.spigotmc.org/resources/vault.34315/",
        ],
      );
      if (has("shop")) add("quickshop-hikari");
      tips.push(
        "ابتدا EssentialsX و Vault را نصب کن. با /balance اتصال اقتصاد را بررسی کن." +
          (has("shop")
            ? " بعد QuickShop را اضافه کن و با دو حساب آزمایشی یک خرید انجام بده."
            : ""),
      );
    }
    const config = [
      "max-players=" + n,
      "gamemode=" + (mode === "creative" ? "creative" : "survival"),
      "pvp=" + (mode === "pvp" || /با pvp/.test(text)),
      "view-distance=" + (n > 40 ? 6 : 9),
      "simulation-distance=" + (n > 40 ? 4 : 6),
      "online-mode=true",
      "white-list=true",
    ].join("\n");
    const guide = [
      "از دنیا و تنظیمات بکاپ بگیر. نسخهٔ Paper، جاوا و سازگاری هر افزونه را در صفحهٔ سازنده بررسی کن.",
      "سرور آزمایشی را یک بار اجرا کن. پس از بررسی و پذیرش EULA، سرور را متوقف کن و کلیدهای زیر را در server.properties به‌روز کن.",
      "فایل‌های jar سازگار را در plugins قرار بده. سرور را کامل راه‌اندازی کن و گزارش خطاها را بخوان.",
      ...tips,
      "در کنسول با whitelist add NAME بازیکن‌های آزمایشی را اضافه کن. دسترسی گروه‌ها را با LuckPerms تنظیم کن و قبل از عمومی کردن سرور، عملکرد و مصرف منابع را بسنج.",
    ];
    out.innerHTML =
      "<h3>" +
      modes[mode][0] +
      " · " +
      n.toLocaleString("fa-IR") +
      " بازیکن</h3><small>" +
      (ai ? "تحلیل هوش مصنوعی" : "تحلیل محلی با کلیدواژه‌ها") +
      " · مقادیر پیشنهادی برای شروع آزمایشی</small>" +
      plugins
        .map(
          ([name, desc, url]) =>
            '<div><a target="_blank" rel="noopener" href="' +
            url +
            '">' +
            name +
            " ↗</a> · " +
            desc +
            "</div>",
        )
        .join("") +
      "<h3>مراحل نصب</h3>" +
      guide
        .map(
          (s, i) =>
            "<div>" + (i + 1).toLocaleString("fa-IR") + ". " + s + "</div>",
        )
        .join("") +
      "<pre>" +
      config +
      "</pre><button>دریافت راهنما و تنظیمات ↓</button>";
    out.querySelector("button").onclick = () => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob(
          [out.innerText + "\n" + plugins.map((p) => p.join(" — ")).join("\n")],
          { type: "text/plain;charset=utf-8" },
        ),
      );
      link.download = "CraftPlug-" + mode + ".txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    };
  };
})();
