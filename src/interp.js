// QLS interpretive comment engine (rule-based, no AI service).
// CONS.build(v,p,i,ctx) -> {t:text, spec:'Hematology', gen:bool, n:int}
// Builds a consultant-style comment from the ACTUAL abnormal values of one panel (item i)
// and, where a pattern needs it, from other results in the same visit.
// Thresholds are published general references (WHO, ADA, KDIGO, ATP III, ATA, WHO semen manual 6th ed).
// They are NOT the laboratory's own ranges. Everything here is a suggestion for the specialist to review.
(function(){
const N=x=>{const s=String(x==null?'':x).trim().replace(',','.');const m=/^[<>]?\s*(-?\d+(\.\d+)?)/.exec(s);return m?+m[1]:null};
const r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100;

const sents=x=>x.split(/(?<=[a-z0-9)%]\.)\s+(?=[A-Z])/).map(a=>a.trim()).filter(Boolean);
const trimP=x=>x.replace(/\(([^()]{45,})\)/g,(m,a)=>{const q=a.split(/,\s*/);return q.length>3?'('+q.slice(0,3).join(', ')+', etc.)':m});
const capL=(x,n)=>{x=x.replace(/\.$/,'');if(x.length<=n)return x+'.';const c=x.slice(0,n);const k=Math.max(c.lastIndexOf(', '),c.lastIndexOf('; '),c.lastIndexOf(' with '),c.lastIndexOf(' or '),c.lastIndexOf(' and '));return (k>n*0.5?c.slice(0,k):c.replace(/\s+\S*$/,''))+'.'};
const shortPara=txt=>{const L=txt.split('\n').map(a=>a.trim()).filter(Boolean);const fi=L.findIndex(a=>/^Suggested follow-up/.test(a));let fu='';if(fi>=0){const items=L.splice(fi,1)[0].replace(/^Suggested follow-up:\s*/,'').replace(/\.$/,'').split(/;\s*/);fu=capL('Suggested follow-up: '+items[0],165)}
 let out=[];if(L.length&&/^Impression/.test(L[0])){out.push(capL(sents(trimP(L.shift()))[0],230));const d=sents(L.join(' '));if(d.length)out.push(capL(trimP(d[0]),215))}
 else{const d=sents(L.join(' ')).map(trimP);let a=d[0]||'';for(let q=1;q<d.length&&(a+' '+d[q]).length<=330;q++)a+=' '+d[q];out.push(capL(a,340))}if(fu)out.push(fu);return out.join('\n')};
function cbcShort(v,p,i,ctx){
 const flag=ctx.flag;
 const mine=(i.sub||[i]).filter(l=>String(l.res==null?'':l.res).trim()!=='');
 const F=re=>{const l=mine.find(x=>re.test(String(x.name||'').trim()));return l?flag(l,p):''};
 const hb=F(/^hemoglobin$/i),mcv=F(/^mcv$/i),mch=F(/^mch$/i),mchc=F(/^mchc$/i);
 const wbc=F(/^wbc( count)?$/i),plt=F(/^platelets?( count)?$/i);
 const neut=F(/^neutrophils?(\s*%)?$/i),lym=F(/^lymphocytes?(\s*%)?$/i),eos=F(/^eosinophils?(\s*%)?$/i);
 const anyAbn=mine.some(l=>flag(l,p));
 if(hb=='L'){
  if(mcv=='L'){const _rc=mine.find(x=>/^rbc$/i.test(String(x.name||'').trim())),_rdw=mine.find(x=>/^rdw-cv$/i.test(String(x.name||'').trim()));const _rcH=_rc?(flag(_rc,p)=='H'||N(_rc.res)>=5):false,_rdwN=_rdw?!flag(_rdw,p):false;if(_rcH&&_rdwN)return 'Microcytic hypochromic anaemia with a raised red cell count and normal RDW. Thalassaemia trait should be excluded with iron studies.';return 'Microcytic hypochromic anemia, most suggestive of iron deficiency. Correlation with ferritin and iron studies is advised.';}
  if(mcv=='H')return 'Macrocytic anemia. Vitamin B12 and folate assessment is recommended, with film review for oval macrocytes and hypersegmented neutrophils.';
  return 'Normocytic anemia; clinical correlation and a reticulocyte count are advised.';
 }
 if(wbc=='H'&&neut=='H')return 'Neutrophilic leukocytosis consistent with an acute inflammatory or bacterial process. Clinical correlation is advised.';
 if(wbc=='H'&&lym=='H')return 'Lymphocytosis, most often reactive to a viral infection. Film review is suggested if the finding persists.';
 if(eos=='H')return 'Eosinophilia; allergic and parasitic causes are the usual considerations.';
 if(plt=='L')return 'Thrombocytopenia; bleeding risk should be assessed and a film reviewed to exclude platelet clumping.';
 if(plt=='H')return 'Thrombocytosis; reactive causes are most common, and a primary myeloproliferative process is considered only if the finding persists.';
 if(!anyAbn)return 'Blood counts are within the reference limits for age and sex.';
 return '';
}

function cbcAlerts(v,p,i,ctx){
 const flag=ctx.flag,range=ctx.range;
 const mine=(i.sub||[i]).filter(l=>String(l.res==null?'':l.res).trim()!=='');
 const G=re=>{const l=mine.find(x=>re.test(String(x.name||'').trim()));if(!l)return null;const n=N(l.res);if(n==null)return null;const rg=range?range(l,p):null;return{l,v:n,f:flag(l,p),lo:rg?rg[0]:null,hi:rg?rg[1]:null}};
 const Hb=G(/^hemoglobin$/i),RBC=G(/^rbc$/i),MCV=G(/^mcv$/i),MCH=G(/^mch$/i),RDW=G(/^rdw-cv$/i),PLT=G(/^platelets?$/i),PCT=G(/^pct$/i);
 const b=x=>'<b>'+x+'</b>';
 const out=[];
 const MI=(MCV&&RBC&&RBC.v)?MCV.v/RBC.v:null;
 if(Hb&&MCV&&MCH&&Hb.f=='L'&&MCV.f=='L'&&MCH.f=='L'){
  const _rbcH=!!(RBC&&(RBC.f=='H'||RBC.v>=5)),_rdwN=!!(RDW&&!RDW.f),_rbcL=!!(RBC&&RBC.f=='L'),_rdwH=!!(RDW&&RDW.f=='H');
  const _thal=_rbcH&&_rdwN,_ida=_rbcL&&_rdwH;
  const miTxt=(mz,cut)=>{const n=b(mz.toFixed(1)),c=cut?'، والقطع المعتاد 13':'';
   if(_thal)return 'Mentzer index (MCV ÷ RBC) = '+n+c+'؛ والصورة نفسها (RBC مرتفع و RDW طبيعي مع MCV و MCH منخفضين) تناسب Thalassemia trait، والرقم '+(mz>=13?'فوق القطع بشكل حدّي (borderline) ومش دليل على نقص الحديد':'أقل من القطع ويتوافق مع الصورة')+'.';
   if(_ida)return 'Mentzer index (MCV ÷ RBC) = '+n+c+'؛ والصورة نفسها (RBC منخفض و RDW مرتفع) تناسب نقص الحديد'+(mz<13?'، والرقم أقل من 13 يخالفها، فالأولوية للصورة والفيلم':'، والرقم متوافق معاها')+'.';
   return 'Mentzer index (MCV ÷ RBC) = '+n+c+'؛ المؤشرات مش ماشية في اتجاه واحد، فراجع الفيلم قبل الاعتماد على الرقم.';};
  let t='Hb '+b(Hb.v)+' و MCV '+b(MCV.v)+' و MCH '+b(MCH.v)+': نمط أنيميا مايكروسيتيك هيبوكروميك';
  if(_thal)t+='، ومع RBC '+b(RBC.v)+' مرتفع و RDW طبيعي فالصورة تناسب Thalassemia trait';
  else if(_ida)t+='، ومع RBC '+b(RBC.v)+' منخفض و RDW مرتفع فالصورة تناسب نقص الحديد';
  else t+=', يناسب نقص الحديد أو Thalassemia trait'+(RBC&&RBC.f!='L'?' (وRBC '+b(RBC.v)+' مرتفع، وده يرجّح Thalassemia trait أكتر)':'');
  t+='.';
  out.push({k:'dx',t:t});
  if(MI!=null)out.push({k:'calc',t:miTxt(MI,true)});
  out.push({k:'rec',t:'للتأكيد: Ferritin و TIBC و Serum Iron و Reticulocytes و HbA2 electrophoresis.'});
 }else if(MCV&&MCV.f=='L'&&MI!=null){
  out.push({k:'calc',t:miTxt(MI,true)});
 }
 if(PLT&&PLT.f=='H'){
  let t='الصفائح '+b(PLT.v)+' أعلى من المدى'+(PCT&&PCT.f=='H'?' مع PCT '+b(PCT.v):'')+'؛ يناسب Thrombocytosis تفاعلي (نقص حديد، عدوى أو التهاب، بعد استئصال الطحال)';
  t+='. ولو مستمر أو مع أعراض، يُرجّح معه سبب أولي (Essential thrombocythemia) ويحتاج مراجعة.';
  out.push({k:'dx',t:t});
  if(PCT&&PCT.f=='H')out.push({k:'repeat',t:'تأكد من عدم وجود Platelet clumps وأعد العد قبل اعتماد النتيجة.'});
 }
 if(RBC&&Hb&&MCV&&RDW&&(RBC.f=='H'||RBC.v>=5)&&Hb.f=='L'&&MCV.f=='L'&&!RDW.f)
  out.push({k:'conflict',t:'RBC '+b(RBC.v)+' مرتفع مع Hb منخفض و RDW طبيعي، النمط مش متوافق مع نقص الحديد المعتاد ويستدعي مراجعة الفيلم.'});
 return out;
}

// ---- Liver / Kidney function alert rules (same box as CBC) ----
function _lkG(i,p,ctx){
 const flag=ctx.flag,range=ctx.range;
 const mine=(i.sub||[i]).filter(l=>String(l.res==null?'':l.res).trim()!=='');
 return re=>{const l=mine.find(x=>re.test(String(x.name||'').trim()));if(!l)return null;const n=N(l.res);if(n==null)return null;const rg=range?range(l,p):null;return{l,v:n,f:flag(l,p),lo:rg?rg[0]:null,hi:rg?rg[1]:null}};
}
function lftAlerts(v,p,i,ctx){
 const G=_lkG(i,p,ctx),b=x=>'<b>'+x+'</b>';
 const ALT=G(/^alt\b/i),AST=G(/^ast\b/i),ALP=G(/^alp\b|^alkaline phosphatase/i),GGT=G(/^ggt\b|gamma/i),TB=G(/^bilirubin total$/i),DB=G(/^bilirubin direct$/i),ALB=G(/^albumin$/i);
 const uln=x=>(x&&x.hi)?x.hi:null;
 const out=[];let R=null;
 if(ALT&&ALP&&ALT.f=='H'&&ALP.f=='H'&&uln(ALT)&&uln(ALP))R=Math.round(((ALT.v/uln(ALT))/(ALP.v/uln(ALP)))*100)/100;
 if(R!=null){
  const mult=x=>uln(x)?(x.v/uln(x)).toFixed(2):'';
  const pat=R<2?'ركود صفراوي مش خلوي':(R<=5?'مختلط':'خلوي');
  const rel=R<2?'أقل من 2':(R<=5?'بين 2 و5':'أكبر من 5');
  out.push({k:'conflict',t:'ALT '+b(ALT.v)+' ('+mult(ALT)+'× الحد) و ALP '+b(ALP.v)+' ('+mult(ALP)+'× الحد)؛ R = '+b(R.toFixed(2))+' '+rel+'، يعني النمط '+pat+'، فراجع الأدوية والتصوير قبل تفسير الإنزيمات.'});
 }
 if(DB&&DB.f=='H'){
  out.push({k:'repeat',t:'البيليروبين المباشر '+b(DB.v)+(TB?' من إجمالي '+b(TB.v):'')+'؛ لو العينة محللة ضوئياً أعد القياس قبل اعتماد النتيجة.'});
 }
 const parts=[];
 if(ALP&&ALP.f=='H'&&GGT&&GGT.f=='H'&&(R==null||R<2)){
  parts.push('ALP '+b(ALP.v)+' و GGT '+b(GGT.v)+' أعلى من المدى'+(ALT?' مع ALT '+b(ALT.v):''));
  if(DB&&TB)parts.push('وبيليروبين مباشر '+b(DB.v)+' من إجمالي '+b(TB.v));
  if(ALB)parts.push('وألبومين '+b(ALB.v));
  out.push({k:'dx',t:'نمط ركود صفراوي: '+parts.join('، ')+'.'});
  out.push({k:'rec',t:'أضف Hepatitis B و C و ANA و Ferritin و Ultrasound على الكبد لتحديد السبب.'});
 }else if(ALT&&ALT.f=='H'&&AST&&AST.f=='H'&&(R==null||R>5)){
  out.push({k:'dx',t:'نمط خلوي: ALT '+b(ALT.v)+' و AST '+b(AST.v)+' أعلى من المدى'+(ALP?' مع ALP '+b(ALP.v):'')+'، يعني إصابة كبدية خلوية.'});
  out.push({k:'rec',t:'أضف Hepatitis B و C و ANA و Ferritin و Ultrasound على الكبد لتحديد السبب.'});
 }else if(R!=null&&R>=2&&R<=5){
  out.push({k:'dx',t:'نمط مختلط: ALT '+b(ALT.v)+' و ALP '+b(ALP.v)+' أعلى من المدى و R = '+b(R.toFixed(2))+' بين 2 و5، يعني إصابة خلوية وركودية معاً.'});
  out.push({k:'rec',t:'أضف Hepatitis B و C و ANA و Ferritin و Ultrasound على الكبد لتحديد السبب.'});
 }
 return out;
}
function kftAlerts(v,p,i,ctx){
 const G=_lkG(i,p,ctx),b=x=>'<b>'+x+'</b>';
 const CR=G(/^creatinine$/i),UR=G(/^urea$/i),BUN=G(/^bun$/i),K=G(/^potassium$/i),EGFR=G(/^egfr/i);
 const out=[];
 const bun=BUN?BUN.v:(UR?Math.round(UR.v/2.14*10)/10:null);
 const cr=CR?CR.v:null;
 const ratio=(cr&&bun)?Math.round(bun/cr*10)/10:null;
 const bunHi=BUN&&BUN.hi?BUN.hi:20;
 const crH=!!(CR&&CR.f=='H');
 const bunH=bun!=null&&bun>bunHi;
 const age=(window.CDS&&CDS.ageY)?CDS.ageY(p):null;
 let eg=EGFR?EGFR.v:null;
 if(eg==null&&cr&&age!=null){const fem=(p&&p.sex=='F');const kk=fem?0.7:0.9,al=fem?-0.241:-0.302;
  eg=142*Math.pow(Math.min(cr/kk,1),al)*Math.pow(Math.max(cr/kk,1),-1.2)*Math.pow(0.9938,age)*(fem?1.012:1);eg=Math.round(eg);}
 if(crH&&bunH&&ratio!=null&&ratio>=10&&ratio<=20){
  out.push({k:'conflict',t:'Creatinine '+b(cr)+' مرتفع و BUN '+b(bun)+' مرتفع، لكن BUN/Creatinine '+b(ratio)+' داخل المدى 10-20؛ يعني مفيش دليل على سبب قبل كلوي، والنمط أقرب لاعتلال كلوي.'});
 }
 if(K&&K.f=='H'&&crH){
  out.push({k:'repeat',t:'البوتاسيوم '+b(K.v)+' مرتفع مع كرياتينين '+b(cr)+'؛ أعد قياس البوتاسيوم ولو العينة محللة اعتبرها غير صالحة.'});
 }
 if(eg!=null&&eg<60){
  const g=eg>=45?'انخفاض بسيط (KDIGO G3a)':eg>=30?'انخفاض متوسط (KDIGO G3b)':eg>=15?'انخفاض شديد (KDIGO G4)':'فشل كلوي (KDIGO G5)';
  out.push({k:'dx',t:'eGFR '+b(eg)+' mL/min/1.73m2 '+g+(cr?' مع Creatinine '+b(cr):'')+(ratio!=null?' و BUN/Creatinine '+b(ratio)+' داخل المدى':'')+'؛ يحتاج تأكيد استمرار أكثر من 3 شهور.'});
  out.push({k:'rec',t:'أضف Urine analysis و Albumin/Creatinine ratio و Ultrasound على الكلى وتكرار وظائف الكلى بعد أسبوعين.'});
 }
 return out;
}

// ---- Lipid profile / HbA1c alert rules (same box as CBC) ----
function lipidAlerts(v,p,i,ctx){
 const G=_lkG(i,p,ctx),b=x=>'<b>'+x+'</b>';
 const TC=G(/^cholesterol total/i),TG=G(/^triglycerides/i),HDL=G(/^hdl/i),LDL=G(/^ldl/i),NHDL=G(/^non-hdl/i),RCH=G(/^cholesterol\/hdl/i),RLH=G(/^ldl\/hdl/i),RTG=G(/^tg\/hdl/i);
 const out=[];
 if(!TC||!TG||!HDL)return out;
 const tg=TG.v,ldl=LDL?LDL.v:null,nh=NHDL?NHDL.v:(TC.v-HDL.v);
 const vldlExp=tg>400?Math.round(tg/5):null;
 if(tg>400&&ldl!=null){
  const sum=Math.round((ldl+HDL.v)*10)/10;
  out.push({k:'conflict',t:'TG '+b(tg)+' أعلى من 400: LDL المحسوب '+b(ldl)+' مش بطريقة Friedewald و VLDL غير محسوب، فمجموع LDL + HDL = '+b(sum)+' مقابل Non-HDL '+b(nh)+'، والفرق '+b(Math.round((nh-sum)*10)/10)+' هو VLDL الغائب (المتوقع من TG/5 = '+b(vldlExp)+').'});
  out.push({k:'repeat',t:'TG '+b(tg)+' أعلى من 400، فمعادلة Friedewald غير صالحة: اطلب LDL مباشرًا (Direct) وأعد الدهون صائمًا 12 ساعة.'});
 }
 if(ldl!=null&&TG.f=='H'&&HDL.f=='L'&&(LDL.f=='H'||ldl>=130)){
  const parts=['LDL '+b(ldl),'TG '+b(tg),'HDL '+b(HDL.v)+' واطي'];
  const ratios=[];
  if(RCH)ratios.push('Cholesterol/HDL '+b(RCH.v));
  if(RLH)ratios.push('LDL/HDL '+b(RLH.v));
  if(RTG)ratios.push('TG/HDL '+b(RTG.v));
  out.push({k:'dx',t:'نمط تصلبي: '+parts.join(' و ')+(ratios.length?'، والنسب '+ratios.join(' و '):'')+'؛ مرتبط بأعلى خطر لأمراض الشرايين التاجية.'});
  out.push({k:'rec',t:'أضف Glucose Fasting أو HbA1c و TSH ووظائف كبد، وأعد الدهون صائمًا مع LDL مباشر بعد 4-6 أسابيع.'});
 }
 return out;
}
function hba1cAlerts(v,p,i,ctx){
 const G=_lkG(i,p,ctx),b=x=>'<b>'+x+'</b>';
 const A1=G(/^hba1c/i),EAG=G(/^estimated average glucose|^eag/i);
 const out=[];if(!A1)return out;
 const a=A1.v;
 const hb=(function(){let f=null;v.items.forEach(x=>(x.sub||[x]).forEach(l=>{if(f)return;if(/^hemoglobin$/i.test(String(l.name||'').trim())){const n=N(l.res);if(n!=null)f=n}}));return f})();
 const eg=EAG?EAG.v:null;
 if(eg!=null&&a!=null){
  const exp=Math.round((28.7*a-46.7)*10)/10;
  if(Math.abs(exp-eg)>14||Math.abs(exp-eg)/Math.max(1,exp)>0.08)
   out.push({k:'conflict',t:'eAG '+b(eg)+' mg/dL مش مطابق لـ HbA1c '+b(a)+'% (المتوقع من المعادلة '+b(exp)+')؛ راجع القيمة أو طريقة الحساب قبل اعتماد النتيجة.'});
 }
 if(hb!=null&&hb<11){
  out.push({k:'conflict',t:'HbA1c '+b(a)+'% و eAG '+b(eg!=null?eg:'—')+' mg/dL'+(eg!=null?' مطابقين للمعادلة':'')+'، لكن Hb '+b(hb)+' g/dL في CBC (أنيميا) يخلي HbA1c غير موثوق؛ الأنيميا وأمراض الهيموجلوبين والفشل الكلوي بتغيّر النتيجة.'});
  out.push({k:'repeat',t:'أعد HbA1c بطريقة HPLC وأضف Fructosamine أو متوسط جلوكوز ذاتي القياس؛ مع Hb '+b(hb)+' النتيجة الحالية مش كافية لتشخيص أو متابعة.'});
 }
 if(a>=6.5){
  out.push({k:'dx',t:'HbA1c '+b(a)+'% في مدى السكري (6.5 أو أكثر)'+(eg!=null?' و eAG '+b(eg)+' mg/dL':'')+'؛ يحتاج تأكيد بقياس تاني أو FBS 126 أو أكثر أو 2hPP 200 أو أكثر.'});
  out.push({k:'rec',t:'أضف FBS و 2hPP'+(hb!=null&&hb<11?' و CBC':'')+' و Creatinine'+(hb!=null&&hb<11?'، وابدأ علاج الأنيميا وأعد HbA1c بعد 3 شهور.':'، وأعد HbA1c بعد 3 شهور.')});
 }else if(a>=5.7){
  out.push({k:'dx',t:'HbA1c '+b(a)+'% في مدى ما قبل السكري (5.7 إلى 6.4)'+(eg!=null?' و eAG '+b(eg)+' mg/dL':'')+'؛ يحتاج تأكيد بـ FBS أو 2hPP.'});
  out.push({k:'rec',t:'أضف FBS و 2hPP، ونصائح غذائية ونشاط بدني، وأعد HbA1c بعد 6 شهور.'});
 }
 return out;
}

function build(v,p,i,ctx){
 const flag=ctx.flag,range=ctx.range;
 const sex=p&&p.sex=='F'?'F':'M';
 const age=(window.CDS&&CDS.ageY)?CDS.ageY(p):null;
 const adult=age==null||age>=18;
 const allL=[];v.items.forEach(x=>(x.sub||[x]).forEach(l=>{if(String(l.res==null?'':l.res).trim()!=='')allL.push(l)}));
 const mineL=(i.sub||[i]).filter(l=>String(l.res==null?'':l.res).trim()!=='');
 const mk=(L,re,unit)=>{for(const l of L){if(l.est&&0)continue;if(re.test(l.name)&&(!unit||unit.test(l.unit||''))){const n=N(l.res);if(n!=null){const f=flag(l,p),rg=range?range(l,p):null;return{l,v:n,f,hi:rg?rg[1]:null,lo:rg?rg[0]:null,u:l.unit||'',txt:l.res}}}}return null};
 const M=(re,u)=>mk(mineL,re,u),G=(re,u)=>mk(allL,re,u);
 const txtM=re=>{const l=mineL.find(x=>re.test(x.name));return l?String(l.res):null};
 const fmt=o=>o.l.name;
 const inUnit=(o,re)=>o&&re.test(o.u);
 const names=mineL.map(l=>l.name).join('|');
 const nameArr=mineL.map(l=>l.name);const has=re=>nameArr.some(n=>re.test(n));
 const out=[];let spec='',gen=false;
 const add=(sp,sentences)=>{const s=sentences.filter(Boolean);if(!s.length)return;out.push({sp,s});};
 const abnormal=mineL.filter(l=>flag(l,p));

 
 const F=(o)=>o?o.f:'';
 const J=a=>a.filter(Boolean).join(', ');
 // ---------------------------------------------------------------- HEMATOLOGY (CBC): one integrated comment
 if(has(/^(hemoglobin|wbc|platelets?|rbc|mcv)\b/i)){
  {const _sc=cbcShort(v,p,i,ctx);if(_sc)return {t:_sc,spec:'Hematology',gen:true,n:1};}
  const hb=M(/^hemoglobin$/i,/g\/dl/i),rbc=M(/^rbc( count)?$/i),hct=M(/^hct$|^hematocrit/i),mcv=M(/^mcv$/i),mch=M(/^mch$/i),mchc=M(/^mchc$/i),rdw=M(/^rdw-cv$/i)||M(/^rdw/i),
   wbc=M(/^wbc( count)?$/i,/10\^3|10\^9/i),plt=M(/^platelets?( count)?$/i,/10\^3|10\^9/i),mpv=M(/^mpv$/i);
  const absOf=(reA,reP)=>{const a=M(reA,/10\^3|10\^9/i);if(a)return a.v;const q=M(reP,/%/);return q&&wbc?wbc.v*q.v/100:null};
  const anc=absOf(/^neutrophils absolute|^anc/i,/^neutrophils/i),alc=absOf(/^lymphocytes absolute/i,/^lymphocytes/i),amc=absOf(/^monocytes absolute/i,/^monocytes/i),aec=absOf(/^eosinophils absolute/i,/^eosinophils/i),abc=absOf(/^basophils absolute/i,/^basophils/i);
  const pc=re=>{const q=M(re,/%/);return q?q.v:null};
  const bands=pc(/^bands$/i),blasts=pc(/^blasts?$/i),myelo=(pc(/^myelocytes/i)||0)+(pc(/^metamyelocytes/i)||0)+(pc(/^promyelocytes/i)||0),atyp=pc(/^atypical lymphocytes/i),nrbc=M(/^nrbc$/i);
  const reti=G(/^reticulocyte count|^reticulocytes/i),ferr=G(/^ferritin$/i),b12=G(/^vitamin b12$/i);
  const imp=[],dx=[],sg=[];
  const hbLow=F(hb)=='L',wL=F(wbc)=='L',pL=F(plt)=='L';
  let mc='';
  if(hbLow){
   let grade='';if(adult){grade=hb.v>=11?'mild':hb.v>=8?'moderate':'severe';if(hb.v>=(sex=='F'?12:13))grade=''}
   mc=mcv?(mcv.f=='L'?'micro':mcv.f=='H'?'macro':'normo'):'';
   const hypo=(mch&&mch.f=='L')||(mchc&&mchc.f=='L');
   imp.push((grade?grade+' ':'')+(mc=='micro'?'microcytic'+(hypo?' hypochromic':''):mc=='macro'?'macrocytic':mc=='normo'?'normocytic':'')+' anemia'+(rdw&&rdw.f=='H'?' with anisocytosis (raised RDW)':''));
   if(mc=='micro'){
    let t='The microcytic hypochromic picture points to iron deficiency, thalassemia trait, anemia of chronic inflammation or, less often, sideroblastic anemia.';
    if(mcv&&rbc&&rbc.v>0){const mz=mcv.v/rbc.v;t+=mz<13?' The red cell indices (Mentzer index) favor thalassemia trait over iron deficiency, although this index is a screening tool only.':' The red cell indices (Mentzer index) favor iron deficiency over thalassemia trait, although this index is a screening tool only.';}
    if(rbc&&rbc.f=='H')t+=' A raised red cell count out of proportion to the anemia is typical of thalassemia trait.';
    if(ferr)t+=ferr.f=='L'?' The low ferritin on this visit supports iron deficiency.':' A ferritin that is not reduced makes iron deficiency less likely, but ferritin is an acute-phase reactant and can be falsely reassuring in inflammation.';
    dx.push(t);
    sg.push(ferr?'iron studies (serum iron, TIBC, transferrin saturation) and hemoglobin HPLC/electrophoresis if iron stores are adequate':'serum ferritin with iron, TIBC and transferrin saturation, and hemoglobin HPLC/electrophoresis if iron studies are normal or the indices favor thalassemia trait');
    sg.push('review of the peripheral smear, and a search for a source of blood loss if iron deficiency is confirmed');
   } else if(mc=='macro'){
    dx.push('Macrocytosis with anemia suggests megaloblastic anemia (vitamin B12 or folate deficiency), and also liver disease, alcohol use, hypothyroidism, a regenerative response with reticulocytosis, drug effect (hydroxyurea, methotrexate, zidovudine) or a myelodysplastic process.'+(((wL)||(pL))?' Accompanying leukopenia or thrombocytopenia increases the likelihood of a megaloblastic or myelodysplastic process.':''));
    sg.push((b12?'folate and ':'vitamin B12, folate, ')+'reticulocyte count, TSH and liver function tests, with a smear review for macro-ovalocytes and hypersegmented neutrophils');
   } else {
    dx.push('Normocytic anemia is nonspecific: consider acute or chronic blood loss, anemia of chronic disease or inflammation, chronic kidney disease, hemolysis, marrow failure, and early or mixed nutritional deficiency (a raised RDW favors the latter).'+(reti?(reti.f=='H'?' The raised reticulocyte count indicates an appropriate marrow response, pointing to blood loss or hemolysis.':' The reticulocyte count is not raised, which indicates a hypoproliferative anemia.'):''));
    sg.push((reti?'':'reticulocyte count, ')+'renal function, ferritin and B12/folate, with a smear review');
   }
  }
  if(F(hb)=='H'||F(hct)=='H'){
   imp.push('erythrocytosis');
   dx.push('Erythrocytosis should be confirmed on a repeat sample after adequate hydration. Secondary causes (chronic hypoxia, smoking, sleep apnea, androgen use, erythropoietin-producing tumors) are more frequent than polycythemia vera.'+(((hb&&hb.v>(sex=='F'?16:16.5))||(hct&&hct.v>(sex=='F'?48:49)))?' The degree of elevation reaches the WHO hemoglobin/hematocrit threshold for polycythemia vera.':''));
   sg.push('serum erythropoietin and JAK2 V617F mutation testing if erythrocytosis persists');
  }
  if(wbc&&adult){
   const parts=[];
   if(anc!=null&&anc>7.0)parts.push('neutrophilia');if(alc!=null&&alc>4.0)parts.push('lymphocytosis');if(amc!=null&&amc>1.0)parts.push('monocytosis');if(aec!=null&&aec>0.5)parts.push('eosinophilia');if(abc!=null&&abc>0.2)parts.push('basophilia');
   if(wbc.f=='H')imp.push('leukocytosis'+(parts.length?' ('+parts.join(', ')+')':''));
   if(wbc.f=='L'||(anc!=null&&anc<1.5))imp.push((anc!=null&&anc<1.5?(anc<0.5?'severe ':anc<1.0?'moderate ':'mild ')+'neutropenia':'leukopenia'));
   if(anc!=null&&anc>7.0)dx.push('Neutrophilia is most often reactive (bacterial infection, inflammation, tissue injury, stress, corticosteroids, smoking).'+(((bands!=null&&bands>10)||myelo>0)?' The presence of immature forms indicates a left shift'+(nrbc&&nrbc.v>0?', and with circulating NRBC a leukoerythroblastic picture, which raises the possibility of marrow infiltration':'')+'.':'')+' Persistent unexplained neutrophilia, especially with basophilia or immature granulocytes, requires exclusion of a myeloproliferative neoplasm.');
   if(alc!=null&&alc>4.0){dx.push('Lymphocytosis is commonly reactive (viral infection including infectious mononucleosis and CMV, pertussis).'+(atyp>0?' The atypical lymphocytes favor a viral cause.':'')+(alc>5.0?' A persistent lymphocytosis, particularly after 50 years of age, warrants flow cytometry to exclude a clonal lymphoproliferative disorder such as CLL.':''));}
   if(aec!=null&&aec>0.5){dx.push('Eosinophilia suggests allergic or atopic disease, helminthic infestation, drug reaction or eosinophilic gastrointestinal disease; persistent marked eosinophilia needs evaluation for hypereosinophilic syndrome and end-organ involvement.');sg.push('stool examination for ova and parasites');}
   if(amc!=null&&amc>1.0)dx.push('Monocytosis may reflect chronic infection (tuberculosis, brucellosis, endocarditis), recovery from neutropenia or inflammatory disease; persistence raises the question of chronic myelomonocytic leukemia.');
   if(anc!=null&&anc<1.5)dx.push('Neutropenia is explained by viral infection, drugs (chemotherapy, antithyroid agents, clozapine, sulfonamides), autoimmune neutropenia, B12/folate deficiency, hypersplenism or marrow failure; persistent neutropenia needs smear review and hematology assessment.'+(anc<0.5?' Severe neutropenia carries a high risk of serious infection and should be communicated to the clinician.':''));
   if(alc!=null&&alc<1.0&&!(anc!=null&&anc<1.5))dx.push('Lymphopenia is seen in acute viral illness, corticosteroid therapy, HIV infection, autoimmune disease and marrow disorders.');
  } else if(wbc&&wbc.f){imp.push(wbc.f=='H'?'leukocytosis':'leukopenia');dx.push('The differential count should be interpreted against age-specific reference intervals.')}
  if(blasts>0){imp.push('circulating blasts');dx.push('Circulating blasts raise concern for acute leukemia and need urgent peripheral smear review and hematology referral.');}
  else if(myelo>0&&!(anc!=null&&anc>7.0)){dx.push('Immature granulocytes are present and should be correlated with the clinical picture and the smear.')}
  if(nrbc&&nrbc.v>0)sg.push('the WBC count corrected for NRBC (automated counts include NRBC)');
  if(pL){
   imp.push((plt.v<20?'very severe ':plt.v<50?'severe ':plt.v<100?'moderate ':'mild ')+'thrombocytopenia');
   dx.push('Thrombocytopenia must first be checked for pseudothrombocytopenia (EDTA-induced clumping) by smear review or a citrate sample. True causes include immune thrombocytopenia, viral infection, drugs, liver disease or hypersplenism, DIC, B12/folate deficiency and marrow failure.'+(mpv?(mpv.f=='H'?' A raised MPV favors increased peripheral destruction.':mpv.f=='L'?' A low MPV favors marrow hypoproduction.':''):'')+(plt.v<20?' At this level there is a risk of spontaneous bleeding and the result should be communicated urgently.':''));
  }
  if(F(plt)=='H'){imp.push('thrombocytosis');dx.push('Thrombocytosis is more often reactive (iron deficiency, infection, inflammation, post-splenectomy, malignancy) than primary.'+(plt.v>600?' A persistent marked elevation with normal ferritin and CRP warrants JAK2, CALR and MPL testing for essential thrombocythemia.':''));}
  const nC=(hbLow?1:0)+(wL?1:0)+(pL?1:0);
  if(nC==3){imp.unshift('pancytopenia');dx.unshift('Pancytopenia suggests megaloblastic anemia, aplastic anemia, marrow infiltration or myelodysplasia, hypersplenism, drugs or infection.');sg.push('reticulocyte count, B12/folate, peripheral smear and, if unexplained, bone marrow examination by the treating hematologist');}
  else if(nC==2)dx.push('The bicytopenia calls for exclusion of a marrow, nutritional (B12/folate) or consumptive/sequestration cause.');
  if(imp.length){
   const t='Impression: '+imp.join('; ')+'.\n'+dx.join(' ')+(sg.length?'\nSuggested follow-up: '+[...new Set(sg)].join('; ')+'.':'');
   add('Hematology',[t]);
  }
 }
 {const e=M(/^esr/i);if(e&&e.f=='H')add('Hematology',['The raised ESR is a nonspecific acute-phase finding that rises with age, anemia and female sex. It should be read with CRP; marked elevation is associated with severe infection, malignancy including myeloma, and giant cell arteritis.'])}
 if(has(/^(pt|inr|aptt|fibrinogen|d-dimer|thrombin time)/i)){
  const S=[],pt=M(/^prothrombin time|^pt$/i),inr=M(/^inr$/i),ap=M(/^aptt/i),fib=M(/^fibrinogen/i),dd=M(/^d-dimer/i);
  const ptH=F(pt)=='H'||F(inr)=='H',apH=F(ap)=='H';
  if(ptH&&apH)S.push('The combined prolongation of PT/INR and aPTT indicates a common-pathway or multiple-factor defect (liver disease, vitamin K deficiency, DIC, high-dose anticoagulants). A mixing study and fibrinogen are suggested.');
  else if(ptH)S.push('Isolated prolongation of PT/INR suggests vitamin K antagonist therapy, vitamin K deficiency, early liver disease or factor VII deficiency; correlate with anticoagulant use and liver function.');
  else if(apH)S.push('Isolated prolongation of aPTT suggests heparin effect, an intrinsic factor deficiency (VIII, IX, XI), von Willebrand disease or lupus anticoagulant. A 1:1 mixing study separates factor deficiency (corrects) from an inhibitor (does not correct).');
  if(F(fib)=='L')S.push('Low fibrinogen suggests DIC, severe liver disease, hyperfibrinolysis or a congenital defect.');
  if(F(fib)=='H')S.push('Raised fibrinogen is an acute-phase response and is not diagnostic.');
  if(F(dd)=='H')S.push('A raised D-dimer is sensitive but not specific (infection, malignancy, pregnancy, surgery, age). A normal value helps exclude venous thromboembolism only when clinical probability is low; imaging is needed if suspicion is moderate or high.');
  add('Hematology / Coagulation',S);
 }
 // ---------------------------------------------------------------- CHEMISTRY
 if(has(/glucose|hba1c|a1c|ogtt|gtt|gct/i)&&!/urine|csf|fluid|ascitic/i.test(i.name)){
  const S=[],g=M(/glucose/i,/mg\/dl/i),a1=M(/hba1c/i,/%/),pp=M(/2h|2 h|postprandial|2-?hour/i,/mg\/dl/i);
  if(g){const fasting=/fasting|fbs/i.test(g.l.name+i.name);
   if(g.v<70)S.push('Hypoglycemia'+(g.v<54?' (clinically significant)':'')+': correlate with symptoms, fasting state and insulin or sulfonylurea use. If unexplained, insulin, C-peptide and beta-hydroxybutyrate are indicated.');
   else if(fasting&&g.v>=126)S.push('The fasting glucose is in the diabetic range by ADA criteria. The diagnosis requires confirmation by a repeat fasting glucose or a concordant HbA1c, unless there are unequivocal symptoms of hyperglycemia.');
   else if(fasting&&g.v>=100)S.push('The fasting glucose indicates impaired fasting glucose (prediabetes). HbA1c, lifestyle assessment and repeat testing are suggested.');
   else if(!fasting&&g.v>=200)S.push('A random glucose in this range is diagnostic of diabetes mellitus in a patient with classic hyperglycemic symptoms (ADA); otherwise confirm with fasting glucose or HbA1c.'+(g.v>=400?' A value this high should be communicated promptly and ketones assessed.':''));
   else if(!fasting&&g.f=='H')S.push('The raised random glucose should be followed by a fasting glucose or HbA1c.');}
  if(pp&&pp.v>=200)S.push('The 2-hour value is in the diabetic range for a 75 g OGTT (ADA).');else if(pp&&pp.v>=140)S.push('The 2-hour value indicates impaired glucose tolerance.');
  if(a1){if(a1.v>=6.5)S.push('The HbA1c is in the diabetic range (confirm with a second test unless discordant with glucose). In established diabetes, targets are individualized by the clinician. HbA1c is unreliable with hemoglobin variants, hemolysis, recent blood loss or transfusion, and iron deficiency.');else if(a1.v>=5.7)S.push('The HbA1c indicates prediabetes; combine with fasting glucose and repeat in 6 to 12 months.')}
  add('Clinical Chemistry',S);
 }
 if(has(/creatinine|urea|^bun|egfr|cystatin|uric acid/i)&&!/urine|clearance/i.test(i.name)){
  const S=[],cr=M(/^creatinine$/i,/mg\/dl/i),eg=M(/^egfr/i),ur=M(/^urea$/i),bun=M(/^bun$/i),ua=M(/^uric acid/i,/mg\/dl/i),acr=G(/albumin\/creatinine ratio/i);
  const egfr=eg?eg.v:null;
  if(egfr!=null&&egfr<90){const st=egfr>=60?'mildly decreased':egfr>=45?'mildly to moderately decreased':egfr>=30?'moderately to severely decreased':egfr>=15?'severely decreased':'kidney failure';
   S.push('The eGFR is in the '+st+' range (KDIGO). CKD requires reduced GFR or markers of kidney damage for more than 3 months, so a single result cannot establish chronicity.'+(egfr<60?' Confirm on a repeat sample and assess albuminuria (urine albumin/creatinine ratio) and urinalysis.':' A mildly decreased eGFR alone does not indicate CKD without other markers of kidney damage.'));}
  if(F(cr)=='H'&&(egfr==null||egfr>=90))S.push('The raised creatinine depends on muscle mass and should be put into context by eGFR. Pre-renal causes (dehydration, hypotension, heart failure) and nephrotoxic or interfering drugs should be excluded.');
  if(F(cr)=='H'){const b=bun?bun.v:ur?ur.v/2.14:null;if(b!=null&&cr.v>0){const ratio=b/cr.v;if(ratio>20)S.push('The urea/creatinine relationship suggests a pre-renal component (volume depletion, heart failure, gastrointestinal bleeding, high protein catabolism).');else if(ratio<10)S.push('A low urea relative to creatinine can reflect low protein intake, liver disease or intrinsic renal disease.')}}
  if(F(ua)=='H')S.push('Hyperuricemia is a risk factor for gout and urate stones, and is associated with renal impairment, diuretics, alcohol and metabolic syndrome. Treatment is reserved for symptomatic or high-risk patients.');
  if(acr&&acr.v>=30)S.push('Albuminuria is present ('+(acr.v>300?'severely':'moderately')+' increased range by KDIGO).');
  add('Clinical Chemistry (Renal)',S);
 }
 if(has(/^(sodium|potassium|chloride|bicarbonate|calcium|phosph|magnesium)/i)){
  const S=[],na=M(/^sodium/i),k=M(/^potassium/i),cl=M(/^chloride/i),hc=M(/^bicarbonate|^hco3/i),ca=M(/^calcium total/i)||M(/^calcium$/i),alb=G(/^albumin$/i,/g\/dl/i),ph=M(/^phosph/i),mg=M(/^magnesium/i);
  if(F(na)=='L')S.push('Hyponatremia should be classified by serum osmolality and volume status (hypovolemic; euvolemic as in SIADH, hypothyroidism or adrenal insufficiency; hypervolemic). Diuretics and pseudohyponatremia from marked hyperlipidemia or hyperproteinemia should be considered.'+(na.v<120?' The degree is critical and should be communicated.':''));
  if(F(na)=='H')S.push('Hypernatremia generally reflects a water deficit (inadequate intake, insensible or renal losses, diabetes insipidus); assess volume status and urine osmolality.'+(na.v>160?' The degree is critical and should be communicated.':''));
  if(F(k)=='H')S.push('Hyperkalemia requires exclusion of pseudohyperkalemia (hemolysis, delayed separation, marked thrombocytosis or leukocytosis) before action. True causes include renal impairment, ACE inhibitors/ARBs, potassium-sparing diuretics, acidosis and adrenal insufficiency.'+(k.v>=6.0?' At this level it is potentially life threatening and an ECG is advised.':''));
  if(F(k)=='L')S.push('Hypokalemia is usually due to gastrointestinal losses, diuretics, insulin or beta-agonists, hypomagnesemia or hyperaldosteronism.'+(k.v<2.5?' The degree is critical and ECG monitoring is advised.':''));
  if(F(hc)=='L')S.push('The low bicarbonate indicates metabolic acidosis (or compensation for respiratory alkalosis); the anion gap, glucose, ketones, lactate and renal function should be correlated.');
  if(F(hc)=='H')S.push('The raised bicarbonate suggests metabolic alkalosis (vomiting, diuretics) or compensation for chronic respiratory acidosis.');
  if(na&&cl&&hc&&na.v-cl.v-hc.v>12)S.push('The calculated anion gap is raised: consider ketoacidosis, lactic acidosis, renal failure and toxic alcohol or salicylate ingestion.');
  if(ca&&(ca.f=='H'||ca.f=='L')){let cc=ca.v,corr=false;if(alb&&alb.v<4){cc=ca.v+0.8*(4-alb.v);corr=true}const hi=ca.hi||10.5,lo=ca.lo||8.5;
   if(cc>hi)S.push('Hypercalcemia'+(corr?' (albumin-corrected)':'')+' is most often due to primary hyperparathyroidism or malignancy; PTH separates PTH-dependent from PTH-independent causes. Vitamin D intoxication, thiazides and granulomatous disease are other causes.'+(cc>=14?' The degree is critical.':''));
   else if(cc<lo)S.push('Hypocalcemia'+(corr?' (albumin-corrected)':'')+' calls for assessment of vitamin D, magnesium, PTH, phosphorus and renal function; hypoparathyroidism, chronic kidney disease and acute pancreatitis are the main causes.'+(cc<6.5?' The degree is critical.':''));
   else if(corr)S.push('The total calcium is abnormal but the albumin-corrected calcium is within the reference interval, so true calcium status is normal.');}
  if(F(ph)=='H')S.push('Raised phosphorus is most commonly due to chronic kidney disease; also hypoparathyroidism, vitamin D excess and tissue breakdown. Hemolysed or delayed samples give falsely high values.');
  if(F(ph)=='L')S.push('Low phosphorus suggests refeeding, vitamin D deficiency, hyperparathyroidism or alcohol use.');
  if(F(mg)=='L')S.push('Hypomagnesemia is associated with diuretics, proton pump inhibitors, alcohol, diarrhea and diabetes, and can cause refractory hypokalemia and hypocalcemia.');
  add('Clinical Chemistry (Electrolytes)',S);
 }
 // liver: one integrated comment
 if(has(/^(alt|ast|alp|ggt|bilirubin|albumin|total protein)/i)&&!/fluid|csf|ascitic|urine/i.test(i.name)){
  const alt=M(/^alt/i),ast=M(/^ast$|^ast \(/i),alp=M(/^alp$/i),ggt=M(/^ggt/i),bt=M(/^bilirubin total/i),bd=M(/^bilirubin direct/i),alb=M(/^albumin$/i),inr=G(/^inr$/i);
  const fold=o=>o&&o.hi?o.v/o.hi:null,aF=fold(alt),sF=fold(ast),pF=fold(alp);
  const tr=(F(alt)=='H')||(F(ast)=='H'),ch=F(alp)=='H',gg=F(ggt)=='H',bi=F(bt)=='H',al=F(alb)=='L';
  const imp=[],dx=[],sg=[];
  if(tr){const mx=Math.max(aF||0,sF||0);let pat='hepatocellular';
   if(aF&&pF!=null&&ch){const R=aF/pF;pat=R>=5?'hepatocellular':R<=2?'cholestatic':'mixed hepatocellular-cholestatic'}
   imp.push((mx>10?'marked ':mx>3?'moderate ':'mild ')+pat+' pattern of liver injury');
   dx.push('The pattern is most consistent with viral hepatitis (HBV, HCV), metabolic-associated fatty liver disease, alcohol, drug or toxin-related injury, or autoimmune hepatitis.'+(alt&&ast&&alt.v>0&&ast.f=='H'&&alt.f=='H'?(ast.v/alt.v>2?' The AST-predominant ratio raises the possibility of alcohol-related liver disease or advanced fibrosis.':ast.v/alt.v<1?' The ALT-predominant ratio is typical of viral hepatitis and fatty liver disease.':''):'')+' Isolated AST rise can also come from muscle injury or hemolysis.'+(mx>10?' A marked elevation suggests acute viral, toxic or ischemic hepatitis and warrants prompt clinical assessment.':''));
   sg.push('hepatitis B and C serology, abdominal ultrasound and a medication/alcohol history');
  } else if(ch){imp.push('raised cholestatic enzymes');dx.push((ggt?(gg?'A concordant GGT rise indicates a hepatobiliary source (cholestasis, infiltrative disease, drugs).':'A normal GGT points to a non-hepatic source, most often bone (growth, fracture, Paget disease, vitamin D deficiency).'):'GGT is needed to separate hepatobiliary from bone origin.')+(bi?' With raised bilirubin, biliary obstruction should be excluded by imaging.':''));if(!ggt)sg.push('GGT')}
  else if(gg){imp.push('isolated raised GGT');dx.push('Isolated GGT elevation is sensitive but nonspecific (alcohol, enzyme-inducing drugs, fatty liver, biliary disease).')}
  if(bi){const frac=bd&&bt.v>0?bd.v/bt.v:null;imp.push('hyperbilirubinemia'+(frac!=null?(frac>0.5?' of predominantly conjugated type':frac<0.2?' of predominantly unconjugated type':' of mixed type'):''));
   if(frac==null)dx.push('The bilirubin fraction (direct) is needed to decide between pre-hepatic, hepatocellular and obstructive causes.');
   else if(frac>0.5)dx.push('Conjugated hyperbilirubinemia indicates hepatocellular dysfunction or cholestasis/biliary obstruction.');
   else if(frac<0.2)dx.push((tr||ch)?'The unconjugated predominance with raised liver enzymes suggests impaired hepatic uptake/conjugation, and hemolysis should be excluded; Gilbert syndrome is a diagnosis of exclusion with normal enzymes.':'The unconjugated predominance with normal enzymes and no anemia is most consistent with Gilbert syndrome; hemolysis should be excluded with CBC, reticulocytes and LDH.');
   if(tr||ch)sg.push('direct/indirect bilirubin fractions and imaging of the biliary tree if conjugated');}
  if(al)dx.push('Low albumin reflects reduced synthesis in chronic liver disease, or nephrotic syndrome, protein-losing enteropathy, malnutrition or acute-phase inflammation.'+(inr&&inr.f=='H'?' A prolonged INR on this visit supports impaired hepatic synthetic function.':''));
  if(al&&!imp.length)imp.push('hypoalbuminemia');
  if(imp.length)add('Clinical Chemistry (Hepatic)',['Impression: '+imp.join('; ')+'.\n'+dx.join(' ')+(sg.length?'\nSuggested follow-up: '+[...new Set(sg)].join('; ')+'.':'')]);
 }
 if(has(/^(cholesterol|triglycerides|hdl|ldl)/i)){
  const S=[],tc=M(/^cholesterol total|^total cholesterol/i,/mg\/dl/i),tg=M(/^triglycerides/i,/mg\/dl/i),hd=M(/^hdl/i,/mg\/dl/i),ld=M(/^ldl/i,/mg\/dl/i);
  const bits=[];if(ld&&ld.v>=130)bits.push('raised LDL-cholesterol');if(tc&&tc.v>=200)bits.push('raised total cholesterol');if(tg&&tg.v>=150)bits.push('hypertriglyceridemia');if(hd&&hd.v<(sex=='F'?50:40))bits.push('low HDL-cholesterol');
  if(bits.length){let t='Impression: dyslipidemia ('+bits.join(', ')+'), graded by NCEP ATP III categories. Treatment targets depend on overall cardiovascular risk and are set by the treating clinician. Secondary causes should be excluded: hypothyroidism, diabetes mellitus, nephrotic syndrome, cholestasis, alcohol and drugs (steroids, thiazides, beta-blockers, retinoids).';
   if(tg&&tg.v>=500)t+='\nVery high triglycerides carry a risk of acute pancreatitis, and the calculated LDL is invalid at this level (direct LDL is advised).';
   if(!G(/^tsh$/i)||!G(/^glucose|^hba1c/i))t+='\nSuggested follow-up: TSH and fasting glucose/HbA1c if not recently done.';S.push(t)}
  add('Clinical Chemistry (Lipids)',S);
 }
 {const S=[],am=M(/^amylase$/i),lp=M(/^lipase$/i),tn=M(/^troponin/i),ck=M(/^ck-mb/i),bn=M(/^nt-probnp|^bnp/i);
  [am,lp].forEach(o=>{if(F(o)=='H'){const f=o.hi?o.v/o.hi:null;S.push('The raised '+o.l.name+' '+(f&&f>=3?'is above three times the upper reference limit, which with characteristic abdominal pain supports acute pancreatitis (lipase is more specific).':'is below three times the upper reference limit, which is nonspecific (renal failure, salivary gland disease, macroamylasemia, bowel disease).'))}});
  if(F(tn)=='H')S.push('Troponin above the 99th percentile indicates myocardial injury. A rise and/or fall on serial samples is required to diagnose acute myocardial infarction; chronic elevation occurs in renal failure, heart failure and myocarditis.');
  if(F(ck)=='H')S.push('The raised CK-MB should be read with troponin and ECG, as it also rises with skeletal muscle injury.');
  if(F(bn)=='H')S.push('The raised natriuretic peptide supports cardiac wall stress (heart failure) in the right clinical context, and also rises with age, renal impairment and atrial fibrillation.');
  add('Clinical Chemistry (Cardiac / Pancreatic)',S)}
 if(has(/^(ferritin|serum iron|tibc|transferrin|vitamin|folate)/i)){
  const S=[],fe=M(/^ferritin$/i),ts=M(/^transferrin saturation/i),b12=M(/^vitamin b12/i,/pg\/ml|pmol/i),fo=M(/^folate/i),vd=M(/^vitamin d/i,/ng\/ml/i),hb=G(/^hemoglobin$/i);
  if(fe&&fe.v<30)S.push('Depleted ferritin indicates exhausted iron stores (very low values are highly specific for iron deficiency).'+(F(hb)=='L'?' With the low hemoglobin this is consistent with iron deficiency anemia, and the cause (dietary, menstrual, gastrointestinal loss) should be evaluated.':' Correlate with hemoglobin and MCV to see whether it has progressed to anemia.'));
  else if(F(fe)=='H')S.push('Raised ferritin is most often an acute-phase or inflammatory response, liver disease, malignancy or metabolic syndrome; true iron overload is suggested by a transferrin saturation above 45%.');
  if(ts&&ts.v<20&&!(fe&&fe.v<30))S.push('The low transferrin saturation is compatible with iron-restricted erythropoiesis (iron deficiency or functional deficiency in chronic inflammation); read it with ferritin.');
  if(b12){if(b12.v<200)S.push('Vitamin B12 is in the deficient range; consider pernicious anemia (anti-intrinsic factor antibodies), malabsorption, metformin and dietary causes.');else if(b12.v<300)S.push('Vitamin B12 is borderline; methylmalonic acid or homocysteine can confirm functional deficiency.')}
  if(F(fo)=='L')S.push('Low folate suggests dietary insufficiency, malabsorption, alcohol, pregnancy or drugs (methotrexate, anticonvulsants). B12 status should be assessed before folate replacement.');
  if(vd){if(vd.v<20)S.push('Vitamin D deficiency; PTH, calcium and phosphorus may be assessed.');else if(vd.v<30)S.push('Vitamin D insufficiency (Endocrine Society categories).');else if(vd.v>100)S.push('Vitamin D is high, with a risk of toxicity and hypercalcemia; review supplementation.')}
  add('Clinical Chemistry (Iron / Vitamins)',S);
 }
 // ---------------------------------------------------------------- ENDOCRINE
 if(has(/^(tsh|free t4|free t3|total t4|total t3|anti-tpo|trab)/i)){
  const S=[],tsh=M(/^tsh$/i),f4=G(/^free t4|^ft4/i),f3=G(/^free t3|^ft3/i),tpo=G(/^anti-tpo/i),trab=G(/trab|tsh receptor/i);
  if(F(tsh)=='H'){
   if(F(f4)=='L')S.push('Impression: overt primary hypothyroidism (raised TSH with low free T4).'+(tpo&&tpo.f?' Positive anti-TPO supports autoimmune (Hashimoto) thyroiditis.':' Anti-TPO antibodies are suggested to establish an autoimmune cause.'));
   else if(f4)S.push('Impression: subclinical hypothyroidism (raised TSH with normal free T4). Repeat TSH with free T4 after 6 to 12 weeks, as transient elevation occurs in recovery from illness; anti-TPO status predicts progression.'+(tsh.v>10?' A markedly raised TSH carries a higher risk of progression and cardiovascular effects.':''));
   else S.push('The raised TSH needs free T4 to distinguish overt from subclinical hypothyroidism.');}
  if(F(tsh)=='L'){
   if(F(f4)=='H'||F(f3)=='H')S.push('Impression: overt primary hyperthyroidism (suppressed TSH with raised thyroid hormones). TSH-receptor antibodies, uptake scan and ultrasound separate Graves disease from toxic nodular goiter and thyroiditis.'+(trab&&trab.f?' Positive TRAb supports Graves disease.':''));
   else if(F(f4)=='L')S.push('Impression: low TSH with low free T4 suggests central hypothyroidism or non-thyroidal illness; assess the pituitary axis, recent illness and drugs (glucocorticoids, dopamine).');
   else if(f4)S.push('Impression: subclinical hyperthyroidism (suppressed TSH with normal free hormones). Repeat in 6 to 12 weeks; consider early pregnancy, thyroxine over-replacement and nodular disease.');
   else S.push('The suppressed TSH requires free T4 and free T3 for classification.');}
  if(!tsh)[f4,f3].filter(o=>o&&o.f).forEach(o=>S.push('The abnormal '+o.l.name+' requires TSH for interpretation.'));
  add('Endocrinology (Thyroid)',S);
 }
 if(has(/^(prolactin|fsh|lh$|estradiol|progesterone|testosterone|amh|cortisol|dhea|pth|parathyroid|beta-hcg|17-oh|shbg|igf|growth)/i)){
  const S=[],prl=M(/^prolactin$/i),fsh=M(/^fsh$/i),lh=M(/^lh$/i),e2=M(/^estradiol/i),tt=M(/^testosterone total/i)||M(/^testosterone/i),amh=M(/^amh$/i),cor=M(/^cortisol am/i)||M(/^cortisol/i),pth=M(/^parathyroid|^pth/i),hcg=M(/^beta-hcg/i),ohp=M(/^17-oh/i);
  if(F(prl)=='H')S.push('Hyperprolactinemia: exclude physiological causes (pregnancy, lactation, stress, exercise), hypothyroidism, renal impairment and drugs (antipsychotics, metoclopramide, antidepressants). Macroprolactin should be excluded if asymptomatic, and marked elevation raises the likelihood of a pituitary adenoma requiring imaging.');
  if(sex=='M'&&F(tt)=='L'){if(lh&&fsh&&(lh.f=='H'||fsh.f=='H'))S.push('Low testosterone with raised gonadotropins indicates primary (testicular) hypogonadism; karyotype is advised in severe or early-onset cases (Klinefelter syndrome).');else if(lh||fsh)S.push('Low testosterone with low or inappropriately normal gonadotropins suggests secondary hypogonadism; prolactin, iron studies and pituitary evaluation are suggested. Confirm on a repeat early-morning fasting sample.');else S.push('Low testosterone needs LH and FSH to classify primary versus secondary hypogonadism, and confirmation on a repeat early-morning fasting sample.')}
  if(sex=='F'&&F(fsh)=='H')S.push('Raised FSH'+(F(e2)=='L'?' with low estradiol':'')+' indicates reduced ovarian reserve or ovarian insufficiency (menopause if appropriate for age); interpret against the cycle day, and repeated high values before age 40 support premature ovarian insufficiency.');
  if(sex=='F'&&lh&&fsh&&lh.v>0&&fsh.v>0&&lh.v/fsh.v>2&&lh.f=='H')S.push('The raised LH/FSH ratio is supportive of, but not diagnostic of, polycystic ovary syndrome; the Rotterdam criteria also require clinical or biochemical hyperandrogenism, oligo/anovulation or polycystic ovarian morphology, after excluding thyroid disease, hyperprolactinemia and non-classic congenital adrenal hyperplasia.');
  if(sex=='F'&&F(tt)=='H')S.push('Raised testosterone in a woman indicates hyperandrogenism; consider PCOS and non-classic CAH (17-OH progesterone), and adrenal or ovarian tumors if markedly high. SHBG, DHEA-S and androstenedione refine the assessment.');
  if(F(amh)=='L')S.push('Low AMH indicates reduced ovarian reserve; it predicts response to ovarian stimulation but not natural fertility on its own.');
  if(F(amh)=='H')S.push('Raised AMH is frequently seen in polycystic ovary syndrome.');
  if(cor){if(cor.f=='L'&&/am/i.test(cor.l.name))S.push('Low morning cortisol makes adrenal insufficiency likely at very low levels; intermediate values need an ACTH (cosyntropin) stimulation test, with ACTH to separate primary from secondary causes.');if(cor.f=='H')S.push('Raised cortisol may be physiological (stress, estrogen, pregnancy, time of day) and does not establish Cushing syndrome; screening uses late-night salivary cortisol, overnight dexamethasone suppression or 24-hour urinary free cortisol.')}
  if(F(pth)=='H')S.push('Raised PTH with high calcium indicates primary hyperparathyroidism; with low or normal calcium it suggests secondary hyperparathyroidism (vitamin D deficiency, chronic kidney disease).');
  if(F(pth)=='L')S.push('Low PTH with low calcium suggests hypoparathyroidism; with high calcium it suggests PTH-independent hypercalcemia.');
  if(F(hcg)=='H')S.push('Detectable beta-hCG is consistent with pregnancy if clinically appropriate; trophoblastic disease and some germ-cell tumors also produce hCG. Serial values and ultrasound assess viability and location.');
  if(F(ohp)=='H')S.push('Raised 17-hydroxyprogesterone suggests 21-hydroxylase deficiency (congenital adrenal hyperplasia); interpret with cycle phase and consider a cosyntropin stimulation test.');
  add('Endocrinology',S);
 }
 // ---------------------------------------------------------------- TUMOR MARKERS
 if(has(/^(psa|cea|afp|ca 1|ca 125|ca 15|ca 19|ca 72|he4|roma|nse|beta-2|cyfra|scc|chromogranin|calcitonin|thyroglobulin)/i)){
  const S=[];
  mineL.forEach(l=>{if(flag(l,p)!='H')return;const nm=l.name;let s='';
   if(/^psa total/i.test(nm))s='Raised total PSA is organ-specific but not cancer-specific: benign prostatic hyperplasia, prostatitis, urinary retention, recent ejaculation, instrumentation and age all raise it. Repeat after 6 weeks excluding these factors; the free/total PSA ratio refines risk in the intermediate range, and urological evaluation guides MRI or biopsy.';
   else if(/^psa free|free\/total/i.test(nm))return;
   else if(/^afp/i.test(nm))s='Raised AFP suggests hepatocellular carcinoma (especially in cirrhosis), non-seminomatous germ cell tumors, or in pregnancy fetal neural tube defects. Benign elevation occurs in chronic hepatitis, cirrhosis and hepatic regeneration; ultrasound or multiphase CT/MRI is the next step.';
   else if(/^cea/i.test(nm))s='Raised CEA is used mainly to monitor colorectal carcinoma and is raised in other adenocarcinomas and benign conditions (smoking, inflammatory bowel disease, hepatitis, pancreatitis, chronic lung disease). It is not suitable for screening.';
   else if(/^ca 125/i.test(nm))s='Raised CA 125 is associated with epithelial ovarian cancer but has low specificity (menstruation, endometriosis, pelvic inflammatory disease, pregnancy, ascites, heart failure, liver disease). Pelvic ultrasound is the essential correlate; HE4 and the ROMA index improve specificity.';
   else if(/^ca 19/i.test(nm))s='Raised CA 19-9 is associated with pancreatobiliary malignancy but also with cholestasis, cholangitis, pancreatitis and cirrhosis, and it is not produced in Lewis-negative individuals. It is used for monitoring, and imaging is required for diagnosis.';
   else if(/^ca 15|^ca 27/i.test(nm))s='Raised '+nm+' is used for monitoring known breast carcinoma; it is insensitive for early disease and rises in benign breast, liver and lung conditions.';
   else if(/^he4|^roma/i.test(nm))s='A raised '+nm+' supports a higher likelihood of epithelial ovarian malignancy in a pelvic mass; correlate with imaging and CA 125.';
   else if(/calcitonin/i.test(nm))s='Raised calcitonin is a marker of medullary thyroid carcinoma and C-cell hyperplasia, and also rises in renal failure and with proton pump inhibitors; correlate with thyroid ultrasound and CEA.';
   else if(/thyroglobulin/i.test(nm))s='Raised thyroglobulin is interpreted only in treated differentiated thyroid cancer, together with anti-thyroglobulin antibodies, which interfere with the assay.';
   else if(/beta-2/i.test(nm))s='Raised beta-2 microglobulin is a prognostic marker in myeloma and lymphoma and also rises in renal impairment and chronic inflammation.';
   else s='The raised '+nm+' lacks the sensitivity and specificity to diagnose or exclude malignancy alone; benign conditions can raise it.';
   S.push(s)});
  if(S.length)S.push('Tumor markers support diagnosis and follow-up only together with clinical findings and imaging or histology, and serial values from the same assay are more informative than a single result.');
  add('Oncology (Tumor Markers)',S);
 }
 // ---------------------------------------------------------------- URINE / STOOL
 if(/urine/i.test(i.name)&&has(/^(pus cells|rbcs|protein|glucose|ketones|nitrite|leukocyte|blood|bacteria|casts|crystals)/i)){
  const ab=re=>{const l=mineL.find(x=>re.test(x.name));return l&&flag(l,p)?l:null};
  const pus=ab(/^pus cells/i),rbc=ab(/^rbcs?$/i),nit=ab(/^nitrite/i),le=ab(/^leukocyte/i),bac=ab(/^bacteria/i),prot=ab(/^protein/i),glu=ab(/^glucose/i),ket=ab(/^ketones/i),bld=ab(/^blood$/i),cast=ab(/^casts/i),cry=ab(/^crystals/i),yst=ab(/^yeast/i),tri=ab(/^trichomonas/i);
  const S=[];
  if(pus||le||nit||bac)S.push('The pyuria/bacteriuria pattern is compatible with urinary tract infection'+(nit?' (a positive nitrite is specific for nitrite-reducing Enterobacterales but insensitive)':'')+'. Correlate with symptoms and confirm with urine culture and sensitivity before treatment. Sterile pyuria (negative culture) should prompt consideration of tuberculosis, urolithiasis, interstitial nephritis, prior antibiotics or sexually transmitted infection (Chlamydia, Ureaplasma). A repeat clean-catch midstream sample is advised if contamination is suspected.');
  if(rbc||bld)S.push('Hematuria is significant when persistent on repeated samples (AUA). Dysmorphic red cells, red cell casts or proteinuria indicate a glomerular source (nephrology referral); non-glomerular causes include stones, infection, tumors and trauma, assessed by imaging and cystoscopy as indicated. A positive dipstick without red cells on microscopy suggests hemoglobinuria or myoglobinuria. Menstrual contamination and strenuous exercise are common benign causes.');
  if(prot)S.push('Proteinuria on dipstick is semi-quantitative and detects mainly albumin. If persistent, quantify by urine protein/creatinine or albumin/creatinine ratio on a first-morning sample; transient causes include fever, exercise, orthostatic proteinuria and infection.');
  if(glu)S.push('Glycosuria occurs when blood glucose exceeds the renal threshold; check blood glucose or HbA1c. With normal blood glucose consider renal glycosuria, pregnancy or SGLT2 inhibitor therapy.');
  if(ket)S.push('Ketonuria is seen in fasting, vomiting, low carbohydrate intake and uncontrolled diabetes; with glycosuria and symptoms, evaluate for diabetic ketoacidosis.');
  if(cast)S.push('Hyaline casts are nonspecific; cellular, granular or waxy casts point to renal parenchymal disease and should be correlated with creatinine and proteinuria.');
  if(cry)S.push('Crystalluria depends on urine pH and concentration and is often incidental; recurrent calcium oxalate, uric acid or cystine crystals warrant stone risk assessment.');
  if(yst)S.push('Yeast cells may represent Candida colonization or infection, or vaginal contamination; correlate with diabetes, catheterization and antibiotic use.');
  if(tri)S.push('Trichomonas vaginalis is a sexually transmitted infection; clinical correlation and partner management are advised.');
  add('Pathology (Urinalysis)',S);
 }
 if(/stool/i.test(i.name)&&has(/^(ova|cysts|trophozoites|occult|pus cells|rbcs|blood|calprotectin|reducing)/i)){
  const ab=re=>{const l=mineL.find(x=>re.test(x.name));return l&&flag(l,p)?l:null};
  const par=mineL.find(x=>/^(ova|cysts|trophozoites|oocysts|larvae|other parasites)$|parasite/i.test(x.name)&&!/^(not seen|nil|none|negative|absent|no )/i.test(String(x.res).trim()));
  const occ=ab(/^occult/i),pus=ab(/^pus cells/i),rb=ab(/^rbcs?$/i),mb=ab(/^blood \(macro/i),cl=ab(/^charcot/i);const S=[];
  if(par)S.push('A parasite was detected on microscopy; the species, stage (cyst or trophozoite) and quantity guide significance. Entamoeba histolytica cannot be separated morphologically from non-pathogenic E. dispar/moshkovaskii (stool antigen or PCR is specific), while E. coli, Endolimax nana and Iodamoeba butschlii are non-pathogenic commensals. Treatment follows species and symptoms.');
  if(occ||mb)S.push('Positive fecal occult blood has many sources: peptic ulcer, gastritis, hemorrhoids, colorectal polyps and carcinoma, inflammatory bowel disease and parasites (ancylostomiasis); iron, red meat and NSAIDs can interfere with chemical methods. Endoscopic evaluation is guided by age, symptoms and anemia.');
  if(pus||rb)S.push('Pus cells or red cells in stool indicate an invasive or inflammatory process (bacillary dysentery, amoebiasis, inflammatory bowel disease); stool culture and calprotectin are suggested.');
  if(cl)S.push('Charcot-Leyden crystals derive from eosinophils and accompany parasitic infestation or allergic bowel disease.');
  add('Parasitology / Stool Examination',S);
 }
 // ---------------------------------------------------------------- SEMEN (WHO 2021, 6th ed.)
 if(/semen/i.test(i.name)&&has(/sperm|semen volume/i)){
  const S=[],vol=M(/^semen volume/i),con=M(/^sperm concentration/i),tot=M(/^total sperm count/i),pr=M(/^progressive motility/i),tm=M(/^total motility/i),vit=M(/^vitality/i),mor=M(/^normal forms/i),ph=M(/^reaction \(ph\)/i),ab=M(/^abstinence/i),liq=txtM(/^liquefaction/i),agg=txtM(/^agglutination/i),pus=M(/^pus cells/i);
  const prV=pr?pr.v:null,np=M(/^non-progressive/i),tmV=tm?tm.v:(pr&&np?pr.v+np.v:null),concV=con?con.v:null,totV=tot?tot.v:null;
  const terms=[];
  if(concV===0||totV===0)terms.push('azoospermia');
  else{if((concV!=null&&concV<16)||(totV!=null&&totV<39))terms.push('oligozoospermia');if((prV!=null&&prV<30)||(tmV!=null&&tmV<42))terms.push('asthenozoospermia');if(mor&&mor.v<4)terms.push('teratozoospermia')}
  if(terms.length){
   const combo=terms.length>=3?'oligoasthenoteratozoospermia (OAT)':terms.join(' with ');
   S.push('Impression: findings consistent with '+combo+' when compared with the WHO manual 6th edition (2021) lower reference limits.'+(vol&&vol.v<1.4?' The ejaculate volume is also low.':'')+(vit&&vit.v<54?' Vitality is reduced.':''));
   if(concV===0||totV===0)S.push('Azoospermia must be confirmed on a centrifuged pellet to exclude cryptozoospermia. Obstructive and non-obstructive causes are separated by FSH, LH, testosterone, testicular volume, semen volume and pH, and fructose: low volume with acidic pH and absent fructose suggests ejaculatory duct obstruction or congenital absence of the vas deferens (CFTR testing), while raised FSH suggests testicular failure. Karyotype and Y-chromosome microdeletion testing are indicated in non-obstructive azoospermia.');
   else if((concV!=null&&concV<5)||(totV!=null&&totV<10))S.push('Severe oligozoospermia carries a higher likelihood of a genetic cause; karyotype and Y-chromosome microdeletion (AZF) testing are suggested together with FSH, LH and testosterone.');
   S.push('Semen parameters vary considerably between samples. At least two analyses 2 to 3 months apart (a spermatogenic cycle is about 74 days), each after 2 to 7 days of abstinence, are advised before drawing conclusions. Varicocele, genital infection, endocrine disorders, drugs, smoking, heat exposure and recent febrile illness are recognized contributors; urological evaluation and a hormonal profile are suggested. These results do not by themselves determine fertility.');
  } else if(vol&&vol.v<1.4)S.push('Low semen volume (hypospermia): consider incomplete collection, short abstinence, ejaculatory duct obstruction, hypogonadism or retrograde ejaculation (post-ejaculate urine examination).');
  if(ab&&(ab.v<2||ab.v>7))S.push('The abstinence period is outside the recommended 2 to 7 days; interpret with caution and repeat if needed.');
  if(liq&&/not|incomplete|delayed|no/i.test(liq))S.push('Impaired liquefaction can reduce the accuracy of motility and count measurement and may reflect prostatic or seminal vesicle dysfunction or infection.');
  if(agg&&!/^(nil|none|no|absent|negative|-)/i.test(agg))S.push('Agglutination raises the possibility of antisperm antibodies; a MAR test is suggested.');
  if(F(pus)=='H')S.push('Increased pus/round cells: peroxidase staining separates leukocytes from immature germ cells; leukocytospermia suggests genital tract inflammation and warrants semen culture.');
  if(ph&&ph.v<7.2)S.push('A semen pH below 7.2 together with low volume and azoospermia suggests ejaculatory duct obstruction or absent vasa deferentia.');
  add('Andrology',S);
 }
 // ---------------------------------------------------------------- SEROLOGY / IMMUNOLOGY
 {const S=[],pos=re=>mineL.find(l=>re.test(l.name)&&flag(l,p)&&!/^(non|neg|not)/i.test(String(l.res)));
  const hbs=pos(/^hbsag/i),hcv=pos(/^hcv ab/i),hiv=pos(/^hiv/i),vd=pos(/^vdrl|^rpr/i),tp=pos(/^tpha|^fta|syphilis/i);
  if(hbs)S.push('HBsAg is reactive, indicating hepatitis B virus infection (acute or chronic; persistence beyond 6 months defines chronic infection). Suggested: anti-HBc IgM, HBeAg/anti-HBe, HBV DNA (quantitative PCR), ALT and liver ultrasound; low-titre reactivity should be confirmed per laboratory policy (repeat or neutralization). Household contacts should be screened and vaccinated.');
  if(hcv)S.push('HCV antibody is reactive. The antibody does not distinguish current from resolved infection; HCV RNA (PCR) is required to confirm viremia, followed by genotype and liver fibrosis assessment if positive. False-positive antibody results occur, mainly in low-prevalence populations.');
  if(hiv)S.push('The HIV screening test is reactive. A reactive screen is not diagnostic; confirmation by the national testing algorithm (supplemental or differentiation assay and/or HIV RNA) is required before a result is given as positive. Pre- and post-test counseling is required.');
  if(vd&&!tp)S.push('The non-treponemal syphilis test (VDRL/RPR) is reactive. Confirmation with a treponemal test (TPHA/TPPA or FTA-ABS) is required, as biological false positives occur (pregnancy, autoimmune disease, acute infection). Titers are used to monitor treatment response.');
  if(tp)S.push('The treponemal syphilis test is reactive, indicating past or present treponemal infection (it usually stays positive for life). Correlate with a non-treponemal titer, history and clinical stage.');
  mineL.forEach(l=>{if(!flag(l,p))return;const nm=l.name;
   if(/^(toxoplasma|cmv|rubella|hsv|ebv vca|vzv|hav|hev|hbcab igm)/i.test(nm)&&/igm/i.test(nm)&&!/^(neg|non)/i.test(l.res)){S.push(nm+' is positive: this may indicate recent infection, but IgM can persist for months and can be falsely positive. In pregnancy, confirm with IgG avidity testing (and PCR where applicable) and correlate with the gestational age at exposure.')}
   else if(/^(toxoplasma|cmv|rubella|ebv|vzv|hsv|hav|hev).*igg/i.test(nm)&&!/^(neg|non)/i.test(l.res)){S.push(nm+' is positive: indicates past exposure or immunity when IgM is negative; it does not by itself establish recent infection.')}
   else if(/^widal|typhi|salmonella/i.test(nm)){S.push(nm+' result is above the usual cut-off (a single titre of 1:160 or above for O or H is generally considered significant in endemic areas). The Widal test has limited specificity and cross-reacts; blood culture is the reference method in suspected typhoid, and a four-fold rise in paired samples is more informative.')}
   else if(/brucella/i.test(nm)){S.push(nm+' is positive; a titre of 1:160 or above (standard tube agglutination) with compatible symptoms supports brucellosis. Confirm with blood culture or a second serological method.')}
   else if(/h\. ?pylori/i.test(nm)){S.push(nm+' is positive, indicating H. pylori infection or exposure; serology cannot distinguish current from past infection, and stool antigen or urea breath testing is preferred for confirmation of active infection and test of cure.')}
   else if(/^aso/i.test(nm)){S.push(nm+' is raised, indicating a recent streptococcal infection; it is not a marker of active infection and is interpreted with clinical criteria for rheumatic fever or post-streptococcal glomerulonephritis.')}
   else if(/^rheumatoid|^rf /i.test(nm)){S.push(nm+' is raised. RF is not specific for rheumatoid arthritis (also in other autoimmune diseases, chronic infections and healthy older people); anti-CCP antibodies are more specific.')}
   else if(/^anti-ccp/i.test(nm)){S.push(nm+' is raised; high-titre anti-CCP is specific for rheumatoid arthritis and predicts erosive disease.')}
   else if(/^ana titer/i.test(nm)){S.push(nm+' is positive. A titre of 1:160 or above is clinically significant; low titres are common in healthy individuals. Interpret with the staining pattern and clinical findings; specific antibodies (anti-dsDNA, ENA profile) are indicated if the suspicion of a connective tissue disease persists.')}
   else if(/^anti-dsdna/i.test(nm)){S.push(nm+' is raised; high specificity for systemic lupus erythematosus, and the titre may track disease activity with C3/C4.')}
   else if(/^crp|^hs-crp/i.test(nm)){S.push(nm+' is raised, reflecting an acute-phase response (infection, inflammation, tissue injury). Values above about 100 mg/L are most often associated with bacterial infection; hs-CRP between 3 and 10 mg/L is used only as a cardiovascular risk modifier in clinically stable patients.')}
  });
  add('Serology / Immunology',S);
 }
 // ---------------------------------------------------------------- MICROBIOLOGY
 if(/culture|gram stain|afb|swab|malaria/i.test(i.name)&&!/semen/i.test(i.name)){
  const S=[];
  mineL.forEach(l=>{if(!/culture|gram|afb|ziehl|malaria|smear/i.test(l.name+' '+i.name))return;
   const r=String(l.res||'').trim();if(!r||/^(no growth|negative|not seen|normal flora|sterile|no organism|nil|no growth after)/i.test(r))return;
   if(!flag(l,p)&&!/growth|isolated|positive|seen/i.test(r)&&!(l.fx&&l.fx.length))return;
   const org=(l.fx&&l.fx.length?l.fx.map(x=>x.f).filter(Boolean).join(', '):r);
   if(/blood culture/i.test(i.name+' '+l.name))S.push('Positive blood culture ('+org+'): a critical result that should be communicated to the clinician immediately, with clinical correlation to distinguish true bacteremia from skin contaminants (coagulase-negative staphylococci in a single bottle). Susceptibility testing guides therapy.');
   else if(/urine/i.test(i.name+' '+l.name))S.push('Urine culture: '+org+' isolated. Significant bacteriuria is generally defined as 100,000 CFU/mL or more in a clean-catch midstream specimen (lower counts may be significant in symptomatic patients, catheter or suprapubic specimens). A mixed growth of three or more organisms suggests contamination. Interpret together with symptoms, urinalysis and the antibiogram.');
   else if(/afb|ziehl/i.test(i.name+' '+l.name))S.push('Acid-fast bacilli are seen ('+r+'). This indicates mycobacteria (most commonly Mycobacterium tuberculosis complex) and should be notified per public health rules; confirmation with culture, molecular testing (Xpert MTB/RIF) and drug susceptibility is required.');
   else if(/malaria/i.test(i.name+' '+l.name))S.push('Malaria parasites are detected ('+r+'). This is a critical result requiring immediate clinical notification; species identification and parasite density determine management, and Plasmodium falciparum requires urgent treatment.');
   else S.push('Culture: '+org+' isolated. Significance depends on the specimen site and clinical context (pathogen versus colonizer or contaminant). Antimicrobial susceptibility is reported according to the laboratory antibiogram and interpretive guidelines (CLSI/EUCAST), and the results should guide targeted therapy.');
  });
  add('Microbiology',S);
 }
 // ---------------------------------------------------------------- BODY FLUIDS
 if(/csf|ascitic|pleural|synovial|fluid/i.test(i.name)){
  const S=[];
  if(/csf/i.test(i.name)){
   const cc=M(/^cell count/i),ne=M(/^neutrophils/i),ly=M(/^lymphocytes/i),pr=M(/^protein/i),gl=M(/^glucose/i),sg=G(/^glucose (random|fasting)|^glucose$/i,/mg\/dl/i);
   if(cc&&cc.f=='H'){const neP=ne?ne.v:null,lyP=ly?ly.v:null;
    S.push('CSF pleocytosis'+(neP!=null&&neP>=50?' (neutrophil predominant)':lyP!=null&&lyP>=50?' (lymphocyte predominant)':'')+(neP!=null&&neP>=50?': a neutrophilic pleocytosis with raised protein and low glucose is characteristic of bacterial meningitis and requires urgent clinical action (Gram stain, culture, blood culture).':lyP!=null&&lyP>=50?': a lymphocytic pleocytosis is characteristic of viral meningitis, but tuberculous, fungal (cryptococcal) and partially treated bacterial meningitis must be considered if protein is high or glucose is low.':'.'));}
   if(gl&&gl.f=='L'&&sg&&sg.v>0)S.push('The CSF/serum glucose ratio is below 0.4: hypoglycorrhachia is typical of bacterial, tuberculous and fungal meningitis.');
   else if(gl&&gl.f=='L')S.push('Low CSF glucose: compare with a simultaneous serum glucose; a CSF/serum ratio below 0.4 supports bacterial, tuberculous or fungal meningitis.');
   if(pr&&pr.f=='H')S.push('Raised CSF protein is non-specific (infection, Guillain-Barre syndrome, tumor, blood-brain barrier disruption, traumatic tap).');
  } else if(/ascitic/i.test(i.name)){
   const alb=M(/^albumin/i),sa=G(/^albumin$/i,/g\/dl/i),pmn=M(/^neutrophils \(pmn\)/i),pr=M(/^protein/i);
   if(alb&&sa){const saag=sa.v-alb.v;S.push('The serum-ascites albumin gradient (SAAG) '+(saag>=1.1?'is high, indicating portal hypertension (cirrhosis, heart failure, Budd-Chiari)':'is low, indicating a non-portal hypertensive cause (peritoneal carcinomatosis, tuberculosis, nephrotic syndrome, pancreatic ascites)')+'.')}
   if(pmn&&pmn.v>=250)S.push('The ascitic neutrophil (PMN) count is in the diagnostic range (250 cells/uL or above) of spontaneous bacterial peritonitis in the appropriate setting; culture in blood-culture bottles at the bedside and empirical antibiotics are required.');
   if(pr&&alb&&sa&&pr.v<1.5)S.push('Low ascitic protein (below 1.5 g/dL) in cirrhosis identifies patients at higher risk of spontaneous bacterial peritonitis.');
  }
  add('Pathology (Body Fluids)',S);
 }
 // ---------------------------------------------------------------- DRUG LEVELS
 if(/drug|level|trough|peak|vancomycin|gentamicin|digoxin|phenytoin|tacrolimus|cyclosporine|valpro|carbamazepine|lithium/i.test(i.name)&&mineL.length&&/^(phenytoin|carbamazepine|valproic|phenobarbital|digoxin|theophylline|vancomycin|gentamicin|amikacin|tobramycin|methotrexate|cyclosporine|tacrolimus|lithium)/i.test(i.name)){
  const S=[];abnormal.forEach(l=>{const f=flag(l,p);S.push(l.name+(f=='H'?' is above the usual therapeutic range; assess for toxicity, timing of the sample relative to the last dose, renal function and drug interactions, and consider dose reduction per the prescriber.':f=='L'?' is below the usual therapeutic range; verify the sampling time and adherence before a dose increase.':'.'))});
  add('Therapeutic Drug Monitoring',S);
 }

 // ---------------------------------------------------------------- assemble
 let paras=out.filter(o=>o.s.length);
 let gen2=false;
 if(!paras.length&&abnormal.length){
  const items=abnormal.slice(0,12).map(l=>l.name+' ('+(flag(l,p)=='H'?'high':flag(l,p)=='L'?'low':'abnormal')+')');
  paras=[{sp:'General',s:['Results outside the reference interval: '+items.join('; ')+(abnormal.length>12?'; and '+(abnormal.length-12)+' more':'')+'. No specific interpretive rule is available for this combination in the program. Clinical correlation, review of the sample and a repeat or confirmatory test are advised as appropriate.']}];
  gen2=true;
 }
 if(!paras.length)return{t:'',spec:'',gen:false,n:0};
 spec=paras[0].sp;
 const uniq=[...new Set(paras.map(x=>x.sp))];
 const t=paras.slice(0,2).map(x=>shortPara(x.s.join(' ').replace(/\n/g,'\n'))).join('\n');
 return{t,spec:(uniq.length>1&&uniq.every(x=>/^Clinical Chemistry/.test(x))?'Clinical Chemistry':uniq.slice(0,2).join(' / ')),gen:gen2,n:paras.length};
}
/* Generic, factual-only alerts for panels without a validated rule set:
   states which values are above/below their reference range. No diagnosis,
   no retest advice, no interpretation. */
function genericAlerts(v,p,i,ctx){
 const flag=ctx.flag,range=ctx.range;
 const es=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const mine=(i.sub||[i]).filter(l=>String(l.res==null?'':l.res).trim()!=='');
 const b=x=>'<b>'+x+'</b>';
 // PCR panels: a single Arabic-positive line naming the targets, never a mixed sentence
 if(/PCR/i.test(String(i.name||''))){
  const es2=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const pos=(i.sub||[i]).filter(l=>{const x=String(l.res==null?'':l.res).trim().toLowerCase();
   if(!x)return false;if(/^(not detected|not det|negative|non[- ]?reactive|undetectable|nil|absent)/.test(x))return false;
   return /detect|positiv|reactive/.test(x)||(isFinite(parseFloat(x))&&parseFloat(x)>0)});
  if(!pos.length)return [];
  if(i.sub)return [{k:'abn',t:'إيجابي: '+pos.map(l=>es2(String(l.name||''))).join('، ')+'.'}];
  const r=String(i.res||'').trim(),n0=parseFloat(r.replace(/,/g,''));
  if(isFinite(n0)&&n0>0)return [{k:'abn',t:'إيجابي: '+es2(String(i.name||''))+(i.unit?' — Viral load '+es2(r)+' '+es2(i.unit):' — '+es2(r))+'.'}];
  return [{k:'abn',t:'إيجابي: '+es2(String(i.name||''))+'.'}];
 }
 const hi=[],lo=[],abn=[];
 mine.forEach(l=>{
  const f=flag(l,p);if(!f)return;
  const rg=range?range(l,p):null;
  let rt='';
  if(rg&&rg[0]!=null&&rg[1]!=null&&String(rg[0])!==String(rg[1])){
   const _tx=String(l.txt==null?'':l.txt).trim();
   if(/^[<>]/.test(_tx))rt=es(_tx);else rt=es(rg[0])+' - '+es(rg[1]);
  }
  const nm=es(String(l.name||'').trim());
  const item=nm+' '+b(es(l.res))+(l.unit?' '+es(l.unit):'')+(rt?' (المدى '+rt+')':'');
  const n=N(l.res);
  if(n==null){if(f=='A')abn.push(nm+' '+b(es(l.res)));return}
  if(f=='H')hi.push(item);else if(f=='L')lo.push(item);else if(f=='A')abn.push(item);
 });
 const cap=a=>{const o=a.slice(0,6);if(a.length>6)o.push('و '+(a.length-6)+' غيرهم');return o.join('، ')};
 const out=[];
 if(hi.length)out.push({k:'hi',t:'قيم أعلى من المدى: '+cap(hi)+'.'});
 if(lo.length)out.push({k:'lo',t:'قيم أقل من المدى: '+cap(lo)+'.'});
 if(abn.length)out.push({k:'abn',t:'نتائج غير طبيعية: '+cap(abn)+'.'});
 return out;
}
/* Validated families add insight on top of the factual flag: the basic
   above/below-range chip must always be there, pattern chips never suppress it. */
function alertPick(v,p,i,ctx){let a=[];try{a=alertPick0(v,p,i,ctx)||[]}catch(e){a=[]}
 let b=[];try{b=genericAlerts(v,p,i,ctx)||[]}catch(e){b=[]}
 const seen=new Set(a.map(x=>String(x&&x.t||'')));return a.concat(b.filter(x=>!seen.has(String(x&&x.t||''))))}
function alertPick0(v,p,i,ctx){const n=String((i&&i.name)||'');if(/^CBC/i.test(n))return cbcAlerts(v,p,i,ctx);if(/^Liver Function/i.test(n))return lftAlerts(v,p,i,ctx);if(/^Kidney Function/i.test(n))return kftAlerts(v,p,i,ctx);if(/^Lipid Profile/i.test(n))return lipidAlerts(v,p,i,ctx);if(/^HbA1c/i.test(n))return hba1cAlerts(v,p,i,ctx);try{return genericAlerts(v,p,i,ctx)}catch(e){return []}}
window.CONS={build,alerts:alertPick,generic:genericAlerts,lft:lftAlerts,kft:kftAlerts,lipid:lipidAlerts,hba1c:hba1cAlerts};
})();
