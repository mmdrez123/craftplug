# CraftPlug backend — catalog + account authentication

The frontend is published at:
https://mmdrez123.github.io/craftplug/

## Current Cloudflare resources
- D1 database: `craftplug-db`
- Worker: `super-mouse-3628`
- Frontend API base: `https://super-mouse-3628.sonic222390.workers.dev`

## Database
The original catalog tables are in `schema.sql`.
For real account registration and login, run `auth-schema.sql` in the SQL console of the existing D1 database `craftplug-db`. It creates:
- `users`
- `sessions`
- `auth_limits`

The authentication Worker references all three tables. Without this SQL step, the health endpoint can succeed while registration/login still fail.

## Worker deployment
Use the complete code in `worker-auth.js` for the Cloudflare Worker (not the older catalog-only `worker.js`).
The Worker must have:
- D1 binding named `DB`, pointing to `craftplug-db`
- Secret named `AUTH_PEPPER` with at least 32 characters

Never put `AUTH_PEPPER`, passwords, or payment credentials in this public repository or in frontend code.

After deployment, verify:
- `/api/health` returns `ok: true` and `authConfigured: true`
- `/api/products` returns the published catalog
- Then test registration and login from the live website.

## Not enabled yet
Email verification, password recovery, admin management, Plus subscription activation, paid-file delivery, checkout, and payment verification are not implemented. Do not accept payments or promise paid downloads until these are implemented and tested securely.

Before commercial launch, review the frontend hosting terms and move to hosting suitable for a commercial storefront if required; also add stronger production controls, private file storage, and server-side payment verification.
