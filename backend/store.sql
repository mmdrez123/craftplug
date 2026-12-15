-- Additive migration. Preserve all existing account, catalog and support rows.
CREATE TABLE IF NOT EXISTS cp_orders (
 id TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(id), nonce TEXT NOT NULL,
 items TEXT NOT NULL, total INTEGER NOT NULL CHECK(total>0), coupon TEXT NOT NULL,
 state TEXT NOT NULL DEFAULT 'requested' CHECK(state IN ('requested','pending','paid','cancelled')),
 created INTEGER NOT NULL, updated INTEGER NOT NULL, authority TEXT UNIQUE, receipt TEXT UNIQUE,
 UNIQUE(uid,nonce)
);
CREATE INDEX IF NOT EXISTS cp_orders_user ON cp_orders(uid,created DESC);
CREATE TABLE IF NOT EXISTS cp_coupons (
 code TEXT PRIMARY KEY, percent INTEGER NOT NULL CHECK(percent BETWEEN 1 AND 90), expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS cp_reviews (
 uid TEXT NOT NULL REFERENCES users(id), product TEXT NOT NULL,
 rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), comment TEXT NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('pending','published','rejected')), updated INTEGER NOT NULL,
 PRIMARY KEY(uid, product)
);
CREATE INDEX IF NOT EXISTS cp_reviews_public ON cp_reviews(product,state,updated DESC);
CREATE TABLE IF NOT EXISTS cp_profiles (
 uid TEXT PRIMARY KEY REFERENCES users(id), platform TEXT NOT NULL, version TEXT NOT NULL, mode TEXT NOT NULL
);
