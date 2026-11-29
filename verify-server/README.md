# LabPro verification service (prototype)

Serves the patient page `/v/<CODE>` and receives uploads from the LabPro desktop app.
It stores ONLY: random code, lab name, issue date, an HMAC digest of the results, status, and the optional lab profile. No patient data, no results.

## Run locally (Node 18+)
    node server.js --init "Lab name"     # prints the API key once
    node server.js                       # http://127.0.0.1:8787  (PORT, HOST, QV_DB, TRUST_PROXY=1 behind a proxy)
In LabPro > Settings > Online verification: enable, enter the address and the key, press "Test connection".

## Free hosting on Cloudflare Workers (needs the user's own account; nothing is deployed yet)
1. Create a free Cloudflare account.
2. Choose the account's workers.dev subdomain (dashboard). The worker name `labpro` (wrangler.toml) gives `https://labpro.<account-subdomain>.workers.dev`.
3. In this folder: `npm i -D wrangler`, `npx wrangler login`, `npx wrangler kv namespace create LABPRO_KV`, paste the id into wrangler.toml.
4. `npx wrangler deploy`
5. `node make-key.js "Lab name"` and run the two printed commands, then enter the key and the link in LabPro.
worker.js was only exercised against a fake KV in Node, never on real Cloudflare.

## Known limits
- Rate limiting is in memory per instance: best effort only. On Workers each isolate has its own counters, so use Cloudflare rate-limiting rules for real protection.
- Free Workers KV allows 1,000 writes/day and 100,000 reads/day (official pricing page); free Workers allow 100,000 requests/day.
