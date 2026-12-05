# QLS verification service (prototype)

Serves the patient page `/v/<CODE>` and receives uploads from the QLS desktop app.
It stores ONLY: random code, lab name, issue date, an HMAC digest of the results, status, and the optional lab profile. No patient data, no results.

## Run locally (Node 18+)
    node server.js --init "Lab name"     # prints the API key once
    node server.js                       # http://127.0.0.1:8787  (PORT, HOST, QV_DB, TRUST_PROXY=1 behind a proxy)
In QLS > Settings > Online verification: enable, enter the address and the key, press "Test connection".

## Free hosting on Cloudflare Workers (needs the user's own account; nothing is deployed yet)
1. Create a free Cloudflare account.
2. Choose the account's workers.dev subdomain (dashboard). The worker name `qls` (wrangler.toml) gives `https://qls.<account-subdomain>.workers.dev`.
3. In this folder: `npm i -D wrangler`, `npx wrangler login`, `npx wrangler kv namespace create QLS_KV`, paste the id into wrangler.toml.
4. `npx wrangler deploy`
5. `node make-key.js "Lab name"` and run the two printed commands, then enter the key and the link in QLS.
worker.js was only exercised against a fake KV in Node, never on real Cloudflare.

## Known limits
- Rate limiting is in memory per instance: best effort only. On Workers each isolate has its own counters, so use Cloudflare rate-limiting rules for real protection.
- Free Workers KV allows 1,000 writes/day and 100,000 reads/day (official pricing page); free Workers allow 100,000 requests/day.

## نسخة التقرير المشفرة (90 يوم)
- البرنامج يشفّر نسخة التقرير المطبوع (AES-GCM) قبل الرفع. المفتاح موجود فقط في البرنامج وفي رمز QR المطبوع (بعد علامة #)، ولا يصل للخادم أبدًا.
- الصفحة `/v/CODE#key` تفك التشفير داخل متصفح المريض وتعرض التقرير مطابقًا للمطبوع. بدون المفتاح تظهر الحالة فقط.
- تُحذف النسخة تلقائيًا بعد 90 يوم، أو فور تعديل التقرير، أو من خانة "سحب نسخة" في الإعدادات.
- حدود Cloudflare المجانية: 1000 كتابة/يوم و100 ألف قراءة/يوم في KV (كل تقرير يستهلك كتابة أو اثنتين).
- النشر بطريقة API Token (صلاحية Workers + KV Edit) من حساب المعمل، مع `wrangler deploy`، ثم ضع العنوان والمفتاح في إعدادات البرنامج.
- لم يتم تجربة worker.js على Cloudflare الحقيقي بعد (جُرّب فقط بنفس الكود على خادم Node محلي).
