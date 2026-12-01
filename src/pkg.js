/* Packages (باقات) and the editable Routine (R) list. Demo content: needs specialist review. */
(function(){
const CK1=['ALT (SGPT)','AST (SGOT)','Urea','Creatinine','Glucose Random (RBS)','Cholesterol Total','Triglycerides','HCV Ab','HBsAg','HIV 1/2 Ag/Ab (4th gen)','Urine Complete Analysis (CUE)'];
const CK2=CK1.concat(['CBC with Differential','HbA1c','Uric Acid','HDL Cholesterol','LDL Cholesterol (Calculated)','TSH','Bilirubin Total']);
const CK3=CK2.concat(['Ferritin','Vitamin D 25-OH','Vitamin B12','Calcium Total','ESR (Westergren)','hs-CRP','Sodium (Na)','Potassium (K)','GGT','Albumin']);
const DEF=[
['فحص شامل 1',550,CK1],['فحص شامل 2',950,CK2],['فحص شامل 3',1450,CK3],
['باقة العظام',700,['Calcium Total','Phosphorus','Vitamin D 25-OH','Parathyroid Hormone (PTH)','Magnesium']],
['باقة الغدة الدرقية',480,['TSH','Free T4 (FT4)','Free T3 (FT3)','Anti-TPO']],
['باقة تساقط الشعر',900,['CBC with Differential','Ferritin','TSH','Vitamin D 25-OH','Vitamin B12','Zinc','Testosterone Total','DHEA-S','Prolactin']],
['باقة الأنيميا',520,['CBC with Differential','Ferritin','TIBC','Vitamin B12','Folate (Serum)','Reticulocyte Count']],
['باقة السكر',430,['HbA1c','Glucose Fasting (FBS)','Creatinine','Microalbumin (Urine)','Cholesterol Total','Triglycerides']],
['باقة الكبد',380,['ALT (SGPT)','AST (SGOT)','GGT','Bilirubin Total','Bilirubin Direct','Albumin','Total Protein']],
['باقة الخصوبة (سيدات)',1100,['FSH','LH','Prolactin','Estradiol (E2)','AMH','TSH']]];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R2=n=>Math.round((+n||0)*100)/100;
window.pkSeed=function(){let ch=false;if(!S.packages){S.packages=DEF.map(d=>({id:uid(),name:d[0],price:d[1],dpct:0,damt:0,items:d[2].slice()}));ch=true}
 if(!S.routine){S.routine=ROUTINE.slice();ch=true}return ch};
window.rtSet=function(){return new Set(S.routine||ROUTINE)};
const byName=n=>S.tests.find(t=>t.name==n);
const pkDisc=p=>Math.min(Math.max(0,+p.price||0),R2((+p.price||0)*Math.min(100,+p.dpct||0)/100+(+p.damt||0)));
window.pkDisc=pkDisc;
window.pkNet=p=>Math.max(0,R2((+p.price||0)-pkDisc(p)));
const pkCount=p=>(p.items||[]).filter(n=>byName(n)).length;
/* ---------- reception ---------- */
window.renderPkPick=function(){const e=$('#pickl');if(!e)return;const q=($('#r_t')?val('r_t'):'').trim().toLowerCase();const have=new Set(draft.items.map(i=>i.pk).filter(Boolean));
 const L=(S.packages||[]).filter(p=>!q||(p.name||'').toLowerCase().includes(q));
 e.innerHTML=L.map(p=>`<div class="pi ${have.has(p.id)?'on':''}${window.pickP==p.id?' sel':''}" data-pid="${p.id}" onclick="pickPSel('${p.id}')" ondblclick="addPackage('${p.id}')"><span>${E(p.name)} <small style="opacity:.7">(${pkCount(p)})</small></span><span><small>${money(pkDisc(p)?window.pkNet(p):+p.price||0)}</small> ${have.has(p.id)?'✓':''}</span></div>`).join('')||'<p style="padding:10px;color:#888">لا توجد باقات</p>';
 const c=$('#r_cnt');if(c)c.textContent=L.length+' / '+(S.packages||[]).length};
window.addPackage=function(id){keep();const p=(S.packages||[]).find(x=>x.id==id);if(!p||draft.items.some(i=>i.pk==id))return;
 const ts=(p.items||[]).map(byName).filter(Boolean);if(!ts.length)return alert('الباقة فارغة');
 const ids=new Set(ts.map(t=>t.id));draft.items=draft.items.filter(i=>!ids.has(i.tid)||i.pk);
 ts.forEach((t,k)=>{const c=JSON.parse(JSON.stringify(t));delete c.id;delete c.subRaw;Object.assign(c,{tid:t.id,res:'',pk:p.id,price:0});if(c.sub)c.sub.forEach(x=>x.res='');
  if(k==0)Object.assign(c,{pkp:1,price:+p.price||0,pkn:p.name,pkc:ts.length,pkd:pkDisc(p)});draft.items.push(c)});
 keep();renderPick();renderChosen();renderBill();renderClin()};
window.rmPkg=function(id){if(draft.editVid&&draft.items.some(i=>i.pk==id&&hasRes(i))){alert('بعض تحاليل الباقة عليها نتائج');return}draft.items=draft.items.filter(i=>i.pk!=id);renderPick();renderChosen();renderBill();renderClin()};
window.chosenPk=function(i,items){const n=items.filter(x=>x.pk==i.pk).length;let r=`<tr style="background:#e7f0fa" ondblclick="rmPkg('${i.pk}')"><td>${E(i.pkn||i.name)} <small>(باقة، ${n} تحليل)</small></td><td>${money(i.price)}</td><td class="xo"></td><td style="width:30px"></td></tr>`;
 if(+i.pkd>0)r+=`<tr style="background:#fff7e0" ondblclick="rmPkg('${i.pk}')"><td>خصم الباقة</td><td>- ${money(i.pkd)}</td><td></td><td></td></tr>`;return r};
window.pkGroupRows=function(items){const out=[];items.forEach(i=>{if(i.pk){if(i.pkp){const n=items.filter(x=>x.pk==i.pk).length;out.push({name:(i.pkn||i.name)+' (باقة، '+n+' تحليل)',price:+i.price||0});if(+i.pkd>0)out.push({name:'خصم الباقة',price:-(+i.pkd),neg:1})}}else out.push({name:i.name,price:+i.price||0})});return out};
/* ---------- tests page tabs ---------- */
window.ttab=window.ttab||'full';window.pkE=window.pkE||{sel:'',q:''};
function tabsBar(){return `<div class="ptabs">${[['full','القائمة الكاملة ('+S.tests.length+')'],['pk','الباقات ('+(S.packages||[]).length+')'],['rt','الروتينية ('+(S.routine||[]).length+')']].map(a=>`<button class="k-${a[0]}${ttab==a[0]?' on':''}" onclick="ttab='${a[0]}';pkE.q='';draw()">${a[1]}</button>`).join('')}</div>`}
const CSS=`<style>.ptabs{display:flex;gap:6px;margin:0 0 8px}.ptabs button{display:inline-flex;align-items:center;justify-content:center;height:34px;padding:0 18px;border-radius:8px;border:1px solid #9bb7d4;background:#e3ecf7;color:#0b3a66;font-weight:700;font-size:13px;line-height:1;letter-spacing:.2px;margin:0;cursor:pointer}
.ptabs button.k-pk{background:#fdf1dc;border-color:#e2c08c;color:#96590a}
.ptabs button.k-rt{background:#e5f3ea;border-color:#9dc9b0;color:#166b3a}
.ptabs button.on{color:#fff}
.ptabs button.k-full.on{background:#0b5394;border-color:#0b5394;box-shadow:0 0 0 2px #b6cde6}
.ptabs button.k-pk.on{background:#b26a00;border-color:#b26a00;box-shadow:0 0 0 2px #ecd0a4}
.ptabs button.k-rt.on{background:#1b7a43;border-color:#1b7a43;box-shadow:0 0 0 2px #b7d9c5}
.pke{display:grid;grid-template-columns:300px minmax(0,1fr) 340px;gap:10px;height:calc(calc(100*var(--vh,1vh)) - 40px - 32px - 60px);min-height:0}.pke .cd{background:#fff;border:1px solid #d5dde8;border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;min-height:0;overflow:hidden;color:#1d2733}.pke .cd h4{margin:0 0 6px;padding-bottom:3px;border-bottom:2px solid #0b5394;color:#0b3a66;font-size:13px;display:flex;justify-content:space-between;align-items:center}.pke .sc{flex:1;min-height:0;overflow:auto}
.pke .pk{display:flex;justify-content:space-between;padding:7px 8px;border-bottom:1px solid #edf1f6;border-radius:5px;cursor:pointer}.pke .pk.on{background:#dcebfa}.pke .pk small{color:#5b6b7c}.pke .tt{display:flex;justify-content:space-between;align-items:center;background:#f3f8f4;border-radius:6px;margin:3px 0;padding:4px 10px}.pke .tt button{margin:0;padding:0 8px;height:24px}.pke .rw{display:flex;justify-content:space-between;padding:5px 8px;border-bottom:1px solid #edf1f6;cursor:pointer;border-radius:5px}.pke .rw.sel{background:#dbeafa}.pke .tt{cursor:pointer}.pke .rw b{color:#1b7a43}
.pke .fg{display:grid;gap:8px;grid-template-columns:repeat(4,1fr);margin-bottom:6px;background:#f3f8fc;border-radius:6px;padding:6px}.pke label{font-size:11px;color:#5b6b7c;display:block}.pke input{width:100%}.pke .net{background:#e7f6ec;font-weight:700;border-radius:5px;padding:5px 8px;color:#1b7a43}
body.night .pke .cd{background:#fff}</style>`;
const pkSel=()=>(S.packages||[]).find(p=>p.id==pkE.sel);
window.pkPick=function(id){pkE.sel=id;draw()};
window.pkNew=function(){const p={id:uid(),name:'باقة جديدة',price:0,dpct:0,damt:0,items:[]};S.packages.push(p);pkE.sel=p.id;save();draw()};
window.pkDup=function(){const p=pkSel();if(!p)return;const c=JSON.parse(JSON.stringify(p));c.id=uid();c.name=p.name+' (نسخة)';S.packages.push(c);pkE.sel=c.id;save();draw()};
window.pkDel=function(){const p=pkSel();if(!p||!confirm('حذف الباقة "'+p.name+'"؟'))return;S.packages=S.packages.filter(x=>x.id!=p.id);pkE.sel='';save();draw()};
window.pkSet=function(k,v){const p=pkSel();if(!p)return;if(k=='name')p.name=v.trim()||p.name;else{p[k]=Math.max(0,+v||0);if(k=='dpct'){p.dpct=Math.min(100,p.dpct);p.damt=0}if(k=='damt'){p.dpct=0}}save();draw()};
window.pkAdd=function(tid){const p=pkSel(),t=S.tests.find(x=>x.id==tid);if(!p||!t||p.items.includes(t.name))return;p.items.push(t.name);save();draw()};
window.pkRm=function(i){const p=pkSel();if(!p)return;p.items.splice(i,1);save();draw()};
window.pkSearch=function(q,where){pkE.q=q;const e=$('#pksr');if(e)e.innerHTML=srRows(q,where)};
function srRows(q,where){q=(q||'').trim().toLowerCase();const cur=where=='rt'?new Set(S.routine):new Set((pkSel()||{items:[]}).items);
 const L=S.tests.filter(t=>!HID_COMP.has(t.name)&&!cur.has(t.name)&&(!q||t.name.toLowerCase().includes(q))).slice(0,60);
 return L.map(t=>`<div class="rw${pkE.k==t.id?' sel':''}" data-tid="${t.id}" onclick="pkRow('${t.id}')" ondblclick="${where=='rt'?'rtAdd':'pkAdd'}('${t.id}')"><span>${E(t.name)}</span></div>`).join('')||'<p style="padding:8px;color:#888">لا توجد نتائج</p>'}
window.pkRow=function(tid){pkE.k=tid;document.querySelectorAll('#pksr .rw').forEach(r=>r.classList.toggle('sel',r.dataset.tid==tid))};
window.pkEnter=function(where){if(pkE.k){(where=='rt'?rtAdd:pkAdd)(pkE.k);pkE.k='';return}const f=document.querySelector('#pksr .rw');if(f)f.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))};
window.rtAdd=function(tid){const t=S.tests.find(x=>x.id==tid);if(!t||S.routine.includes(t.name))return;S.routine.push(t.name);save();draw()};
window.rtRm=function(i){S.routine.splice(i,1);save();draw()};
window.rtReset=function(){if(!confirm('إرجاع القائمة الروتينية للقائمة الأصلية؟'))return;S.routine=ROUTINE.slice();save();draw()};
function pkView(){if(!pkSel()&&S.packages.length)pkE.sel=S.packages[0].id;const p=pkSel();
 const list=S.packages.map(x=>`<div class="pk ${x.id==pkE.sel?'on':''}" onclick="pkPick('${x.id}')"><span>${E(x.name)}</span><small>${pkCount(x)}</small></div>`).join('');
 let mid='<p style="padding:20px;color:#888">لا توجد باقة مختارة</p>',right='';
 if(p){const sum=p.items.reduce((a,n)=>a+(+(byName(n)||{}).price||0),0);
  mid=`<h4><span>محتوى الباقة</span><span><button class="s" onclick="pkDup()">نسخ</button> <button class="r" onclick="pkDel()">حذف الباقة</button></span></h4><div><label>اسم الباقة</label><input value="${E(p.name)}" onchange="pkSet('name',this.value)"></div>
  <div class="fg" style="margin-top:6px"><div><label>سعر الباقة الثابت (جنيه)</label><input type="number" min="0" step="any" value="${p.price||0}" onchange="pkSet('price',this.value)"></div><div><label>خصم الباقة %</label><input type="number" min="0" max="100" step="any" value="${p.dpct||''}" onchange="pkSet('dpct',this.value)"></div><div><label>خصم الباقة (جنيه)</label><input type="number" min="0" step="any" value="${p.damt||(p.dpct?pkDisc(p):'')}" onchange="pkSet('damt',this.value)"></div><div><label>السعر بعد الخصم</label><div class="net">${money(window.pkNet(p))}</div></div></div>
  <label>التحاليل داخل الباقة (${p.items.length})</label><div class="sc">${p.items.map((n,i)=>`<div class="tt" ondblclick="pkRm(${i})"><span>${E(n)}${byName(n)?'':' <small style="color:#b3261e">(غير موجود بالكتالوج)</small>'}</span></div>`).join('')||'<p style="color:#888;padding:6px">لا توجد تحاليل</p>'}</div>`;
  const dd=pkDisc(p);right=`<h4><span>إضافة تحليل للباقة</span></h4><input placeholder="ابحث في كل التحاليل (${S.tests.length})" value="${E(pkE.q)}" oninput="pkSearch(this.value,'pk')" onkeydown="if(event.key=='Enter'){pkEnter('pk')}"><div class="sc" id="pksr" style="margin-top:6px">${srRows(pkE.q,'pk')}</div>
  <div style="margin-top:8px;border-top:2px solid #0b5394;padding-top:6px"><b style="color:#0b3a66">شكل الباقة في حساب المريض</b><div class="tt" style="background:#e7f0fa"><span>${E(p.name)} (باقة، ${pkCount(p)} تحليل)</span><b>${money(+p.price||0)}</b></div>${dd>0?`<div class="tt" style="background:#fff7e0"><span>خصم الباقة</span><b>- ${money(dd)}</b></div>`:''}<div class="tt" style="background:#f3f6fa"><span>الصافي</span><b>${money(window.pkNet(p))}</b></div></div>`}
 return CSS+tabsBar()+`<div class="pke"><div class="cd"><h4><span>الباقات (${S.packages.length})</span><button class="g" onclick="pkNew()">+ باقة جديدة</button></h4><div class="sc">${list}</div></div><div class="cd">${mid}</div><div class="cd">${right}</div></div>`}
function rtView(){if(!Array.isArray(S.routine)||!S.routine.length)S.routine=ROUTINE.slice();return CSS+tabsBar()+`<div class="pke" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div class="cd"><h4><span>القائمة الروتينية (${(S.routine||[]).length})</span><button class="s" onclick="rtReset()">إرجاع الأصلية</button></h4><div class="sc">${(S.routine||[]).map((n,i)=>`<div class="tt" ondblclick="rtRm(${i})"><span>${E(n)}${byName(n)?'':' <small style="color:#b3261e">(غير موجود)</small>'}</span></div>`).join('')}</div></div><div class="cd"><h4><span>إضافة تحليل للقائمة الروتينية</span></h4><input placeholder="ابحث في كل التحاليل (${S.tests.length})" value="${E(pkE.q)}" oninput="pkSearch(this.value,'rt')" onkeydown="if(event.key=='Enter'){pkEnter('rt')}"><div class="sc" id="pksr" style="margin-top:6px">${srRows(pkE.q,'rt')}</div></div></div>`}
window.pkTabs=function(t0){if(ttab=='pk'){pkE.q=pkE.q||'';return pkView()}if(ttab=='rt'){return rtView()}
 const h=t0();return CSS+tabsBar()+h.replace(/<h3[^>]*>التحاليل والأسعار[^<]*<\/h3>/,'')};
})();

try{if(typeof document!=='undefined'){const _pkBoot=function(){try{if(typeof S!=='undefined'&&S&&(!Array.isArray(S.packages)||!S.packages.length||!Array.isArray(S.routine)||!S.routine.length)){if(pkSeed()){try{save()}catch(e){}}}}catch(e){}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_pkBoot);else setTimeout(_pkBoot,0)}}catch(e){}
