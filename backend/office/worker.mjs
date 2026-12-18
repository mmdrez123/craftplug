const origin = "https://mmdrez123.github.io";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization,content-type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};
const send = (d = {}, status = 200) => Response.json(d, { headers, status });
const fail = (code = 400) => send({ error: code }, code);
const valid = (s) =>
  typeof s === "string" &&
  /^[a-z0-9][a-z0-9-]{0,79}$/.test(s) &&
  !(s in Object.prototype);
const text = (s, n) => typeof s === "string" && s.length <= n;
const url = (u) => !u || (text(u, 800) && /^https:\/\/[^\s"<>]+$/i.test(u));
const image = (u) =>
  !u ||
  /^https:\/\/craftplug-office\.sonic222390\.workers\.dev\/media\/[a-f0-9-]{36}$/.test(
    u,
  );
const day = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tehran" });
const prizes = [10, 40, 15, 75, 20, 50, 25, 100];
export default {
  async fetch(r, env) {
    const path = new URL(r.url).pathname,
      post = r.method === "POST",
      db = env.DB,
      now = Math.floor(Date.now() / 1000);
    const q = (s, ...a) =>
      a.length ? db.prepare(s).bind(...a) : db.prepare(s);
    const all = async (s, ...a) => (await q(s, ...a).all()).results;
    const content = async (section) =>
      (
        await all(
          "SELECT body FROM cp_content WHERE section=? ORDER BY updated DESC",
          section,
        )
      ).map((x) => JSON.parse(x.body));
    const settings = async () => (await content("settings"))[0] || {};
    const products = async () => {
      const map = new Map(
        (
          await all(
            "SELECT id,title,kind,description,price_toman AS price,status FROM products",
          )
        ).map((x) => [x.id, x]),
      );
      for (const p of await content("product")) map.set(p.id, p);
      return [...map.values()];
    };
    if (r.method === "OPTIONS")
      return new Response(null, { headers, status: 204 });
    if (!post && r.method !== "GET") return fail(405);
    if (!post && path.startsWith("/media/")) {
      const row = await q(
        "SELECT bytes FROM cp_media WHERE id=?",
        path.slice(7),
      ).first();
      if (!row) return fail(404);
      return new Response(new Uint8Array(row.bytes), {
        headers: {
          ...headers,
          "Content-Type": "image/jpeg",
          "Cache-Control": "public,max-age=86400",
        },
      });
    }
    if (!post && path === "/site") {
      const [cfg, goods, stories, rank] = await Promise.all([
        settings(),
        products(),
        content("article"),
        all(
          "SELECT username,xp FROM cp_scores JOIN users ON uid=id WHERE visible=1 AND xp>0 ORDER BY xp DESC,username LIMIT 50",
        ),
      ]);
      return send({
        cfg,
        goods: goods.map((p) =>
          p.status === "published" ? p : { id: p.id, status: "hidden" },
        ),
        stories: stories.filter((x) => x.status === "published"),
        rank,
      });
    }
    if (r.headers.get("Origin") !== origin) return fail(403);
    const token = r.headers
      .get("Authorization")
      ?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
    if (!token) return fail(401);
    const digest = Array.from(
      new Uint8Array(
        await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)),
      ),
      (b) => b.toString(16).padStart(2, "0"),
    ).join("");
    const me = await q(
      "SELECT u.id,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE token_hash=? AND expires_at>?",
      digest,
      now,
    ).first();
    if (!me) return fail(401);
    const admin = me.role === "admin",
      uid = me.id;
    if (path.startsWith("/admin") && !admin) return fail(403);
    if (post && !(await env.WRITES.limit({ key: uid })).success)
      return fail(429);
    if (path === "/admin/media" && post) {
      if (
        r.headers.get("Content-Type") !== "image/jpeg" ||
        Number(r.headers.get("Content-Length") || Infinity) > 800000
      )
        return fail(413);
      const bytes = await r.arrayBuffer(),
        a = new Uint8Array(bytes);
      if (a[0] !== 255 || a[1] !== 216 || a[2] !== 255) return fail();
      const id = crypto.randomUUID();
      await q("INSERT INTO cp_media VALUES(?,?)", id, bytes).run();
      return send({ url: new URL(r.url).origin + "/media/" + id });
    }
    if (post && Number(r.headers.get("Content-Length") || Infinity) > 90000)
      return fail(413);
    const b = post ? await r.json().catch(() => null) : {};
    if (!b || typeof b !== "object") return fail();
    if (!post && path === "/member") {
      const score = await q(
        "SELECT xp,day,prize FROM cp_scores WHERE uid=?",
        uid,
      ).first();
      return send({
        admin,
        score: score || { xp: 0 },
        orders: await all(
          "SELECT id,items,total,state,created FROM cp_orders WHERE uid=? ORDER BY created DESC",
          uid,
        ),
      });
    }
    if (post && path === "/spin") {
      const i = crypto.getRandomValues(new Uint32Array(1))[0] % 8;
      const score = await q(
        "INSERT INTO cp_scores(uid,xp,day,prize) VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET xp=xp+excluded.xp,day=excluded.day,prize=excluded.prize WHERE day IS NOT excluded.day RETURNING xp,day,prize",
        uid,
        prizes[i],
        day(),
        prizes[i],
      ).first();
      return score ? send({ score, i }) : fail(409);
    }
    if (post && path === "/order") {
      if (
        !Array.isArray(b.items) ||
        !b.items.length ||
        b.items.length > 50 ||
        !text(b.nonce, 64) ||
        !b.nonce
      )
        return fail();
      const available = await products();
      available.push({
        id: "craftplug-plus-monthly",
        title: "CraftPlug Plus",
        price: 99000,
        status: "published",
      });
      const items = [...new Set(b.items)].map((id) =>
        available.find(
          (p) => p.id === id && p.status === "published" && p.price > 0,
        ),
      );
      if (items.some((p) => !p)) return fail(409);
      const total = items.reduce((v, p) => v + p.price, 0);
      if (b.total !== total) return fail(409);
      const id = crypto.randomUUID();
      await q(
        "INSERT INTO cp_orders(id,uid,nonce,items,total,coupon,state,created,updated) VALUES(?,?,?,?,?,'','requested',?,?) ON CONFLICT(uid,nonce) DO NOTHING",
        id,
        uid,
        b.nonce,
        JSON.stringify(
          items.map(({ id, title, price }) => ({ id, title, price })),
        ),
        total,
        now,
        now,
      ).run();
      return send(
        await q(
          "SELECT id FROM cp_orders WHERE uid=? AND nonce=?",
          uid,
          b.nonce,
        ).first(),
      );
    }
    if (path !== "/admin" || !admin) return fail(403);
    if (!post) {
      const [cfg, goods, stories, users, orders] = await Promise.all([
        settings(),
        products(),
        content("article"),
        all(
          "SELECT u.id,username,email,role,created_at,COALESCE(xp,0) xp,COALESCE(visible,1) visible,EXISTS(SELECT 1 FROM cp_agents a WHERE a.uid=u.id) agent FROM users u LEFT JOIN cp_scores s ON s.uid=u.id ORDER BY created_at DESC",
        ),
        all(
          "SELECT o.id,username,items,total,state,o.created FROM cp_orders o JOIN users u ON o.uid=u.id ORDER BY o.created DESC",
        ),
      ]);
      return send({ cfg, goods, stories, users, orders });
    }
    const { action, id } = b;
    if (action === "sessions" || action === "agent" || action === "score") {
      const target = await q("SELECT role FROM users WHERE id=?", id).first();
      if (!target) return fail(404);
      if (action === "score") {
        if (!Number.isSafeInteger(b.xp) || b.xp < 0 || b.xp > 100000000)
          return fail();
        await q(
          "INSERT INTO cp_scores(uid,xp,visible) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET xp=excluded.xp,visible=excluded.visible",
          id,
          b.xp,
          b.visible ? 1 : 0,
        ).run();
      } else {
        if (target.role === "admin") return fail(403);
        await q(
          action === "sessions"
            ? "DELETE FROM sessions WHERE user_id=?"
            : b.agent
              ? "INSERT OR IGNORE INTO cp_agents(uid) VALUES(?)"
              : "DELETE FROM cp_agents WHERE uid=?",
          id,
        ).run();
      }
      return send({ ok: true });
    }
    if (
      action === "order" &&
      ["pending", "cancelled", "requested"].includes(b.state)
    ) {
      const result = await q(
        "UPDATE cp_orders SET state=?,updated=? WHERE id=? AND state!='paid'",
        b.state,
        now,
        id,
      ).run();
      return result.meta.changes ? send({ ok: true }) : fail(409);
    }
    if (!valid(id) || id === "craftplug-plus-monthly") return fail();
    const save = (x) =>
      q(
        "INSERT INTO cp_content VALUES(?,?,?,?) ON CONFLICT(section,slug) DO UPDATE SET body=excluded.body,updated=excluded.updated",
        action,
        id,
        JSON.stringify(x),
        now,
      );
    if (action === "settings" && id === "site") {
      const {
        name = "",
        headline = "",
        description = "",
        notice = "",
        footer = "",
        channel = "",
        support = "",
        banner = "",
        logo = "",
        layout,
      } = b;
      const keys = [
        "home",
        "trust",
        "articles",
        "products",
        "craftAI",
        "cpVideos",
        "ranking",
      ];
      if (
        ![name, headline, description, notice, footer].every((v) =>
          text(v, 450),
        ) ||
        !url(channel) ||
        !url(support) ||
        !image(banner) ||
        !image(logo) ||
        !Array.isArray(layout) ||
        layout.length !== keys.length ||
        keys.some((k) => !layout.includes(k))
      )
        return fail();
      await save({
        name,
        headline,
        description,
        notice,
        footer,
        channel,
        support,
        banner,
        logo,
        layout,
      }).run();
    } else if (action === "article" || action === "product") {
      if (b.remove && action === "article") {
        await q(
          "DELETE FROM cp_content WHERE section='article' AND slug=?",
          id,
        ).run();
        return send({ ok: true });
      }
      const { title, description, price, kind, link } = b;
      const status = b.remove ? "deleted" : b.status;
      if (
        !text(title, 140) ||
        !title.trim() ||
        !text(description, action === "product" ? 2000 : 18000) ||
        !image(b.image) ||
        !["deleted", "draft", "published"].includes(status)
      )
        return fail();
      const row = { id, title, description, status, image: b.image || "" };
      if (action === "article") await save(row).run();
      else {
        if (
          !["plugin", "pack"].includes(kind) ||
          !Number.isSafeInteger(price) ||
          price < 0 ||
          price > 1000000000 ||
          !url(link)
        )
          return fail();
        await db.batch([
          save({ ...row, kind, price, link: link || "" }),
          status === "published" && price > 0
            ? q(
                "INSERT INTO products(id,title,description,price_toman,kind,status) VALUES(?,?,?,?,?,'published') ON CONFLICT(id) DO UPDATE SET title=excluded.title,description=excluded.description,kind=excluded.kind,price_toman=excluded.price_toman,status='published'",
                id,
                title,
                description,
                price,
                kind,
              )
            : q("UPDATE products SET status='archived' WHERE id=?", id),
        ]);
      }
    } else return fail();
    return send({ ok: true });
  },
};
