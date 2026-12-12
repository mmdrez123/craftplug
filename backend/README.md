# CraftPlug backend — phase 1
Cloudflare Workers + D1. Read-only catalog and health endpoint. No account, payment, upload or subscription activation yet.

1. In Cloudflare dashboard create a D1 database named craftplug-db.
2. In its SQL console execute schema.sql.
3. Create a Worker named craftplug-api. Replace its code with worker.js and deploy.
4. In the Worker bindings add a D1 database binding named DB pointing to craftplug-db. Deploy again if prompted.
5. Open the Worker URL followed by /api/health and /api/products. Health must report ok:true.
6. Share the public Worker URL (not credentials) to connect the frontend.

No secrets are committed. Do not put payment credentials or paid product files in this public repository. Before commercial launch, migrate the frontend to hosting that permits commercial use, update allowed origins, and implement secure authentication, authorization, moderation, rate limiting, private storage, and server-side payment verification.
