// QLS verification service core. Web-standard (Request/Response/crypto.subtle), runs on Node 18+ and on Cloudflare Workers.
// Stores: report code, lab name, issue date, an HMAC digest of the results (keyed with a secret that never leaves the lab), status,
// and (optional) the printed report ENCRYPTED by the lab app (AES-GCM). The decryption key is only in the printed QR (after #) and never reaches this server.
// Encrypted copies expire after 90 days and are deleted when the report is amended or withdrawn.
const AL = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const chk = s => { let a = 0; for (const ch of s) a = (a * 31 + AL.indexOf(ch) + 1) % 1021; return AL[a % 32] + AL[Math.floor(a / 32) % 32]; };
const codeOk = c => typeof c === 'string' && /^[2-9A-HJ-NP-Z]{12}$/.test(c) && chk(c.slice(0, 10)) === c.slice(10);
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
// ---- best-effort rate limiting (in memory, per process / isolate)
const RL = new Map();
function hit(ip, bucket, max, winMs) { const k = bucket + '|' + ip, now = Date.now(); const a = (RL.get(k) || []).filter(t => now - t < winMs); a.push(now); RL.set(k, a); if (RL.size > 5000) { for (const [kk, v] of RL) if (!v.length || now - v[v.length - 1] > winMs) RL.delete(kk); } return a.length > max; }
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lim = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n);
const lines = (a, n, m) => (Array.isArray(a) ? a : []).slice(0, n).map(x => lim(x, m).trim()).filter(Boolean);
// ---- patient page
const CSS = `*{box-sizing:border-box}body{margin:0;font-family:Cairo,"Segoe UI",Tahoma,Arial,sans-serif;background:#eef3f8;color:#16222e;line-height:1.7}.w{max-width:520px;margin:0 auto;padding:16px 14px 28px}.hd{text-align:center;padding:18px 8px 10px}.hd h1{font-size:21px;margin:0;color:#0b3c6f}.hd small{color:#5a6b7c;font-size:13px}.card{background:#fff;border-radius:14px;padding:16px;margin-top:12px;box-shadow:0 2px 10px #0b3c6f14}.st{display:flex;gap:12px;align-items:flex-start}.st .ic{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center}.st h2{margin:0;font-size:17px}.st p{margin:2px 0 0;font-size:14px}.ok{border-right:6px solid #2e7d32}.ok .ic{background:#e8f5e9}.ok h2{color:#1b5e20}.am{border-right:6px solid #e69500}.am .ic{background:#fff3e0}.am h2{color:#8a5a00}.nf{border-right:6px solid #7b8794}.nf .ic{background:#eceff1}.nf h2{color:#37474f}.meta{margin-top:10px;font-size:13.5px;color:#374a5c;border-top:1px solid #e3eaf1;padding-top:8px}.meta b{color:#16222e}h3{margin:0 0 6px;font-size:15px;color:#0b3c6f}.lb{font-size:12.5px;color:#5a6b7c;margin-top:8px}ul{margin:2px 0 0;padding:0 18px}li{font-size:14px}a.tel{color:#0b3c6f;font-weight:700;text-decoration:none;direction:ltr;unicode-bidi:isolate;display:inline-block}.qa{background:#f1f7f3;border-radius:10px;padding:10px 12px;margin-top:10px;font-size:14px}.ft{font-size:12px;color:#5a6b7c;margin-top:14px;text-align:center;line-height:1.7}`;
const SVG = { ok: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2e7d32" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', am: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c77700" stroke-width="2.4" stroke-linecap="round"><path d="M12 7v6M12 17h.01"/></svg>', nf: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#546e7a" stroke-width="2.4" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>' };
function page(kind, lab, rep, hasCopy) {
  const T = { ok: ['تقرير صادر من المعمل ولم يتعدل', 'هذا التقرير صادر من المعمل المذكور أعلاه، ولم تتغير نتائجه المسجلة بعد الإصدار.'], am: ['تم تعديل التقرير بعد الإصدار', 'هذا التقرير عُدّل أو استُبدل بنسخة أحدث بعد إصداره. يرجى مراجعة المعمل للحصول على النسخة الحالية.'], nf: ['الكود غير موجود', 'لم نعثر على تقرير بهذا الكود. تأكد من الكود المطبوع على التقرير أو تواصل مع المعمل.'] }[kind];
  const cls = { ok: 'ok', am: 'am', nf: 'nf' }[kind];
  let meta = '';
  if (rep) { const d = new Date(rep.issued + 'T00:00:00Z'); meta = `<div class="meta">تاريخ الإصدار: <b dir="ltr" style="unicode-bidi:isolate">${esc(String(rep.issued).split('-').reverse().join('/'))}</b></div>`; }
  let prof = '';
  const p = lab && lab.profile && lab.profile.show ? lab.profile : null;
  if (kind !== 'nf' && p) {
    const ph = (p.phones || []).map(x => { const d = x.replace(/[^\d+]/g, ''); return d.length >= 5 ? `<a class="tel" href="tel:${esc(d)}">${esc(x)}</a>` : esc(x); });
    prof = `<div class="card"><h3>عن المعمل</h3>${p.about ? `<div>${esc(p.about).replace(/\n/g, '<br>')}</div>` : ''}${p.manager ? `<div class="lb">مدير المعمل</div><div><b>${esc(p.manager)}</b>${p.quals ? `<br><span style="font-size:13.5px;color:#374a5c">${esc(p.quals)}</span>` : ''}</div>` : ''}${(p.members || []).length ? `<div class="lb">العضويات والجمعيات</div><ul>${p.members.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${p.qa ? `<div class="qa"><b>ضمان الجودة</b><br>${esc(p.qa).replace(/\n/g, '<br>')}</div>` : ''}${ph.length ? `<div class="lb">للتواصل</div><div>${ph.join(' &nbsp;|&nbsp; ')}</div>` : ''}<div class="lb" style="margin-top:10px">المعلومات التعريفية أعلاه مقدمة من المعمل وهو المسؤول عن صحتها.</div></div>`;
  }
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>التحقق من التقرير</title><style>@font-face{font-family:Cairo;src:url(/font.woff2) format("woff2");font-weight:400 700;font-display:swap}${CSS}</style></head><body><div class="w"><div class="hd"><h1>${esc(kind === 'nf' ? 'التحقق من تقرير معمل' : (lab ? lab.name : ''))}</h1><small>صفحة التحقق من التقرير</small></div><div class="card st ${cls}"><div class="ic">${SVG[kind]}</div><div><h2>${T[0]}</h2><p>${T[1]}</p>${meta}</div></div>${hasCopy ? '<div id="vmsg" class="lb" style="text-align:center;margin-top:12px">جارٍ فتح نسخة التقرير...</div></div><div id="rep" style="padding:8px 0 20px"></div><div class="w"><script src="/viewer.js"></script>' : ''}${prof}<div class="ft">${hasCopy ? 'هذه الصفحة تعرض نسخة مطابقة للتقرير الصادر من المعمل، وتُفتح فقط لمن معه رمز QR المطبوع على التقرير. تنتهي صلاحية الرابط بعد المدة التي حددها المعمل (7 أو 30 أو 90 يومًا).' : 'هذه الصفحة تؤكد فقط صدور التقرير من المعمل وعدم تعديل نتائجه بعد الإصدار.'}</div></div></body></html>`;
}


const VIEWER = `(async()=>{const q=s=>document.querySelector(s),c=(location.pathname.match(/\\/v\\/([^\\/]+)/)||[])[1],k=location.hash.replace(/^#/,'');const msg=t=>{const e=q('#vmsg');if(e)e.textContent=t};
if(!q('#rep'))return;if(!k){msg('لعرض نسخة التقرير امسح رمز QR المطبوع على التقرير بالكاميرا.');return}
try{const r=await fetch('/c/'+encodeURIComponent(c),{cache:'no-store'});if(!r.ok){msg('تعذر تحميل نسخة التقرير.');return}const j=await r.json(),b=Uint8Array.from(atob(j.ct),x=>x.charCodeAt(0));
const pad=k.replace(/-/g,'+').replace(/_/g,'/'),kb=Uint8Array.from(atob(pad+'='.repeat((4-pad.length%4)%4)),x=>x.charCodeAt(0));
const key=await crypto.subtle.importKey('raw',kb,'AES-GCM',false,['decrypt']);let pt=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12)));
if(pt[0]===2){const ds=new DecompressionStream('gzip'),w=ds.writable.getWriter();w.write(pt.slice(1));w.close();const D=JSON.parse(new TextDecoder().decode(new Uint8Array(await new Response(ds.readable).arrayBuffer())));
const E=(t,cl,x)=>{const e=document.createElement(t);if(cl)e.className=cl;if(x!=null)e.textContent=x;return e};const R=q('#rep');R.innerHTML='';['.hd','.st'].forEach(s=>{const e=q(s);if(e)e.style.display='none'});
const st=E('style',0,'.pp{max-width:720px;margin:0 auto;padding:0 12px 20px;font-family:Cairo,sans-serif}.ph{display:flex;align-items:center;gap:10px;padding:12px 0}.ph img{width:34px;height:34px;object-fit:contain;border-radius:6px}.ph b{font-size:17px;flex:1}.ok{background:#e3f6ea;color:#166534;border-radius:14px;padding:3px 10px;font-size:12.5px;font-weight:700}.pc{background:#fff;border:1px solid #d5dde5;border-radius:12px;padding:10px 12px;margin-bottom:10px}.pc .l{display:flex;justify-content:space-between;gap:8px;font-size:13.5px;padding:2px 0}.pc .l span:first-child{color:#5c6b79}table.pt{width:100%;border-collapse:collapse;font-size:14px}table.pt th{background:#eef2f6;text-align:right;padding:5px 6px;font-size:12.5px}table.pt td{padding:5px 6px;border-top:1px solid #e6ecf1}.ltr{direction:ltr;unicode-bidi:isolate;text-align:left}.fl{color:#c62828;font-weight:700}.btn{display:block;width:100%;background:#0b6b8a;color:#fff;border:0;border-radius:12px;padding:12px;font:700 16px Cairo,sans-serif;margin:12px 0;cursor:pointer}.pn{font-size:12px;color:#5c6b79;line-height:1.7}');R.appendChild(st);
const P=E('div','pp');const hd=E('div','ph');if(D.lab.logo&&/^data:image\\/(png|jpeg|webp);base64,/.test(D.lab.logo)){const im=E('img');im.src=D.lab.logo;im.width=34;im.height=34;hd.appendChild(im)}hd.appendChild(E('b',0,D.lab.n));hd.appendChild(E('span','ok','تقرير معتمد'));P.appendChild(hd);
const pc=E('div','pc'),ln=(a,b,l)=>{const d=E('div','l');d.appendChild(E('span',0,a));d.appendChild(E('span',l?'ltr':'',b));pc.appendChild(d)};ln('المريض',D.pt.n);if(D.pt.age)ln('السن',D.pt.age);ln('رقم الزيارة',D.visit.no,1);ln('تاريخ الزيارة',D.visit.date+' '+(D.visit.time||''),1);if(D.visit.dr)ln('الطبيب',D.visit.dr);ln('تاريخ الاعتماد',D.visit.appr,1);P.appendChild(pc);
const tb=E('table','pt'),th=E('tr');['التحليل','النتيجة','الوحدة','المدى المرجعي'].forEach(x=>th.appendChild(E('th',0,x)));tb.appendChild(th);D.tests.forEach(t=>{const r=E('tr'),a=E('td',0,t.n),b=E('td','ltr'+(t.f?' fl':''),t.r+(t.f=='H'||t.f=='L'?' '+t.f:'')),u=E('td','ltr',t.u),g=E('td','ltr',t.g);[a,b,u,g].forEach(x=>r.appendChild(x));tb.appendChild(r)});const pw=E('div','pc');pw.appendChild(tb);P.appendChild(pw);
if(D.pdf){const raw=Uint8Array.from(atob(D.pdf),x=>x.charCodeAt(0)),bl=new Blob([raw],{type:'application/pdf'}),u=URL.createObjectURL(bl);const bt=E('button','btn','تحميل النتائج PDF');bt.onclick=()=>{const a=document.createElement('a');a.href=u;a.download='Report.pdf';document.body.appendChild(a);a.click();a.remove()};P.appendChild(bt);const fr=E('iframe');fr.setAttribute('sandbox','');fr.src=u;fr.style.cssText='width:100%;height:480px;border:1px solid #d5dde5;border-radius:12px;background:#fff';fr.title='PDF';P.appendChild(fr)}
P.appendChild(E('div','pn','هذه النتائج لا تغني عن استشارة الطبيب المعالج. تُفسَّر النتائج في ضوء الحالة السريرية.'));P.appendChild(E('div','pn',[D.lab.n,D.lab.m,D.lab.a].filter(Boolean).join(' | ')));R.appendChild(P);msg('');return}
if(pt[0]===1){const ds=new DecompressionStream('gzip'),w=ds.writable.getWriter();w.write(pt.slice(1));w.close();pt=new Uint8Array(await new Response(ds.readable).arrayBuffer())}else pt=pt.slice(1);
let h=new TextDecoder().decode(pt);const add='<style>html,body{height:auto!important;min-height:0!important;margin:0!important;background:#fff!important}body{padding:8mm 12mm!important}.pgt{height:auto!important}.pgt>tfoot,.pgt>thead{display:table-row-group!important}body{display:flex!important;flex-direction:column}.pqf{position:static!important;margin-top:10px;order:99}.wm{position:static!important}</style>';
h=h.replace('</head>',add+'</head>');const W=794,wr=document.createElement('div');wr.style.cssText='margin:0 auto;overflow:hidden;background:#fff;box-shadow:0 2px 12px #0003';const f=document.createElement('iframe');f.setAttribute('sandbox','allow-same-origin');f.style.cssText='width:'+W+'px;border:0;background:#fff;display:block';const fit=()=>{const sc=Math.min(1,(document.documentElement.clientWidth-16)/W);wr.style.width=(W*sc)+'px';f.style.width=(W*sc)+'px';try{const d=f.contentDocument.documentElement;d.style.zoom=sc;const hh=d.scrollHeight+4;f.style.height=hh+'px';wr.style.height=hh+'px'}catch(e){}};f.onload=fit;addEventListener('resize',fit);wr.appendChild(f);f.srcdoc=h;q('#rep').appendChild(wr);msg('')}
catch(e){msg('تعذر فتح النسخة. تأكد أنك مسحت رمز QR الأصلي كاملاً.')}})();`;
const stOf = r => (r.sup || r.h0 !== r.h1) ? 'amended' : 'valid';
const HTMLH = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self'; img-src 'self' data:; frame-src blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" };
const J = (code, o, extra) => new Response(JSON.stringify(o), { status: code, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' }, extra || {}) });
const TOO = () => page('nf', null, null).replace('الكود غير موجود', 'محاولات كثيرة').replace('لم نعثر على تقرير بهذا الكود. تأكد من الكود المطبوع على التقرير أو تواصل مع المعمل.', 'تم تجاوز عدد المحاولات المسموح. حاول مرة أخرى بعد قليل.');
// store: {get(key)->obj|null, put(key,obj)}. opts: {ip, font:()=>Uint8Array|null}
async function handle(req, store, opts) {
  opts = opts || {};
  const ip = opts.ip || '?', u = new URL(req.url), url = u.pathname;
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization,Content-Type', 'Access-Control-Allow-Methods': 'GET,POST' } });
  if (url === '/font.woff2') { const b = opts.font && opts.font(); return b ? new Response(b, { headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public,max-age=86400' } }) : new Response(null, { status: 404 }); }
  if (url === '/viewer.js') return new Response(VIEWER, { headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' } });
  const mc = /^\/c\/([^\/]{1,40})$/.exec(url);
  if (mc && req.method === 'GET') {
    if (hit(ip, 'look', 30, 600e3)) return J(429, { error: 'rate' }, { 'Access-Control-Allow-Origin': 'null' });
    const code = decodeURIComponent(mc[1]).toUpperCase(), r = codeOk(code) ? await store.get('r:' + code) : null;
    if (!r || !r.ct || stOf(r) !== 'valid' || (r.exp && r.exp < Date.now())) { if (hit(ip, 'miss', 8, 600e3)) return J(429, { error: 'rate' }); return J(404, { error: 'nf' }); }
    return J(200, { ct: r.ct });
  }
  const m = /^\/v\/([^\/]{1,40})$/.exec(url);
  if (m && req.method === 'GET') {
    if (hit(ip, 'look', 30, 600e3)) return new Response(TOO(), { status: 429, headers: Object.assign({ 'Retry-After': '600' }, HTMLH) });
    const code = decodeURIComponent(m[1]).toUpperCase(), r = codeOk(code) ? await store.get('r:' + code) : null;
    if (!r || (r.exp && r.exp < Date.now())) { const over = hit(ip, 'miss', 8, 600e3); return new Response(over ? TOO() : page('nf', null, null), { status: over ? 429 : 404, headers: HTMLH }); }
    const lab = await store.get('l:' + r.lab);
    return new Response(page(stOf(r) === 'valid' ? 'ok' : 'am', { name: r.labName || (lab && lab.name) || '', profile: lab && lab.profile }, r, !!r.ct && stOf(r) === 'valid'), { status: 200, headers: HTMLH });
  }
  if (url.startsWith('/api/v1/')) {
    if (hit(ip, 'api', 300, 600e3)) return J(429, { error: 'rate' });
    const mm = /^Bearer ([\x21-\x7e]{24,128})$/.exec(req.headers.get('authorization') || '');
    const lab = mm ? await store.get('k:' + await sha(mm[1])) : null;
    if (!lab) return hit(ip, 'authfail', 10, 600e3) ? J(429, { error: 'rate' }) : J(401, { error: 'auth' });
    if (url === '/api/v1/ping' && req.method === 'GET') return J(200, { ok: true, lab: lab.name });
    if (req.method !== 'POST') return J(405, { error: 'method' });
    const raw = await req.text(); if (raw.length > (url === '/api/v1/report' ? 4000000 : 60000)) return J(413, { error: 'size' });
    let b; try { b = JSON.parse(raw || '{}'); } catch (e) { return J(400, { error: 'json' }); }
    if (url === '/api/v1/report') {
      const code = String(b.code || '').toUpperCase();
      if (!codeOk(code)) return J(400, { error: 'code' });
      if (!/^[0-9a-f]{64}$/.test(String(b.h || ''))) return J(400, { error: 'hash' });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(b.issued || ''))) return J(400, { error: 'date' });
      let r = await store.get('r:' + code);
      if (r && r.lab !== lab.id) return J(409, { error: 'exists' });
      let ct = null;
      if (b.ct != null) { if (typeof b.ct !== 'string' || !/^[A-Za-z0-9+\/=]{40,}$/.test(b.ct) || b.ct.length > 3500000) return J(400, { error: 'ct' }); ct = b.ct; }
      const ttl = Math.min(90 * 86400, Math.max(86400, [7, 30, 90].map(d => d * 86400).includes(+b.ttl) ? +b.ttl : 30 * 86400));
      if (!r) r = { lab: lab.id, labName: lim(b.labName || lab.name, 120), issued: b.issued, h0: b.h, h1: b.h, sup: !!b.sup, t: Date.now(), exp: Date.now() + ttl * 1000 };
      else { if ([7, 30, 90].includes(+b.ttl / 86400) && ct) r.exp = Date.now() + ttl * 1000; r.h1 = b.h; if (b.sup) r.sup = true; if (b.labName) r.labName = lim(b.labName, 120); r.t = Date.now(); }
      if (b.wd) { r.ct = null; r.wd = true; r.sup = true; }                       // withdraw: remove the copy and mark the code as superseded
      else if (ct && !r.sup && r.h0 === r.h1) r.ct = ct;                          // keep a copy only while the report is valid
      if (stOf(r) !== 'valid') r.ct = null;                                       // amended or superseded: no data is kept
      const left = Math.max(60, Math.floor(((r.exp || (Date.now() + ttl * 1000)) - Date.now()) / 1000));
      await store.put('r:' + code, r, left); return J(200, { ok: true, status: stOf(r), copy: !!r.ct });
    }
    if (url === '/api/v1/profile') {
      const l = (await store.get('l:' + lab.id)) || { name: lab.name };
      l.name = lim(b.name || lab.name, 120);
      l.profile = { show: !!b.show, phones: lines(b.phones, 5, 40), manager: lim(b.manager, 120), quals: lim(b.quals, 300), members: lines(b.members, 8, 120), about: lim(b.about, 600), qa: lim(b.qa, 400) };
      await store.put('l:' + lab.id, l); return J(200, { ok: true });
    }
    return J(404, { error: 'path' });
  }
  if (url === '/') return new Response('QLS verification service', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(null, { status: 404 });
}
module.exports = { handle, sha, codeOk, chk };
