// ---- minimal offline QR encoder (byte mode, ECC level M, versions 1-5)
const QR=(()=>{const EXP=new Array(512),LOG=new Array(256);let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
 const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
 const gen=n=>{let g=[1];for(let i=0;i<n;i++){const ng=new Array(g.length+1).fill(0);g.forEach((c,j)=>{ng[j]^=c;ng[j+1]^=mul(c,EXP[i])});g=ng}return g};
 const rs=(d,n)=>{const g=gen(n),r=new Array(n).fill(0);d.forEach(b=>{const f=b^r.shift();r.push(0);if(f)g.slice(1).forEach((c,i)=>{r[i]^=mul(c,f)})});return r};
 const V={1:[26,16,10,1],2:[44,28,16,1],3:[70,44,26,1],4:[100,64,18,2],5:[134,86,24,2],6:[172,108,16,4]},AP={1:[],2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34]};
 function make(text,fm){const by=[...new TextEncoder().encode(text)];let v=0;for(let k=1;k<=6;k++)if(by.length<=V[k][1]-2){v=k;break}if(!v)throw new Error('qr too long');
  const [tot,dc,ec,nb]=V[v],bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};put(4,4);put(by.length,8);by.forEach(b=>put(b,8));for(let i=0;i<4&&bits.length<dc*8;i++)bits.push(0);while(bits.length%8)bits.push(0);
  const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0;cw.length<dc;p++)cw.push(p%2?0x11:0xec);
  const per=dc/nb,blocks=[];for(let b=0;b<nb;b++){const d=cw.slice(b*per,(b+1)*per);blocks.push({d,e:rs(d,ec)})}
  const fin=[];for(let i=0;i<per;i++)blocks.forEach(b=>fin.push(b.d[i]));for(let i=0;i<ec;i++)blocks.forEach(b=>fin.push(b.e[i]));
  const sz=17+4*v,M=[],F=[];for(let i=0;i<sz;i++){M.push(new Array(sz).fill(0));F.push(new Array(sz).fill(false))}
  const set=(r,c,val)=>{M[r][c]=val?1:0;F[r][c]=true};
  const finder=(r,c)=>{for(let i=-1;i<=7;i++)for(let j=-1;j<=7;j++){const rr=r+i,cc=c+j;if(rr<0||cc<0||rr>=sz||cc>=sz)continue;const d=Math.max(Math.abs(i-3),Math.abs(j-3));set(rr,cc,d!=2&&d!=4)}};finder(0,0);finder(0,sz-7);finder(sz-7,0);
  for(let i=8;i<sz-8;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
  AP[v].forEach(r=>AP[v].forEach(c=>{if((r==6&&c==6)||(r==6&&c==AP[v][AP[v].length-1])||(c==6&&r==AP[v][AP[v].length-1]))return;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(r+i,c+j,Math.max(Math.abs(i),Math.abs(j))!=1)}));
  set(sz-8,8,1);
  for(let i=0;i<9;i++){if(!F[8][i])set(8,i,0);if(!F[i][8])set(i,8,0)}for(let i=0;i<8;i++){if(!F[8][sz-1-i])set(8,sz-1-i,0);if(!F[sz-1-i][8])set(sz-1-i,8,0)}
  const dbits=[];fin.forEach(b=>{for(let i=7;i>=0;i--)dbits.push((b>>i)&1)});for(let i=0;i<(v>=2?7:0);i++)dbits.push(0);
  const place=()=>{let k=0,up=true;for(let c=sz-1;c>0;c-=2){if(c==6)c--;for(let n=0;n<sz;n++){const r=up?sz-1-n:n;for(let j=0;j<2;j++){const cc=c-j;if(!F[r][cc]){M[r][cc]=k<dbits.length?dbits[k]:0;k++}}}up=!up}};place();
  const MK=[(r,c)=>(r+c)%2==0,(r,c)=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2==0,(r,c)=>(r*c)%2+(r*c)%3==0,(r,c)=>((r*c)%2+(r*c)%3)%2==0,(r,c)=>((r+c)%2+(r*c)%3)%2==0];
  const fmt=(m,mask)=>{const d=(0<<3)|mask;let r=d<<10;for(let i=14;i>=10;i--)if((r>>i)&1)r^=0x537<<(i-10);const f=((d<<10)|r)^0x5412;for(let i=0;i<=5;i++)m[i][8]=(f>>i)&1;m[7][8]=(f>>6)&1;m[8][8]=(f>>7)&1;m[8][7]=(f>>8)&1;for(let i=9;i<15;i++)m[8][14-i]=(f>>i)&1;for(let i=0;i<8;i++)m[8][sz-1-i]=(f>>i)&1;for(let i=8;i<15;i++)m[sz-15+i][8]=(f>>i)&1;m[sz-8][8]=1};
  const pen=m=>{let p=0;for(let r=0;r<sz;r++){for(const g of [0,1]){let run=1;for(let c=1;c<sz;c++){const a=g?m[c][r]:m[r][c],b=g?m[c-1][r]:m[r][c-1];if(a==b){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}}
   for(let r=0;r<sz-1;r++)for(let c=0;c<sz-1;c++){const a=m[r][c];if(a==m[r][c+1]&&a==m[r+1][c]&&a==m[r+1][c+1])p+=3}
   const pt=[1,0,1,1,1,0,1,0,0,0,0],pt2=pt.slice().reverse();for(let r=0;r<sz;r++)for(let c=0;c<=sz-11;c++){for(const g of [0,1]){const s=[];for(let k=0;k<11;k++)s.push(g?m[c+k][r]:m[r][c+k]);if(s.every((x,i)=>x==pt[i])||s.every((x,i)=>x==pt2[i]))p+=40}}
   let dk=0;m.forEach(r=>r.forEach(x=>dk+=x));p+=Math.floor(Math.abs(dk*20-sz*sz*10)/(sz*sz))*10;return p};
  let best=null,bp=1e9;for(let mk=0;mk<8;mk++){if(fm!=null&&mk!=fm)continue;const m=M.map(r=>r.slice());for(let r=0;r<sz;r++)for(let c=0;c<sz;c++)if(!F[r][c]&&MK[mk](r,c))m[r][c]^=1;fmt(m,mk);const p=pen(m);if(p<bp){bp=p;best=m}}
  return best}
 function svg(text,px){const m=make(text),n=m.length,q=4;let d='';m.forEach((r,y)=>{let x=0;while(x<n){if(r[x]){let e=x;while(e<n&&r[e])e++;d+=`M${x+q} ${y+q}h${e-x}v1h${x-e}z`;x=e}else x++}});return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*q} ${n+2*q}" shape-rendering="crispEdges" width="${px||100}" height="${px||100}"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
 return{make,svg}})();

// ---- Report verification code + WhatsApp hand-off (item 4)
const VC_AL='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function vcChk(s){let a=0;for(const ch of s)a=(a*31+VC_AL.indexOf(ch)+1)%1021;return VC_AL[a%32]+VC_AL[Math.floor(a/32)%32]}
function vcKey(){const b=new Uint8Array(16);crypto.getRandomValues(b);return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function vcNew(){const b=new Uint8Array(10);crypto.getRandomValues(b);let s='';b.forEach(x=>s+=VC_AL[x%32]);return s+vcChk(s)}
function vcFmt(c){return c.slice(0,5)+'-'+c.slice(5,10)+'-'+c.slice(10)}
function vcParse(t){t=String(t||'').toUpperCase().replace(/^\s*(QLS|LABPRO)\s*:/,'').replace(/[^A-Z0-9]/g,'');if(t.length!=12)return null;for(const ch of t)if(VC_AL.indexOf(ch)<0)return null;return{code:t,ok:vcChk(t.slice(0,10))==t.slice(10)}}
function vcCanon(v,ks){const p=S.patients.find(x=>x.id==v.pid)||{};const T=targets(v,ks||v.items.map((_,k)=>k));
 return JSON.stringify([v.id,p.code,p.name,p.dob,p.age,p.sex,T.map(i=>[i.name,i.res,i.unit,(i.sub||[]).map(x=>[x.name,x.res,x.unit]),i.comment||'']),v.rnote||''])}
function vcHash(v,ks){const s=vcCanon(v,ks);
 let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0')}
function vcScope(ks){return ks?ks.slice().sort((a,b)=>a-b).join(','):'all'}
function vcIssue(v,ks){const sc=vcScope(ks),h=vcHash(v,ks);v.vcs=v.vcs||[];let c=v.vcs.find(x=>x.sc==sc&&!x.sup&&x.h==h);if(c)return c;
 v.vcs.forEach(x=>{if(x.sc==sc&&!x.sup)x.sup=Date.now()});
 let code;do{code=vcNew()}while(S.visits.some(x=>(x.vcs||[]).some(y=>y.code==code)));
 c={code,h,sc,k:vcKey(),t:Date.now(),by:(typeof audUser=='function'?audUser():'')};v.vcs.push(c);save();if(typeof qvKick=='function')qvKick();return c}
function vcFind(code){for(const v of S.visits){const c=(v.vcs||[]).find(y=>y.code==code);if(c)return{v,c}}return null}
function vcState(v,c){if(c.sup)return'sup';const ks=c.sc=='all'?null:c.sc.split(',').map(Number);if(!(v.status>=4||(ks&&ks.every(k=>okI(v,k)))))return'chg';try{return vcHash(v,ks)==c.h?'ok':'chg'}catch(e){return'chg'}}
function vcBlock(v,ks,ok){if(!ok||window._cssOnly||S.settings.vqOn===false)return'';let c;try{c=vcIssue(v,ks)}catch(e){return''}
 const d=new Date(c.t),ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 let pay='QLS:'+vcFmt(c.code),on=false,svg='';if(typeof qvOn=='function'&&qvOn()){try{svg=QR.svg(qvUrl(c.code,c),'19mm');on=true}catch(e){svg=''}}
 if(!svg)svg=QR.svg(pay,'19mm');
 const txt=on?`<b>Report verification</b><br>Scan the QR code, or open the web address printed below, to confirm that this report was issued by this laboratory and has not been changed. The page shows no results and no personal data.<br><span class="vc">${esc(qvUrl(c.code).replace(/^https?:\/\//,''))}</span>`:`<b>Report verification</b><br>Code: <span class="vc">${vcFmt(c.code)}</span><br>Issued ${ds}. To confirm this report, give the code to the issuing laboratory. The code contains no patient data.`;
 return `<div class="vq">${svg}<div class="vt">${txt}</div></div>`}
function vcMini(v,ks,ok){if(!ok||window._cssOnly||S.settings.vqOn===false)return'';let c;try{c=vcIssue(v,ks)}catch(e){return''}
 let on=false,svg='';if(typeof qvOn=='function'&&qvOn()){try{svg=QR.svg(qvUrl(c.code,c),'13mm');on=true}catch(e){svg=''}}
 if(!svg)svg=QR.svg('QLS:'+vcFmt(c.code),'12mm');
 const t=on?esc(qvUrl(c.code).replace(/^https?:\/\//,'')):vcFmt(c.code);
 return `<div class="pqr">${svg}<div class="pqt"><b>Scan to verify this report</b><br><span class="vc">${t}</span></div></div>`}
const VCT={ok:['#1b5e20','#e8f5e9','صالح','الكود صادر من هذا المعمل، ونتائج التقرير الحالية في النظام مطابقة لما صدر وقت الإصدار.'],
 chg:['#b71c1c','#ffebee','النتائج تغيّرت بعد الإصدار','الكود صادر من هذا المعمل، لكن النتائج الحالية لا تطابق ما صدر (تعديل أو إعادة فتح). راجع سجل التدقيق.'],
 sup:['#8a5a00','#fff3e0','كود قديم','تم إصدار كود أحدث لنفس التقرير بعد تعديل. التقرير المطبوع بهذا الكود لا يطابق النسخة الحالية.'],
 bad:['#b71c1c','#ffebee','كود غير صحيح','الكود به خطأ في الكتابة (فشل فحص الأرقام). أعد إدخاله.'],
 nf:['#b71c1c','#ffebee','غير موجود','لا يوجد تقرير بهذا الكود في هذا المعمل.']};
function vfCheck(val,el0){const el=el0||$('#vfres');if(!el)return;let raw=val!=null?val:(($('#vf_c')||{}).value);{const um=String(raw||'').match(/\/v\/([A-Za-z0-9-]{12,16})/);if(um)raw=um[1]}const q=vcParse(raw);const box=(k,x)=>{const t=VCT[k];el.innerHTML=`<div style="background:${t[1]};color:#111;border-right:6px solid ${t[0]};border-radius:6px;padding:6px 10px"><b style="color:${t[0]};font-size:15px">${t[2]}</b><div style="margin-top:3px">${t[3]}</div>${x||''}</div>`};
 if(!String(raw||'').trim()){el.innerHTML='';return}
 if(!q||!q.ok)return box('bad');const f=vcFind(q.code);if(!f)return box('nf');const p=pat(f.v.pid),st=vcState(f.v,f.c),d=new Date(f.c.t);
 box(st,`<div style="margin-top:6px;font-size:13px;color:#111;line-height:1.6">المريض: <b>${esc(p.name||'')}</b> ${esc(p.code||'')} | الزيارة: ${esc(f.v.no||'')}<br>الإصدار: <span dir="ltr" style="unicode-bidi:embed">${d.toLocaleString('en-GB')}</span> | بواسطة: ${esc(f.c.by||'')} | ${f.c.sc=='all'?'التقرير كاملاً':'جزء من التقرير'}${typeof qvOn=='function'&&qvOn()?' | الخادم: '+(f.c.up?(qvPend(f.v,f.c)?'بانتظار تحديث الحالة':'مزامَن'):'بانتظار الرفع'):''}</div>`)}
function vfView(){const s=S.settings;return `<div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><button class="s" onclick="sset='';draw()" style="margin:0">→ الإعدادات</button><h3 style="margin:0">التحقق من التقارير والواتساب</h3><span style="flex:1"></span><button class="g" onclick="saveSet();alert('تم الحفظ')" style="margin:0">حفظ</button></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:1100px"><div class="card"><b>التحقق من كود تقرير</b><div style="display:flex;gap:6px;margin-top:6px"><input id="vf_c" dir="ltr" placeholder="XXXXX-XXXXX-XX" style="flex:1;font-family:Consolas,monospace;letter-spacing:1px" onkeydown="if(event.key=='Enter')vfCheck()" oninput="vfCheck()"><button class="g" onclick="vfCheck()" style="margin:0">تحقق</button></div><div id="vfres" style="margin-top:8px;min-height:40px"></div>
<div style="font-size:12px;opacity:.85;margin-top:8px;line-height:1.5"><b>ماذا يتحقق هذا الفحص؟</b> أن هذا المعمل أصدر تقريرًا بهذا الكود، وأن النتائج المسجلة الآن في البرنامج ما زالت مطابقة لما صدر. هو فحص تغيّر وليس توقيعًا رقميًا، ولا يثبت سلامة ملف PDF نفسه. يعمل بدون إنترنت ومن داخل هذا المعمل فقط، ولا توجد جهة عامة للتحقق. الكود عشوائي ولا يحتوي أي بيانات مريض.</div></div>
<div class="card"><b>الإعدادات</b>${sCk('s_vq',s.vqOn!==false,'طباعة رمز التحقق (QR) على التقارير المعتمدة')}<label style="margin-top:8px">رمز الدولة لأرقام الواتساب (بدون +)</label><input id="s_wc" dir="ltr" value="${esc(s.waCC||'20')}" style="max-width:120px"><label style="margin-top:8px">نص رسالة الواتساب <span style="font-weight:400;opacity:.8">({lab} اسم المعمل، {code} كود التحقق، {name} اسم المريض)</span></label><textarea id="s_wt" rows="4">${esc(s.waTpl==null?WA_TPL:s.waTpl)}</textarea><div style="font-size:12px;opacity:.85;margin-top:6px;line-height:1.5">الزر يفتح محادثة واتساب برسالة جاهزة فقط. ملف PDF يُحفظ من البرنامج ثم يُرفق يدويًا داخل واتساب. البرنامج لا يعرف هل أُرسلت الرسالة فعلًا.</div></div></div>`}
// ---- WhatsApp
const WA_TPL='السلام عليكم، تقرير نتائج التحاليل الخاص بكم من {lab} جاهز. رمز التحقق من التقرير: {code}';
function waPhone(raw){const cc=String(S.settings.waCC||'20').replace(/\D/g,'')||'20';let r=String(raw||'').trim(),plus=r.startsWith('+'),d=r.replace(/\D/g,'');if(!d)return'';if(plus)return d;if(d.startsWith('00'))return d.slice(2);if(d.startsWith('0'))return cc+d.slice(1);if(d.startsWith(cc)&&d.length>=cc.length+9)return d;return cc+d}
function waMsg(tpl,v,code){const p=pat(v.pid),s=S.settings;return String(tpl).split('{name}').join(p.name||'').split('{lab}').join(s.name||'').split('{code}').join(code?vcFmt(code):'').replace(/[:：]\s*$/,'').trim()}
function waUrl(phone,msg){return 'https://wa.me/'+phone+'?text='+encodeURIComponent(msg)}
function waOpen(id){const v=S.visits.find(x=>x.id==id);if(!v||v.status<4)return alert('اعتمد النتائج الأول');const p=pat(v.pid);let code='',lnk='';if(S.settings.vqOn!==false){try{const cc=vcIssue(v,null);code=cc.code;if(typeof qvOn=='function'&&qvOn())lnk=qvUrl(cc.code,cc)}catch(e){}}
 let o=$('#dlg');if(!o){o=document.createElement('div');o.id='dlg';document.body.appendChild(o)}
 const tpl=S.settings.waTpl==null?WA_TPL:S.settings.waTpl;
 o.innerHTML=`<div class="db" style="width:min(560px,94vw)"><div class="dm"><b>إرسال التقرير عبر واتساب</b></div><label style="color:inherit">رقم المريض (يمكن تعديله)</label><input id="wa_p" dir="ltr" value="${esc(p.phone||'')}" style="width:100%;color:#111;background:#fff;padding:4px" oninput="waUp()"><div id="wa_n" style="font-size:12px;margin:2px 0 4px"></div><label style="color:inherit">الرسالة</label><textarea id="wa_m" rows="4" style="width:100%;color:#111;background:#fff;padding:4px">${esc(waMsg(tpl,v,code)+(lnk?'\n'+lnk:''))}</textarea>
<div style="font-size:12px;line-height:1.5;margin-top:6px;opacity:.9">الخطوات: (1) احفظ ملف PDF. (2) افتح واتساب، ثم أرفق الملف يدويًا من مكان حفظه واضغط إرسال. الزر لا يرسل شيئًا بنفسه، والبرنامج لا يعرف هل تم الإرسال. تأكد من الرقم قبل الإرسال.</div>
<div class="dbt"><button class="s" id="wa_pdf">1) حفظ PDF</button><button class="g" id="wa_go">2) فتح واتساب</button><button class="s" id="wa_x">إغلاق</button></div></div>`;o.style.display='flex';waUp();
 const close=()=>{o.style.display='none';o.innerHTML=''};$('#wa_x').onclick=close;$('#wa_pdf').onclick=()=>pdfReport(id);
 $('#wa_go').onclick=()=>{const ph=waPhone($('#wa_p').value);if(ph.length<8||ph.length>15)return alert('رقم غير صالح');const msg=$('#wa_m').value.trim();if(!msg)return alert('الرسالة فارغة');
  audLog('wa','فتح محادثة واتساب',(p.code||'')+' '+(p.name||'')+' | زيارة '+v.no,'رقم ***'+ph.slice(-3)+(code?' | كود '+vcFmt(code):'')+' | تم فتح المحادثة فقط، الإرسال الفعلي يدوي');save();
  const u=waUrl(ph,msg);if(window.LP&&LP.openUrl)LP.openUrl(u).then(r=>{if(r&&!r.ok)alert('تعذر فتح واتساب')});else window.open(u,'_blank','noopener')}}
function waUp(){const e=$('#wa_p'),n=$('#wa_n');if(!e||!n)return;const ph=waPhone(e.value);n.innerHTML=ph.length>=8&&ph.length<=15?'سيُرسل إلى: <b dir="ltr" style="unicode-bidi:isolate;display:inline-block">+'+ph+'</b>':'<span style="color:#e57373">رقم غير مكتمل</span>'}

// ---- e-mail / SMS (opens the default app with a ready message; nothing is sent automatically)
function sendOpen(id,kind){const v=S.visits.find(x=>x.id==id);if(!v||v.status<4)return alert('اعتمد النتائج الأول');const p=pat(v.pid)||{},s=S.settings,m=s.msg||{};const em=kind=='em';
 const fill=t=>String(t).split('{name}').join(p.name||'').split('{lab}').join(s.name||'').split('{pass}').join(opt('rpw',false)?ensureRpw(v):'').replace(/[:：]\s*$/,'').trim();
 let o=$('#dlg');if(!o){o=document.createElement('div');o.id='dlg';document.body.appendChild(o)}
 o.innerHTML=`<div class="db" style="width:min(560px,94vw)"><div class="dm"><b>${em?'إرسال التقرير بالبريد الإلكتروني':'إرسال رسالة نصية SMS'}</b></div><label style="color:inherit">${em?'البريد الإلكتروني للمريض':'رقم المريض'}</label><input id="sd_a" dir="ltr" value="${em?'':esc(p.phone||'')}" style="width:100%;color:#111;background:#fff;padding:4px">${em?`<label style="color:inherit">العنوان</label><input id="sd_s" style="width:100%;color:#111;background:#fff;padding:4px" value="${esc(fill(m.sub==null?MSG_SUB:m.sub))}">`:''}<label style="color:inherit">الرسالة</label><textarea id="sd_m" rows="4" style="width:100%;color:#111;background:#fff;padding:4px">${esc(fill(em?(m.em==null?MSG_EM:m.em):(m.sms==null?MSG_SMS:m.sms)))}</textarea>
<div style="font-size:12px;line-height:1.5;margin-top:6px;opacity:.9">${em?'احفظ ملف PDF أولًا ثم أرفقه يدويًا في رسالة البريد.':'يفتح تطبيق الرسائل المثبت على الجهاز.'} الزر لا يرسل شيئًا بنفسه والبرنامج لا يعرف هل تم الإرسال.</div><div class="dbt"><button class="s" id="sd_pdf">1) حفظ PDF</button><button class="g" id="sd_go">2) فتح ${em?'البريد':'الرسائل'}</button><button class="s" id="sd_x">إغلاق</button></div></div>`;o.style.display='flex';
 const close=()=>{o.style.display='none';o.innerHTML=''};$('#sd_x').onclick=close;$('#sd_pdf').onclick=()=>pdfReport(id);
 $('#sd_go').onclick=()=>{const a=$('#sd_a').value.trim(),b=$('#sd_m').value.trim();let u;if(em){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a))return alert('بريد إلكتروني غير صالح');u='mailto:'+encodeURIComponent(a).replace(/%40/g,'@')+'?subject='+encodeURIComponent($('#sd_s').value.trim())+'&body='+encodeURIComponent(b)}else{const ph='+'+waPhone(a);if(!/^\+\d{8,15}$/.test(ph))return alert('رقم غير صالح');u='sms:'+ph+'?body='+encodeURIComponent(b)}
  audLog(em?'mail':'sms',em?'فتح رسالة بريد':'فتح رسالة SMS',(p.code||'')+' '+(p.name||'')+' | زيارة '+v.no,'تم الفتح فقط، الإرسال يدوي');save();if(window.LP&&LP.openUrl)LP.openUrl(u).then(r=>{if(r&&!r.ok)alert('تعذر فتح التطبيق')});else window.open(u,'_blank','noopener')}}
