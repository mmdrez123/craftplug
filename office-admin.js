window.cpOpenOffice = ({ call, originals, labels, states, order }) => {
  const root = $("cpOffice"),
    token = accountToken;
  const tabs = [
    "نمای کلی",
    "مقالات و توضیحات پلاگین‌ها",
    "محصولات",
    "تصاویر و متن‌ها",
    "چیدمان خانه",
    "کاربران",
    "سفارش‌ها",
    "امتیاز و رتبه",
    "پشتیبانی",
    "تنظیمات سایت",
  ];
  let tab = 0,
    model,
    products,
    locked = false;
  const safe = (x) => esc(x ?? "");
  const button = (title, act, value = "") =>
    '<button type="button" data-do="' +
    act +
    '" data-value="' +
    safe(value) +
    '">' +
    title +
    "</button>";
  const field = (title, key, value = "", type = "text", rules = "") =>
    "<label>" +
    title +
    (type === "area"
      ? '<textarea rows="5" name="' +
        key +
        '" ' +
        rules +
        ">" +
        safe(value) +
        "</textarea>"
      : '<input type="' +
        type +
        '" name="' +
        key +
        '" value="' +
        safe(value) +
        '" ' +
        rules +
        ">") +
    "</label>";
  const select = (title, key, options, value) =>
    "<label>" +
    title +
    '<select name="' +
    key +
    '">' +
    Object.entries(options)
      .map(
        ([v, t]) =>
          '<option value="' +
          safe(v) +
          '" ' +
          (value === v ? "selected" : "") +
          ">" +
          safe(t) +
          "</option>",
      )
      .join("") +
    "</select></label>";
  const file = (name, key, v) =>
    "<label>" +
    name +
    (v
      ? '<img src="' +
        safe(v) +
        '" width="100" alt=""><span><input type="checkbox" name="clear' +
        key +
        '"> حذف تصویر</span>'
      : "") +
    '<input type="file" name="' +
    key +
    '" accept="image/png,image/jpeg,image/webp"></label>';
  const form = (action, body, id = "") =>
    '<form data-event="' +
    action +
    '" data-id="' +
    safe(id) +
    '">' +
    body +
    '<button class="cpSave">ذخیره تغییرات</button></form>';
  root.hidden = false;
  if (!document.getElementById("officeSkin")){
    const css=document.createElement("style");css.id="officeSkin";
    css.textContent=`
    #cpOffice{display:grid;grid-template-columns:230px minmax(0,1fr);gap:10px 24px;align-items:start;padding-block:36px 64px;scroll-margin-top:94px}
    #cpOffice .cpAdminTitle{grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:18px}
    #cpOffice .cpAdminTitle h2{margin:0;font-size:26px}
    #cpTabs{grid-row:2/5;display:grid;gap:4px;padding:8px;border:1px solid var(--line);border-radius:20px;background:var(--panel);position:sticky;top:100px;max-height:calc(100vh - 120px);overflow:auto}
    #cpOffice #cpTabs button{display:flex;align-items:center;text-align:right;gap:10px;border:0;border-radius:12px;padding:12px;font-weight:600;line-height:1.55}
    #cpTabs button:not([aria-pressed=true]):not(:hover){background:transparent}
    #cpOffice #cpView{grid-column:2;min-width:0;overflow-wrap:anywhere}
    #cpOffice #cpReport{margin:0;color:var(--shine,var(--lime));min-height:16px}
    #cpView .cpTiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    #cpOffice #cpView .cpTiles button{display:grid;text-align:right;place-items:start;gap:12px;border-radius:18px;padding:22px;margin:0}
    #cpView .cpTiles strong{font:800 36px Vazirmatn,Tahoma,sans-serif}
    #cpOffice #cpView .cpLine{padding:16px;overflow-wrap:anywhere}
    #cpView [data-do=remove]{color:#e0455b}
    #cpOffice #cpFind{margin:12px 0}
    #cpOffice form{min-width:0}
    .officePreview{text-align:center;border-radius:18px;padding:24px;background:radial-gradient(ellipse at 50% 30%,var(--mist),transparent),var(--bg);overflow-wrap:anywhere}
    .officePreview strong{font-size:clamp(24px,4vw,48px)}
    @media(max-width:780px){#cpOffice{display:block}#cpTabs{position:static;display:flex;flex-wrap:nowrap;overflow-x:auto}#cpTabs button{white-space:nowrap}#cpOffice #cpView .cpTiles button{padding:12px}}
    `;
    document.head.append(css);
  }
  if(location.hash==="#cpOffice")requestAnimationFrame(()=>root.scrollIntoView());
  root.innerHTML =
    '<div class="cpAdminTitle"><h2>مدیریت کرفت پلاگ</h2>' +
    button("به‌روزرسانی", "refresh") +
    '</div><div id="cpTabs"></div><p role="status" id="cpReport"></p><div id="cpView"></div>';
  const view = $("cpView"),
    note = $("cpReport");
  const row = (body, buttons = "") =>
    '<div class="cpLine">' +
    body +
    '<div class="cpBtns">' +
    buttons +
    "</div></div>";
  const layout = () => model.cfg.layout || Object.keys(labels);
  const filterBox = () =>
    '<input type="search" id="cpFind" placeholder="جست‌وجو در فهرست" aria-label="جست‌وجو">';
  function show() {
    const { cfg, stories, users, orders } = model;
    $("cpTabs").innerHTML = tabs.map((t, i) => button((window.cpIcon?.(["grid","book","cube","layers","home","user","bag","star","chat","tools"][i])||"")+t, "tab", i)).join("");
    $("cpTabs").children[tab].setAttribute("aria-pressed", "true");
    const plugins = products.filter((p) => p.kind === "plugin");
    const list = tab === 1 ? stories : products;
    const section = tab === 1 ? "مقاله" : "محصول";
    if (tab === 0)
      view.innerHTML =
        '<div class="cpTiles">' +
        [
          [1, stories.length + plugins.length],
          [2, products.length],
          [5, users.length],
          [6, orders.length],
        ]
          .map(([i, n]) => button("<span>"+tabs[i]+"</span><strong>"+fa(n)+"</strong>", "tab", i))
          .join("") +
        '</div><p>برای مشاهدهٔ تغییرات عمومی، صفحهٔ اصلی را پس از ذخیره باز کنید.</p><a href="index.html" target="_blank" rel="noopener">مشاهدهٔ سایت ↗</a>';
    if (tab === 1 || tab === 2)
      view.innerHTML =
        button("＋ افزودن " + section, "edit") +
        filterBox() +
        (tab === 1
          ? "<h3>توضیحات پلاگین‌ها</h3>" +
            plugins
              .map((p) =>
                row(
                  "<strong>" +
                    safe(p.title) +
                    "</strong> · " +
                    (p.status === "published" ? "منتشر شده" : "پیش‌نویس"),
                  button("ویرایش توضیحات", "describe", p.id),
                ),
              )
              .join("") +
            "<h3>مقالات مستقل</h3>"
          : "") +
        list
          .map((p) =>
            row(
              "<strong>" +
                safe(p.title) +
                "</strong> · " +
                (p.status === "published" ? "منتشر شده" : "پیش‌نویس") +
                (tab === 2 ? " · " + fa(p.price) + " تومان" : ""),
              button("ویرایش", "edit", p.id) + button("حذف", "remove", p.id),
            ),
          )
          .join("");
    if (tab === 3)
      view.innerHTML = form(
        "settings",
        file("تصویر اصلی صفحهٔ نخست", "banner", cfg.banner) +
          file("نشان سایت", "logo", cfg.logo) +
          field("عنوان اصلی", "headline", cfg.headline) +
          field("متن معرفی", "description", cfg.description, "area") +
          field("اعلان سراسری", "notice", cfg.notice) +
          field("توضیح پایین صفحه", "footer", cfg.footer) +
          "<small>برای بازگرداندن متن پیش‌فرض، فیلد را خالی بگذارید. تصاویر به صورت JPEG ذخیره می‌شوند.</small>",
      );
    if(tab===3){
      const f=view.querySelector("form"),preview=document.createElement("div");
      preview.className="officePreview";
      preview.innerHTML="<small>پیش‌نمایش متن صفحهٔ اصلی</small><div><strong></strong><p></p></div>";
      f.prepend(preview);
      const update=()=>{
        preview.querySelector("strong").textContent=f.elements.headline.value||"CRAFTPLUG";
        preview.querySelector("p").textContent=f.elements.description.value||"پلاگین و ریسورس‌پک ماینکرفت جاوا";
      };
      f.addEventListener("input",update);update();
    }
    if (tab === 4)
      view.innerHTML =
        "<p>با هر جابه‌جایی، ترتیب جدید ذخیره می‌شود. بخش‌های فاقد محتوا پس از انتشار نمایش داده می‌شوند.</p>" +
        layout()
          .map((k, i) =>
            row(
              labels[k],
              (i ? button("↑ بالاتر", "up", i) : "") +
                (i < layout().length - 1
                  ? button("↓ پایین‌تر", "down", i)
                  : ""),
            ),
          )
          .join("");
    if (tab === 5)
      view.innerHTML =
        filterBox() +
        users
          .map((u) =>
            row(
              "<strong>" +
                safe(u.username) +
                "</strong> · " +
                safe(u.email) +
                " · " +
                (u.role === "admin" ? "مدیر" : u.agent ? "پشتیبان" : "کاربر") +
                " · " +
                safe(u.created_at),
              u.role === "admin"
                ? ""
                : button(
                    u.agent ? "لغو پشتیبانی" : "اعطای پشتیبانی",
                    "agent",
                    u.id,
                  ) + button("خروج از تمام دستگاه‌ها", "sessions", u.id),
            ),
          )
          .join("");
    if (tab === 6)
      view.innerHTML = orders.length
        ? filterBox() +
          orders
            .map((o) =>
              row(
                safe(o.username) + order(o),
                o.state === "paid"
                  ? ""
                  : form(
                      "order",
                      select(
                        "وضعیت سفارش",
                        "state",
                        {
                          requested: states.requested,
                          pending: states.pending,
                          cancelled: states.cancelled,
                        },
                        o.state,
                      ),
                      o.id,
                    ),
              ),
            )
            .join("")
        : "هنوز سفارشی ثبت نشده است.";
    if (tab === 7)
      view.innerHTML =
        "<p>رتبه‌بندی براساس امتیاز حساب‌هاست. ۵۰ نفر اول با امتیاز مثبت و نمایش فعال در صفحهٔ نخست دیده می‌شوند.</p>" +
        filterBox() +
        [...users]
          .sort((a, b) => b.xp - a.xp)
          .map((u) =>
            row(
              "<strong>" + safe(u.username) + "</strong> · " + safe(u.email),
              form(
                "score",
                field(
                  "امتیاز",
                  "xp",
                  u.xp,
                  "number",
                  "required min=0 max=100000000",
                ) +
                  select(
                    "نمایش در جدول",
                    "visible",
                    { yes: "نمایش", no: "مخفی" },
                    u.visible ? "yes" : "no",
                  ),
                u.id,
              ),
            ),
          )
          .join("");
    if (tab === 8)
      view.innerHTML =
        "<h3>مرکز پشتیبانی</h3><p>مشاهده و پاسخ به درخواست‌ها، ارجاع به پشتیبان و تغییر وضعیت پیام‌ها.</p>" +
        button("باز کردن صندوق پشتیبانی", "desk");
    if (tab === 9)
      view.innerHTML = form(
        "settings",
        field("نام سایت", "name", cfg.name) +
          field("نشانی کانال ایتا", "channel", cfg.channel, "url") +
          field("نشانی پشتیبانی", "support", cfg.support, "url") +
          "<small>نشانی‌ها باید با https:// شروع شوند. فیلد خالی تنظیم پیش‌فرض را برمی‌گرداند.</small>",
      );
  }
  function edit(id) {
    const product = tab === 2;
    const p =
      (product ? products : model.stories).find((x) => x.id === id) || {};
    view.innerHTML =
      button("بازگشت به فهرست", "back") +
      form(
        product ? "product" : "article",
        field("عنوان", "title", p.title, "text", "required maxlength=140") +
          field(
            product ? "توضیحات" : "متن مقاله",
            "description",
            p.description,
            "area",
            "required maxlength=" + (product ? 2000 : 18000),
          ) +
          (product
            ? select(
                "نوع",
                "kind",
                { plugin: "پلاگین", pack: "ریسورس‌پک" },
                p.kind,
              ) +
              field(
                "قیمت به تومان · صفر برای رایگان",
                "price",
                p.price ?? 0,
                "number",
                "min=0 max=1000000000 required",
              ) +
              field("نشانی منبع محصول رایگان", "link", p.link, "url")
            : "") +
          file("تصویر", "image", p.image) +
          select(
            "وضعیت",
            "status",
            { draft: "پیش‌نویس", published: "انتشار عمومی" },
            p.status,
          ),
        id,
      );
    view.querySelector("input").focus();
  }
  async function refresh() {
    const fresh = await call("/admin");
    if (accountToken !== token || !root.contains(view)) return;
    model = fresh;
    const map = new Map(originals.map((p) => [p.id, p]));
    for (const p of model.goods) map.set(p.id, { ...map.get(p.id), ...p });
    products = [...map.values()].filter(
      (p) => p.status !== "deleted" && p.status !== "archived",
    );
    show();
  }
  async function task(fn) {
    if (locked || token !== accountToken) return;
    locked = true;
    note.textContent = "در حال پردازش…";
    root.setAttribute("aria-busy", "true");
    try {
      await fn();
      note.textContent = "";
    } catch (e) {
      note.textContent = e.message;
    } finally {
      locked = false;
      root.removeAttribute("aria-busy");
    }
  }
  async function save(body) {
    await call("/admin", body);
    await refresh();
    setTimeout(() => {
      if (!locked) note.textContent = "تغییرات ذخیره شد.";
    }, 0);
  }
  root.oninput = (e) => {
    if (e.target.id !== "cpFind") return;
    for (const el of view.querySelectorAll(":scope > .cpLine"))
      el.hidden = !searchKey(el.textContent).includes(
        searchKey(e.target.value),
      );
  };
  root.onclick = (e) => {
    const b = e.target.closest("button[data-do]");
    if (!b || locked || (!model && b.dataset.do !== "refresh")) return;
    const { do: act, value: id } = b.dataset;
    note.textContent = "";
    if (act === "tab") {
      tab = +id;
      show();
    }
    if (act === "refresh") task(refresh);
    if (act === "back") show();
    if (act === "describe") {
      const p = products.find((x) => x.id === id);
      view.innerHTML =
        button("بازگشت به فهرست", "back") +
        "<h3>" +
        safe(p.title) +
        "</h3><p>این متن در مشخصات پلاگین و صفحهٔ مقاله‌ها نمایش داده می‌شود. وضعیت انتشار از بخش محصولات تنظیم می‌شود.</p>" +
        form(
          "product",
          field(
            "متن مقاله و توضیحات پلاگین",
            "description",
            p.description,
            "area",
            "required maxlength=2000",
          ),
          id,
        );
      view.querySelector("textarea").focus();
    }
    if (act === "edit") edit(id);
    if (act === "desk") document.querySelector("[data-cphelp]").click();
    if (act === "up" || act === "down") {
      const keys = layout().slice(),
        i = +id,
        j = i + (act === "up" ? -1 : 1);
      [keys[i], keys[j]] = [keys[j], keys[i]];
      task(() =>
        save({ ...model.cfg, id: "site", action: "settings", layout: keys }),
      );
    }
    if (act === "remove") {
      const item = (tab === 1 ? model.stories : products).find(
        (p) => p.id === id,
      );
      if (confirm("«" + item.title + "» حذف شود؟"))
        task(() =>
          save({
            ...item,
            action: tab === 1 ? "article" : "product",
            remove: true,
          }),
        );
    }
    if (act === "agent" || act === "sessions") {
      const user = model.users.find((u) => u.id === id);
      if (confirm(b.textContent + " برای " + user.username + "؟"))
        task(() => save({ action: act, id, agent: !user.agent }));
    }
  };
  root.onsubmit = (e) => {
    e.preventDefault();
    const form = e.target,
      { event: action, id } = form.dataset;
    task(async () => {
      const row =
        action === "settings"
          ? { ...model.cfg, layout: layout() }
          : action === "article"
            ? model.stories.find((x) => x.id === id)
            : action === "product"
              ? products.find((x) => x.id === id)
              : {};
      const payload = {
        ...row,
        action,
        id: action === "settings" ? "site" : id || crypto.randomUUID(),
      };
      for (const [k, v] of new FormData(form)) {
        if (k.startsWith("clear")) {
          payload[k.slice(5)] = "";
          continue;
        }
        if (v instanceof File) {
          if (!v.size) continue;
          if (v.size > 8000000)
            throw Error("تصویر باید کمتر از ۸ مگابایت باشد.");
          const img = await createImageBitmap(v),
            canvas = document.createElement("canvas"),
            scale = Math.min(1, 1400 / Math.max(img.width, img.height));
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const c = canvas.getContext("2d");
          c.fillStyle = "#fff";
          c.fillRect(0, 0, canvas.width, canvas.height);
          c.drawImage(img, 0, 0, canvas.width, canvas.height);
          img.close();
          const jpg = await new Promise((resolve) =>
            canvas.toBlob(resolve, "image/jpeg", 0.84),
          );
          if (!jpg || jpg.size > 800000)
            throw Error("تصویر کوچک‌تری انتخاب کنید.");
          payload[k] = (await call("/admin/media", jpg)).url;
        } else
          payload[k] = ["price", "xp"].includes(k)
            ? Number(v)
            : k === "visible"
              ? v === "yes"
              : v.trim();
      }
      await save(payload);
    });
  };
  task(refresh);
};

