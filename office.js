(() => {
  const api = "https://craftplug-office.sonic222390.workers.dev";
  async function call(path, body) {
    const headers = {};
    if (path != "/site" && accountToken)
      headers.Authorization = "Bearer " + accountToken;
    if (body)
      headers["Content-Type"] =
        body instanceof Blob ? "image/jpeg" : "application/json";
    const res = await fetch(api + path, {
      headers,
      method: body ? "POST" : "GET",
      body: body instanceof Blob ? body : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok)
      throw Error(
        {
          401: "دوباره وارد حساب شوید.",
          403: "دسترسی مدیر لازم است.",
          409: "اطلاعات تغییر کرده است. صفحه را تازه کنید.",
          429: "پس از یک دقیقه دوباره تلاش کنید.",
          413: "حجم داده زیاد است.",
        }[res.status] || "عملیات انجام نشد. اطلاعات و اتصال را بررسی کنید.",
      );
    return res.json();
  }
  const originals = data.map((p) => ({
    id: p.id,
    title: p.name,
    description: p.desc,
    price: p.price || 0,
    kind: p.cat === "packs" ? "pack" : "plugin",
    link: p.url || "",
    status: "published",
  }));
  const labels = {
    home: "معرفی و بنر",
    trust: "ویژگی‌ها",
    articles: "مقالات",
    products: "محصولات",
    craftAI: "سرورساز هوشمند",
    cpVideos: "آپارات",
    ranking: "جدول رتبه‌بندی",
  };
  const states = {
    requested: "ثبت شده",
    pending: "در حال پیگیری",
    cancelled: "لغو شده",
    paid: "پرداخت شده",
  };
  function order(o) {
    const goods = JSON.parse(o.items);
    return (
      '<div class="cpLine"><bdi>' +
      esc(o.id) +
      "</bdi> · " +
      new Date(o.created * 1000).toLocaleDateString("fa-IR") +
      "<p>" +
      esc(goods.map((p) => p.title || p.name || p.id).join("، ")) +
      "</p>" +
      fa(o.total) +
      " تومان · " +
      esc(states[o.state] || o.state) +
      "</div>"
    );
  }
  let memberId = null,
    serial = 0;
  async function member() {
    const stamp = ++serial;
    memberId = currentUser()?.id;
    const box = $("cpOrders"),
      office = $("cpOffice");
    if (box) box.replaceChildren();
    if (office) {
      office.hidden = true;
      office.replaceChildren();
    }
    window.cpOfficeAdminId = null;
    if (!memberId) return;
    if (!box && currentUser()?.role === "admin") {
      window.cpOfficeAdminId = memberId;
      window.dispatchEvent(new Event("cpAdminReady"));
      return;
    }
    if (!box) return;
    try {
      const result = await call("/member");
      if (stamp !== serial || memberId !== currentUser()?.id) return;
      if (result.admin) {
        window.cpOfficeAdminId = memberId;
        window.dispatchEvent(new Event("cpAdminReady"));
      }
      box.innerHTML =
        "<h3>سفارش‌های من</h3>" +
        (result.orders.map(order).join("") || "هنوز سفارشی ثبت نشده است.");
      window.dispatchEvent(
        new CustomEvent("cpScore", { detail: result.score }),
      );
      if (result.admin)
        window.cpOpenOffice({ call, originals, labels, states, order });
    } catch (e) {
      if (stamp === serial && box) {
        box.textContent = e.message;
        const retry=document.createElement("button");
        retry.textContent="تلاش دوباره";retry.onclick=member;box.append(retry);
      }
    }
  }
  window.cpOfficeAPI = { call, member };
  window.addEventListener("cpSigned", member);
  window.addEventListener("cpAccountChanged", () => {
    if (currentUser()?.id !== memberId) member();
  });
  const saved = initialCart;
  function sections({ cfg, stories, rank, goods }) {
    if (cfg.name && cfg.name.toLowerCase() !== "craftplug") {
      document.title = document.title.replace(/CraftPlug/g, () => cfg.name);
      document
        .querySelectorAll("a.brand>span")
        .forEach((el) => (el.textContent = cfg.name));
    }
    if (cfg.logo)
      document
        .querySelectorAll("img.brandlogo")
        .forEach((el) => (el.src = cfg.logo));
    if (cfg.footer) {
      const el = document.querySelector("footer .footgrid p");
      if (el) el.textContent = cfg.footer;
    }
    if (cfg.channel)
      document
        .querySelectorAll('a[href^="https://eitaa.com/joinchat/"]')
        .forEach((a) => (a.href = cfg.channel));
    if (cfg.support)
      document
        .querySelectorAll('a[href="https://eitaa.com/thesonic"]')
        .forEach((a) => (a.href = cfg.support));
    if (cfg.notice) {
      const n = document.createElement("div");
      n.className = "cpNotice";
      n.textContent = cfg.notice;
      document.querySelector("main").prepend(n);
      const tag=document.querySelector("#cpStage .cpTag");
      if(tag){tag.textContent=cfg.notice;tag.href="articles.html";n.remove()}
    }
    if (pageName === "articles") {
      const list = $("cpArticleList");
      const entries = [
        ...stories,
        ...data
          .filter((p) => p.cat !== "packs")
          .map((p) => ({
            id: "plugin-" + p.id,
            title: p.name,
            description: p.desc,
            plugin: p.id,
          })),
      ];
      list.textContent = entries.length ? "" : "هنوز مقاله‌ای منتشر نشده است.";
      for (const post of entries) {
        const el = document.createElement("article");
        el.id = "article-" + post.id;
        el.className = "cp-article";
        const title = document.createElement("h2"),
          body = document.createElement("p");
        title.textContent = post.title;
        body.textContent = post.description;
        el.append(title);
        if (post.image) {
          const img = new Image();
          img.src = post.image;
          img.alt = "";
          img.style.maxWidth = "100%";
          el.append(img);
        }
        el.append(body);
        if (post.plugin) {
          const a = document.createElement("a");
          a.href = "plugins.html?item=" + encodeURIComponent(post.plugin);
          a.textContent = "مشاهدهٔ پلاگین ←";
          el.append(a);
        }
        list.append(el);
      }
    }
    if (pageName !== "index") return;
    const main = document.querySelector("main"),
      spot = main.querySelector(".cpLead, .heroinside");
    if (!spot) return;
    if (cfg.headline && spot.matches(".cpLead")) {
      const title=spot.querySelector("h1");
      title.style.fontSize="clamp(35px,7vw,112px)";
      title.style.letterSpacing="normal";
      title.style.lineHeight="1.4";
      title.style.overflowWrap="anywhere";
      title.style.fontFamily="inherit";
      title.style.direction=/[ء-ی]/.test(cfg.headline)?"rtl":"ltr";
      title.setAttribute("dir","auto");
    }
    if (cfg.headline) spot.querySelector("h1").textContent = cfg.headline;
    if (cfg.description) spot.querySelector("p").textContent = cfg.description;
    if (cfg.banner) {
      const img = new Image();
      img.src = cfg.banner;
      img.alt = "بنر صفحه اصلی";
      img.className = "cpBanner";
      const art=spot.querySelector(".heroart");
      if(art) art.replaceChildren(img);
      else {
        img.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.22;z-index:-1;pointer-events:none";
        spot.parentElement.prepend(img);
      }
    }
    const trust = main.querySelector(".cpStats, .trust");
    if(trust) trust.id = "trust";
    const make = (key, html) => {
      if (!html) return;
      const section = document.createElement("section");
      section.id = key;
      section.className = "wrap cpFeed";
      section.innerHTML = "<h2>" + labels[key] + "</h2>" + html;
      main.append(section);
    };
    const cardImg = (p) =>
      p.image ? '<img loading="lazy" src="' + esc(p.image) + '" alt="">' : "";
    make(
      "articles",
      stories
        .map(
          (p) =>
            '<details class="cpLine" id="post-' +
            p.id +
            '"><summary>' +
            esc(p.title) +
            "</summary>" +
            cardImg(p) +
            "<p>" +
            esc(p.description) +
            "</p></details>",
        )
        .join(""),
    );
    const list = goods.filter((p) => p.status === "published");
    if (list.length)
      make(
        "products",
        '<div class="cpTiles">' +
          list
            .map(
              (p) =>
                '<button type="button" data-office="' +
                esc(p.id) +
                '">' +
                (cardImg(p) || coverArt[p.id] || "") +
                "<strong>" +
                esc(p.title) +
                "</strong><span>" +
                (p.price ? fa(p.price) + " تومان" : "مشاهدهٔ جزئیات") +
                "</span></button>",
            )
            .join("") +
          "</div>",
      );
    main
      .querySelectorAll("[data-office]")
      .forEach((b) => (b.onclick = () => showDetail(b.dataset.office)));
    make(
      "ranking",
      rank.length
        ? rank
            .map(
              (u, i) =>
                '<div class="cpLine">' +
                fa(i + 1) +
                " · " +
                esc(u.username) +
                " — " +
                fa(u.xp) +
                " XP</div>",
            )
            .join("")
        : "هنوز امتیازی ثبت نشده است.",
    );
    const hero=$("cpStage");
    if(hero) {
      const pieces={
        home:[hero],trust:[trust],craftAI:[$("craftAI")],cpVideos:[$("cpVideos")],
        products:[$("cpLibrary"),$("products"),$("cpStart")],articles:[$("articles")],ranking:[$("ranking")]
      };
      const last=[...main.children].filter(el=>el.matches(".cpSection:not([id])"));
      const layout=cfg.layout||[];
      const sequence=layout;
      for(const key of new Set([...sequence,...Object.keys(pieces)])){
        if(Object.hasOwn(pieces,key))for(const el of pieces[key])if(el)main.append(el);
      }
      main.append(...last);
      for(const card of document.querySelectorAll(".cpShowcase a")){
        const id=new URL(card.href).searchParams.get("item");
        const product=data.find(x=>x.id===id);
        if(!product){card.remove();continue}
        const custom=goods.find(g=>g.id===id);
        if(custom?.image)card.querySelector("img").src=custom.image;
        if(custom?.title)card.querySelector("strong").textContent=custom.title;
      }
    }else for (const id of cfg.layout||Object.keys(labels)) if ($(id)) main.append($(id));
    if (location.hash) {
      const target = $(location.hash.slice(1));
      if (target?.tagName === "DETAILS") target.open = true;
      if (target && main.contains(target)) target.scrollIntoView();
    }
  }
  function catalog(goods) {
    for (const row of goods) {
      const i = data.findIndex((p) => p.id === row.id);
      if (row.status !== "published") {
        if (i >= 0) data.splice(i, 1);
        delete cart[row.id];
        continue;
      }
      const item =
        i >= 0
          ? data[i]
          : {
              id: row.id,
              tags: ["CraftPlug"],
              glyph: "✦",
              cat: "gameplay",
              label: "محصول جدید",
            };
      if (i < 0) {
        data.unshift(item);
        artwork[row.id] = {};
        coverArt[row.id] = '<span class="new-plugin-glyph">✦</span>';
      }
      if (row.kind === "pack") {
        item.cat = "packs";
        item.label = "ریسورس‌پک";
      } else if (item.cat === "packs") {
        item.cat = "gameplay";
        item.label = "پلاگین";
      }
      Object.assign(item, {
        name: row.title,
        desc: row.description,
        price: row.price,
        paid: row.price > 0,
        url: row.link ?? item.url,
      });
      if (row.image)
        coverArt[item.id] =
          '<img class="plugin-image cover" src="' +
          esc(row.image) +
          '" alt="">';
      if (saved[row.id] && item.paid) cart[row.id] = 1;
    }
    if (typeof subset !== "undefined") {
      subset.splice(
        0,
        subset.length,
        ...data.filter((p) =>
          packPage ? p.cat === "packs" : pluginPage ? p.cat !== "packs" : true,
        ),
      );
      render();
    }
    if (typeof cpMarketDraw === "function")
      cpMarketDraw(
        $("cpMarketCatalog").querySelector("[aria-pressed=true]")?.dataset
          .kind || "همه",
      );
    if (pageName === "premium")
      document.querySelectorAll("main .grid .card").forEach((el, i) => {
        const p = data.find((x) => x.id === ["aibuilder", "roleplay-pack"][i]);
        if (!p) {
          el.hidden = true;
          return;
        }
        el.querySelector("h2").textContent = p.name;
        el.querySelector(".desc").textContent = p.desc;
        el.querySelector(".price").textContent = fa(p.price) + " تومان";
      });
    if (["aibuilder", "roleplay-pack"].includes(pageName)) {
      const p = data.find((x) => x.id === pageName);
      if (!p)
        document.querySelector("main").textContent =
          "محصول در حال حاضر در دسترس نیست.";
      else {
        const price = document.querySelector("main .price");
        if (price) price.textContent = fa(p.price) + " تومان";
      }
    }
    drawCart();
    if (
      typeof linkedItem !== "undefined" &&
      linkedItem &&
      data.some((p) => p.id === linkedItem) &&
      !$("detailDialog").open
    )
      showDetail(linkedItem);
  }
  let busy = false,
    signature = "",
    nonce = "";
  const checkout = $("checkout"),
    note = document.querySelector(".drawerfoot .note");
  checkout.onclick = async () => {
    if (busy) return;
    if (!currentUser()) {
      closeCart();
      showAccountDialog();
      return;
    }
    const items = [...data, plusCartItem].filter(
      (p) => cart[p.id] && p.price > 0,
    );
    if (!items.length) return;
    const body = {
      items: items.map((x) => x.id),
      total: items.reduce((sum, p) => sum + p.price, 0),
    };
    if (signature !== JSON.stringify(body)) {
      signature = JSON.stringify(body);
      nonce = crypto.randomUUID();
    }
    busy = true;
    checkout.disabled = true;
    try {
      const result = await call("/order", { ...body, nonce });
      cart = {};
      drawCart();
      signature = "";
      note.textContent =
        "سفارش ثبت شد. کد پیگیری " + result.id + " · بدون پرداخت";
      await member();
    } catch (e) {
      note.textContent = e.message;
      checkout.disabled = false;
    } finally {
      busy = false;
    }
  };
  async function load() {
    const site = await call("/site");
    catalog(site.goods);
    sections(site);
    if ($("cpApiStatus"))
      $("cpApiStatus").textContent = "فهرست محصولات به‌روز است.";
  }
  if ($("cpApiRefresh")) $("cpApiRefresh").onclick = () => location.reload();
  load().catch(() => {
    if ($("cpArticleList"))
      $("cpArticleList").textContent =
        "دریافت مقاله‌ها انجام نشد. دوباره تلاش کنید.";
    if (
      linkedItem &&
      data.some((p) => p.id === linkedItem) &&
      !$("detailDialog").open
    )
      showDetail(linkedItem);
    if ($("cpApiStatus"))
      $("cpApiStatus").textContent = "اتصال به فروشگاه برقرار نشد.";
  });
  member();
})();
