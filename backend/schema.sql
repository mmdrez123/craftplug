-- CraftPlug D1 initial schema
CREATE TABLE IF NOT EXISTS products (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, kind TEXT NOT NULL,
 description TEXT NOT NULL, price_toman INTEGER NOT NULL CHECK(price_toman>=0),
 status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','archived')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS products_status ON products(status,created_at);
INSERT OR IGNORE INTO products(id,title,kind,description,price_toman,status) VALUES
 ('aibuilder','AIBuilder','plugin','پلاگین ساخت‌وساز هوشمند، نسخه 1.0.4',149000,'published'),
 ('roleplay-pack','Roleplay Pack','plugin','پکیج موبایل، تاکسی و آگهی دیوار',299000,'published');
