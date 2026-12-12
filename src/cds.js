// QLS decision-support layer: critical values, delta/consistency checks, pattern suggestions.
// General adult reference thresholds from commonly used lab references. They are NOT the lab's policy:
// the laboratory must verify every limit against its own critical-value policy and analyzer/kit ranges.
// Output is an alert/suggestion for the laboratory specialist or physician. It is never a diagnosis.
(function () {
  const N = s => { const m = String(s == null ? '' : s).trim().match(/^[<>]?\s*(-?\d+(?:\.\d+)?)\s*$/); return m ? +m[1] : null; };
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const ageY = p => { const a = +p.age; if (isNaN(a)) return null; return p.unit == 'شهر' ? a / 12 : p.unit == 'يوم' ? a / 365 : a; };

  // [name regex, unit regex, critical low, critical high]
  const CR = [
    [/^hemoglobin$/i, /g\/dl/i, 7, 20],
    [/^hct$|^hematocrit$/i, /%/, 20, 60],
    [/^wbc( count)?$/i, /10\^3|10\^9/i, 2, 30],
    [/^platelets?( count)?$/i, /10\^3|10\^9/i, 20, 1000],
    [/^glucose( fasting| random| 2h|$)/i, /mg\/dl/i, 40, 500],
    [/^potassium/i, /mmol|meq/i, 2.5, 6.5],
    [/^sodium/i, /mmol|meq/i, 120, 160],
    [/^calcium total/i, /mg\/dl/i, 6, 13],
    [/^calcium ionized/i, /mmol/i, 0.8, 1.6],
    [/^magnesium/i, /mg\/dl/i, 1, 4.9],
    [/^phosphorus/i, /mg\/dl/i, 1, null],
    [/^creatinine$/i, /mg\/dl/i, null, 5],
    [/^bun$/i, /mg\/dl/i, null, 100],
    [/^bicarbonate/i, /mmol/i, 10, 40],
    [/^lactate$/i, /mmol/i, null, 4],
    [/^inr$/i, null, null, 5],
    [/^aptt$/i, /sec/i, null, 100],
    [/^fibrinogen$/i, /mg\/dl/i, 100, null],
    // Troponin critical high: above 100 ng/L (Main approved 2026-12-12). This is the single place to change it.
    [/^troponin [it](\s*\(hs\))?$/i, /ng\/l/i, null, 100]
  ];
  // consecutive-result change limits: [name regex, absolute change, relative change (fraction) or null, max days or null, label]
  const DELTA = [
    [/^hemoglobin$/i, 2, null, 60], [/^mcv$/i, 4, null, 60], [/^wbc( count)?$/i, 3, 0.5, 30],
    [/^platelets?( count)?$/i, 50, 0.5, 30], [/^creatinine$/i, 0.3, 0.5, 7], [/^potassium/i, 1, null, 14],
    [/^sodium/i, 8, null, 14], [/^calcium total/i, 1.5, null, 30]
  ];

  const CLIN_KW = {
    warf: /warfarin|coumadin|marevan|sintrom|وارفارين|ورفارين|سيولة|مسيل/, hep: /heparin|clexane|enoxaparin|هيبارين|كليكسان/, metf: /metformin|glucophage|ميتفورمين|جلوكوفاج/,
    ckd: /ckd|renal fail|kidney|dialysis|فشل كلو|كلى|الكلى|غسيل/, acei: /lisinopril|enalapril|ramipril|captopril|losartan|valsartan|candesartan|irbesartan|spironolactone|aldactone|ايناليبريل|لوسارتان|كابتوبريل|الدكتون|ارب|arb|ace inh/,
    diur: /furosemide|lasix|hydrochlorothiazide|hctz|thiazide|indapamide|لازكس|فيوروسيمايد|مدر/, statin: /statin|ستاتين|ليبيتور|كريستور|lipitor|crestor/, levo: /levothyrox|eltroxin|thyrox|الترواكسين|ايلتروكسين|ثيروكسين/,
    steroid: /prednis|cortison|dexameth|steroid|كورتيز|بريدنيزولون|ديكساميثازون/, biotin: /biotin|بيوتين|هير/, chemo: /chemo|radiother|كيماوي|اشعاع|إشعاع/, iron: /ferrous|iron|حديد|فيروجلوبين|ferrogradumet/,
    dm: /diabet|insulin|سكر|انسولين|إنسولين/
  };
  // alerts shown on the reception screen from the patient's context and the chosen tests
  function clinAlerts(C, p, names) {
    const out = []; if (!C) return out; const txt = ((C.meds || '') + ' ' + (C.cond || '')).toLowerCase(), FG = C.flags || [], has = k => CLIN_KW[k].test(txt) || FG.includes(k) || (k == 'dm' && FG.includes('ins')), T = re => names.some(n => re.test(n));
    if (p.sex == 'F' && C.preg == 'yes') out.push('حامل: المديات المرجعية للحامل بتختلف (هيموجلوبين، كرياتينين، TSH، ALP). المديات المطبوعة للبالغين غير الحوامل.');
    if (C.fast == 'no' && T(/glucose fasting|fbs|triglycer|lipid|insulin/i)) out.push('المريض غير صائم وفي تحاليل محتاجة صيام (سكر صائم / دهون / إنسولين). يفضل إعادة التحليل بعد صيام 8-12 ساعة.');
    if (has('biotin') && T(/tsh|t3|t4|troponin|psa|ferritin|vitamin|hcg|cortisol|prolactin|insulin|b12|folate|fsh|^lh|estradiol|testosterone|pth/i)) out.push('يتناول بيوتين: يسبب تداخلًا في تحاليل المناعة (هرمونات، تروبونين، فيتامينات). الأفضل إيقافه 48-72 ساعة قبل السحب.');
    if (has('iron') && T(/iron|ferritin|tibc/i)) out.push('يتناول حديد: يرتفع الحديد في الدم بعد الأقراص. الأفضل إيقافه 48 ساعة قبل تحليل الحديد.');
    if (has('levo') && T(/tsh|t4/i)) out.push('يتناول ثيروكسين: السحب قبل جرعة الصبح أفضل لتحاليل الغدة.');
    if (has('warf') && !T(/^pt|inr|prothrombin/i)) out.push('على وارفارين / مسيّل: لا يوجد INR في التحاليل المختارة.');
    if (has('hep') && !T(/aptt|ptt/i)) out.push('على هيبارين: لا يوجد aPTT في التحاليل المختارة.');
    if ((has('metf') || has('ckd')) && !T(/creatinine|kidney|kft|urea/i)) out.push('ميتفورمين / مرض كلوي: قد يحتاج إلى كرياتينين أو وظائف كلى.');
    if (has('dm') && !T(/hba1c|a1c/i)) out.push('مريض سكر: HbA1c غير مختار (إن لم يُجرَ حديثًا).');
    if (has('statin') && !T(/alt|sgpt|liver|lft/i)) out.push('يتناول ستاتين: قد يحتاج إلى وظائف كبد.');
    if (has('diur') && !T(/electrolyte|potassium|sodium/i)) out.push('يتناول مدر بول: قد يحتاج إلى صوديوم وبوتاسيوم.');
    if (has('chemo') && !T(/^cbc/i)) out.push('علاج كيماوي/إشعاعي: لا توجد صورة دم في التحاليل المختارة.');
    return out;
  }
  function leaves(v) { const o = []; v.items.forEach(i => (i.sub || [i]).forEach(l => o.push(l))); return o; }

  function analyze(v, p, ctx) {
    const flag = ctx.flag, hist = ctx.hist || (() => null);
    const out = { crit: [], alerts: [], interp: [], note: '' };
    const age = ageY(p);
    const L = leaves(v).filter(l => String(l.res == null ? '' : l.res).trim() !== '');
    if (!L.length) return out;
    if (age != null && age < 18) out.note = 'Pediatric patient: age-banded reference ranges and critical limits are APPROXIMATE general references and must be verified against the lab policy and kit insert. Chemistry patterns for adults (diabetes, eGFR, lipids) are not applied.';
    const adult = !(age != null && age < 18);
    const get = (re, unitRe) => { for (const l of L) { if (l.est) continue; if (re.test(l.name) && (!unitRe || unitRe.test(l.unit || ''))) { const n = N(l.res); if (n != null) return { l, v: n }; } } return null; };
    const f = x => x ? flag(l0(x), p) : '';
    const l0 = x => x.l;
    const sex = p.sex == 'F' ? 'F' : 'M';

    // ---------- 1. critical values
    if (adult) {
      L.forEach(l => {
        const n = N(l.res); if (n == null) return;
        CR.forEach(c => {
          if (!c[0].test(l.name) || (c[1] && !c[1].test(l.unit || ''))) return;
          if (c[2] != null && n < c[2]) out.crit.push({ id: l.name, leaf: l, dir: 'L', txt: l.name + ' ' + n + ' ' + (l.unit || '') + ' (critical low, below ' + c[2] + ')' });
          else if (c[3] != null && n > c[3]) out.crit.push({ id: l.name, leaf: l, dir: 'H', txt: l.name + ' ' + n + ' ' + (l.unit || '') + ' (critical high, above ' + c[3] + ')' });
        });
      });
    }
    if (!adult && age != null) {
      const inf = age < 28 / 365;
      const PC = [[/^hemoglobin$/i, /g\/dl/i, inf ? 9 : 7, 24], [/^wbc( count)?$/i, /10\^3|10\^9/i, inf ? 4 : 2, 40], [/^platelets?( count)?$/i, /10\^3|10\^9/i, 20, 1000],
        [/^glucose/i, /mg\/dl/i, inf ? 30 : 40, 400], [/^potassium/i, /mmol|meq/i, 2.5, inf ? 7.5 : 6.5], [/^sodium/i, /mmol|meq/i, 120, 160], [/^calcium total/i, /mg\/dl/i, inf ? 6.5 : 7, 12.5],
        [/^creatinine$/i, /mg\/dl/i, null, 2], [/^bilirubin total/i, /mg\/dl/i, null, inf ? 20 : null], [/^lactate$/i, /mmol/i, null, 4], [/^inr$/i, null, null, 4]];
      L.forEach(l => { const n = N(l.res); if (n == null) return; PC.forEach(c => { if (!c[0].test(l.name) || (c[1] && !c[1].test(l.unit || ''))) return;
        if (c[2] != null && n < c[2]) out.crit.push({ id: l.name, leaf: l, dir: 'L', txt: l.name + ' ' + n + ' ' + (l.unit || '') + ' (pediatric critical low, below ' + c[2] + '. Approximate, verify)' });
        else if (c[3] != null && n > c[3]) out.crit.push({ id: l.name, leaf: l, dir: 'H', txt: l.name + ' ' + n + ' ' + (l.unit || '') + ' (pediatric critical high, above ' + c[3] + '. Approximate, verify)' }); }); });
    }
    L.forEach(l => {   // categorical critical results
      const fl = flag(l, p);
      if (fl == 'A' && /malaria|blood culture|csf culture|troponin i rapid/i.test(l.name)) out.crit.push({ id: l.name, leaf: l, dir: 'A', txt: l.name + ': ' + l.res + ' (critical categorical result)' });
    });

    const imm = re => { const q = L.find(l => re.test(l.name) && /%/.test(l.unit || '') && N(l.res) != null && N(l.res) > 0); return q ? { l: q, v: N(q.res) } : null; };
    const bl = imm(/^blasts?/i);
    if (bl) out.crit.push({ id: 'Blasts', leaf: bl.l, dir: 'A', txt: 'Blasts ' + bl.v + '% in the differential (critical categorical result. Lab policy decides)' });
    // values
    const hb = get(/^hemoglobin$/i, /g\/dl/i), rbc = get(/^rbc$|^rbc count$/i, /10\^(6|12)/i), hct = get(/^hct$|^hematocrit$/i, /%/),
      mcv = get(/^mcv$/i), mch = get(/^mch$/i), mchc = get(/^mchc$/i), rdw = get(/^rdw/i),
      wbc = get(/^wbc( count)?$/i, /10\^3|10\^9/i), plt = get(/^platelets?( count)?$/i, /10\^3|10\^9/i);
    const pct = re => get(re, /%/);
    const absOf = (re) => { const a = get(re, /10\^3|10\^9/i); if (a) return a.v; const q = pct(re); return q && wbc ? wbc.v * q.v / 100 : null; };
    const neutA = absOf(/^neutrophils?/i), lymA = absOf(/^lymphocytes?/i), monoA = absOf(/^monocytes?/i), eosA = absOf(/^eosinophils?/i);
    if (adult && neutA != null && neutA < 0.5 && !out.crit.some(c => c.id == 'ANC')) out.crit.push({ id: 'ANC', leaf: null, dir: 'L', txt: 'Absolute neutrophil count ' + r2(neutA) + ' 10^3/uL (computed, critical below 0.5)' });

    // ---------- 2. consistency, plausibility, delta
    const A = (lvl, txt, rep) => out.alerts.push({ lvl, txt, rep: rep || '' });
    if (hb && hct && Math.abs(hct.v - 3 * hb.v) > 3) A('warn', 'Hb x 3 = ' + r1(3 * hb.v) + ' but HCT is ' + hct.v + '. The rule of three is not met. Possible sample/analyzer problem, lipemia, hemolysis, or mixed sample.', 'Repeat CBC on a fresh sample.');
    if (hb && hct && hct.v > 0 && !L.some(x => /^mchc$/i.test(x.name) && x.auto)) { const c = hb.v * 100 / hct.v; if (mchc && Math.abs(c - mchc.v) > 1.5) A('warn', 'Reported MCHC ' + mchc.v + ' differs from calculated ' + r1(c) + ' (Hb/HCT).', 'Check entry or repeat.'); }
    if (mchc && mchc.v > 36.5) A('warn', 'MCHC ' + mchc.v + ' g/dL is above 36.5. Consider hemolysis, lipemia, cold agglutinins, spherocytes, or a measurement error.', 'Repeat; review smear; warm the sample if cold agglutinins are suspected.');
    if (hct && rbc && mcv && rbc.v > 0) { const c = hct.v * 10 / rbc.v; if (Math.abs(c - mcv.v) > 5) A('warn', 'Reported MCV ' + mcv.v + ' differs from calculated ' + r1(c) + ' (HCT x10 / RBC).', 'Check entry or repeat.'); }
    if (hb && rbc && mch && rbc.v > 0) { const c = hb.v * 10 / rbc.v; if (Math.abs(c - mch.v) > 2) A('warn', 'Reported MCH ' + mch.v + ' differs from calculated ' + r1(c) + ' (Hb x10 / RBC).', 'Check entry or repeat.'); }
    if (mcv && (mcv.v < 50 || mcv.v > 130)) A('warn', 'MCV ' + mcv.v + ' fL is outside the usual physiological limits.', 'Verify the result; repeat.');
    if (hb && (hb.v > 22 || hb.v < 2.5)) A('warn', 'Hemoglobin ' + hb.v + ' g/dL is almost incompatible with life or implausibly high. Verify patient and sample.', 'Repeat on a fresh sample.');
    const hasNT = pct(/^neutrophils$/); const pc = ['neutrophils?', 'lymphocytes?', 'monocytes?', 'eosinophils?', 'basophils?', 'bands?', 'metamyelocytes?', 'myelocytes?', 'promyelocytes?', 'blasts?', 'atypical lymphocytes?'].filter(n => !(hasNT && n == 'bands?')).map(n => pct(new RegExp('^' + n))).filter(Boolean);
    if (pc.length >= 4) { const s = pc.reduce((a, x) => a + x.v, 0); if (Math.abs(s - 100) > 3) A('warn', 'Differential percentages add up to ' + r1(s) + ' instead of 100.', 'Check differential entry.'); }
    if (plt && plt.v < 100 && adult) A('warn', 'Platelets ' + plt.v + ' 10^3/uL. Exclude EDTA platelet clumping or satellitism and giant platelets before reporting.', 'Review the smear or re-run in a citrate tube.');
    if (wbc && wbc.v > 50 && adult) A('warn', 'WBC ' + wbc.v + ' 10^3/uL is very high. Review the smear for blasts or immature cells; check nucleated RBC interference.', 'Smear review.');
    const nr = g1(/^nrbc$/i);
    if (nr && nr.v >= 1 && wbc) A('warn', 'NRBC ' + nr.v + ' per 100 WBC. Automated WBC counts include NRBC. Corrected WBC = WBC x 100 / (100 + NRBC) = ' + r2(wbc.v * 100 / (100 + nr.v)) + ' 10^3/uL.', 'Report the corrected WBC per lab policy.');
    // ---------- 3. pattern suggestions (technician-only by default)
    const I = (id, title, text, suggest, repeat, cat) => out.interp.push({ id, title, text, suggest, repeat, cat: cat || 'd' });
    const fl = k => (k ? flag(k.l, p) : '');
    const anemia = hb && fl(hb) == 'L';
    const mi = mcv && fl(mcv) == 'L', ma = mcv && fl(mcv) == 'H';
    if (anemia && mi && ((mch && fl(mch) == 'L') || (mchc && fl(mchc) == 'L') || !mch)) {
      const ment = mcv && rbc && rbc.v > 0 ? r1(mcv.v / rbc.v) : null;
      I('cbc-micro', 'Microcytic hypochromic anemia pattern',
        'Common causes are iron deficiency, thalassemia trait, and less often anemia of chronic disease.' + (ment != null ? ' Mentzer index (MCV/RBC) = ' + ment + (ment < 13 ? ': below 13, which favors thalassemia trait.' : ': above 13, which favors iron deficiency.') : '') + (rdw && fl(rdw) == 'H' ? ' A raised RDW favors iron deficiency.' : ''),
        ['Ferritin', 'Serum iron, TIBC and transferrin saturation', 'CRP (ferritin is an acute-phase protein)', 'Peripheral blood smear', ment != null && ment < 13 ? 'Hemoglobin electrophoresis or HPLC' : 'Hemoglobin electrophoresis or HPLC if iron studies are normal'],
        'Repeat not required for the pattern itself; follow-up tests suggested.');
    } else if (!anemia && mi && rbc && fl(rbc) == 'H') {
      I('cbc-micro-poly', 'Microcytosis with raised RBC count and no anemia', 'This combination is typical of thalassemia trait, although early iron deficiency is also possible.', ['Hemoglobin electrophoresis or HPLC', 'Ferritin and iron studies', 'Peripheral blood smear'], 'No repeat needed; confirmatory tests suggested.');
    }
    if (anemia && ma) I('cbc-macro', 'Macrocytic anemia pattern', 'Common causes are vitamin B12 or folate deficiency, liver disease, alcohol, hypothyroidism, hemolysis with reticulocytosis, some drugs, and marrow disorders.', ['Vitamin B12 and folate', 'Reticulocyte count', 'Peripheral blood smear (macro-ovalocytes, hypersegmented neutrophils)', 'TSH and liver function tests'], 'Repeat CBC only if an analyzer problem or cold agglutinins are suspected.');
    else if (!anemia && ma) I('cbc-macro-only', 'Macrocytosis without anemia', 'Can be seen with B12 or folate deficiency, alcohol, liver disease, hypothyroidism, or drugs.', ['Vitamin B12 and folate', 'TSH', 'Liver function tests'], 'No repeat needed.');
    if (anemia && mcv && !mi && !ma) I('cbc-normo', 'Normocytic anemia pattern', 'Possible causes include acute blood loss, anemia of chronic disease or inflammation, renal disease, early iron deficiency, hemolysis, or marrow suppression.', ['Reticulocyte count', 'Ferritin, iron studies and CRP', 'Creatinine and eGFR', 'Peripheral blood smear', 'Bilirubin and LDH if hemolysis is suspected'], 'Repeat not required; reticulocyte count and smear help classify.');
    if (hb && ((fl(hb) == 'H') || (hct && fl(hct) == 'H')) && !(out.crit.some(c => c.id == 'Hemoglobin' && c.dir == 'H')))
      I('cbc-poly', 'Raised hemoglobin / hematocrit', 'Can be due to dehydration, smoking, chronic hypoxia, high altitude, or polycythemia vera.', ['Repeat after adequate hydration', 'Erythropoietin level', 'JAK2 mutation if persistent', 'Oxygen saturation'], 'Repeat recommended to confirm.');
    const cy = [hb && fl(hb) == 'L', wbc && fl(wbc) == 'L', plt && fl(plt) == 'L'].filter(Boolean).length;
    if (cy == 3) I('cbc-pancyto', 'Pancytopenia pattern', 'Low hemoglobin, WBC and platelets together. Causes include marrow failure or infiltration, B12/folate deficiency, hypersplenism, viral infection, and drugs.', ['Peripheral blood smear', 'Reticulocyte count', 'Vitamin B12 and folate', 'Liver tests and abdominal ultrasound for spleen size', 'Hematology review; bone marrow examination at the physician\'s discretion'], 'Repeat on a fresh sample to confirm.');
    else if (cy == 2) I('cbc-bicyto', 'Bicytopenia pattern', 'Two cell lines are reduced.', ['Peripheral blood smear', 'Reticulocyte count', 'Vitamin B12 and folate'], 'Repeat recommended to confirm.');
    if (wbc && fl(wbc) == 'H') {
      const parts = [];
      if (adult && neutA != null && neutA > 7.5) parts.push('neutrophilia (absolute ' + r1(neutA) + ' 10^3/uL), usually from bacterial infection, inflammation, stress, or steroids' + (wbc.v >= 15 ? '. At this level a left shift or toxic changes are possible: review the smear for bands, toxic granulation and Dohle bodies' : ''));
      if (adult && lymA != null && lymA > 4) parts.push('lymphocytosis (absolute ' + r1(lymA) + ' 10^3/uL): viral infection, pertussis, or a lymphoproliferative disorder if persistent. Look for atypical lymphocytes on the smear');
      if (monoA != null && monoA > 1) parts.push('monocytosis (absolute ' + r1(monoA) + ' 10^3/uL)');
      if (eosA != null && eosA > 0.5) parts.push('eosinophilia (absolute ' + r1(eosA) + ' 10^3/uL): allergy, parasitic infection, or drugs');
      I('cbc-leuko', 'Leukocytosis' + (parts.length ? '' : ' (no differential entered)'), (parts.length ? parts.join('. ') + '.' : 'Enter the differential to classify.'), ['Peripheral blood smear', 'CRP', (eosA != null && eosA > 0.5) ? 'Stool examination for parasites' : 'Clinical correlation'], wbc.v > 30 ? 'Repeat recommended.' : 'Repeat not required unless unexplained or persistent.');
    }
    if (wbc && fl(wbc) == 'L') I('cbc-leuko-low', 'Leukopenia' + (neutA != null && neutA < 1.5 ? ' with neutropenia (absolute ' + r2(neutA) + ' 10^3/uL)' : ''), 'Causes include viral infection, drugs, autoimmune disease, marrow disorders, and nutritional deficiency. Constitutional (benign ethnic) neutropenia is common in some populations.', ['Peripheral blood smear', 'Repeat CBC with differential in 1 to 2 weeks if mild', 'Vitamin B12 and folate'], neutA != null && neutA < 1 ? 'Repeat recommended soon.' : 'Repeat recommended to confirm.');
    if (plt && fl(plt) == 'L') I('cbc-thrombo', 'Thrombocytopenia', 'Exclude pseudothrombocytopenia (EDTA clumping) first. True causes include immune thrombocytopenia, infections (including viral), liver disease and splenomegaly, drugs, and marrow disorders.', ['Smear review for clumps or giant platelets', 'Repeat in a citrate tube', 'Liver tests, hepatitis serology', 'Medication history'], plt.v < 50 ? 'Repeat urgently and notify the physician.' : 'Repeat recommended to confirm.');
    if (plt && fl(plt) == 'H') I('cbc-thrombocytosis', 'Thrombocytosis', 'Most often reactive (iron deficiency, infection or inflammation, after surgery or splenectomy). Persistent unexplained thrombocytosis needs hematology review.', ['Ferritin and iron studies', 'CRP', 'Repeat CBC in a few weeks'], 'Repeat recommended.');
    if (rdw && fl(rdw) == 'H' && mcv && !mi && !ma && !anemia) I('cbc-rdw', 'Raised RDW with normal MCV and Hb', 'Can be an early sign of iron, B12 or folate deficiency or of a mixed picture.', ['Ferritin', 'Vitamin B12 and folate', 'Peripheral blood smear'], 'No repeat needed.');

    // ---------- extension: serology, hormones, cardiac, tumor markers, other panels (age-independent unless stated)
    function ext() {
      const pos = re => { const l = L.find(x => re.test(x.name)); return l && /^(reactive|positive|detected|present)/i.test(String(l.res).trim()) ? l : null; };
      const tit = l => { const m = l ? String(l.res).match(/1:(\d+)/) : null; return m ? +m[1] : 0; };
      const nm = re => L.find(x => re.test(x.name));
      const ulnX = x => { const r = x && ctx.range(x.l || x, p); return r ? r[1] : null; };
      const fx = k => (k ? flag(k.l, p) : '');
      const s2 = 'Reactive screening results need confirmation. Do not report a final diagnosis from one screening test.';
      let l;
      if (pos(/^hbsag/i)) I('ser-hbv', 'HBsAg reactive', 'Reactive screen for hepatitis B surface antigen. ' + s2, ['Repeat or confirm with a second assay / neutralization per kit instructions', 'HBV DNA (viral load)', 'HBeAg / anti-HBe, anti-HBc IgM and total', 'ALT, AST, bilirubin'], 'Confirmation recommended before final report.');
      if (pos(/^hcv ab|^anti-hcv/i)) I('ser-hcv', 'HCV antibody reactive', 'Antibody reactivity indicates past or current exposure. ' + s2, ['HCV RNA PCR (current infection)', 'ALT, AST', 'HCV genotype if RNA is detected'], 'Confirmation by HCV RNA recommended.');
      if (pos(/^hiv/i)) I('ser-hiv', 'HIV screen reactive', 'Reactive 4th generation screen. Handle as confidential. ' + s2, ['Confirmatory testing per the national algorithm (differentiation assay and/or HIV-1 RNA)', 'Repeat on a new sample'], 'Confirmatory testing required before any final report.');
      const vd = pos(/^vdrl|^rpr/i), tp = pos(/^tpha|^tppa|^fta-abs/i), vdl = nm(/^vdrl|^rpr/i), tpl = nm(/^tpha|^tppa|^fta-abs/i);
      if (vd && !tpl) I('ser-vdrl', 'VDRL/RPR reactive', 'Non-treponemal test is reactive. False positives occur in pregnancy, autoimmune disease and some infections.', ['TPHA / TPPA or FTA-ABS (treponemal confirmation)', 'Titer of the reactive test'], 'Confirmation required.');
      if (vd && tp) I('ser-syph', 'VDRL/RPR and TPHA both reactive', 'Pattern consistent with syphilis infection (active or treated). Clinical staging and treatment history decide significance.', ['Quantitative VDRL/RPR titer for follow-up', 'Clinical correlation'], 'No repeat needed to confirm; titer for monitoring.');
      if (!vd && tp && vdl) I('ser-tpha', 'TPHA reactive with VDRL/RPR non-reactive', 'May indicate past treated syphilis, very early or late infection, or a false positive.', ['FTA-ABS or a second treponemal assay', 'Clinical and treatment history'], 'Confirmation recommended.');
      const wo = nm(/typhi o$/i), wh = nm(/typhi h$/i);
      if (tit(wo) >= 160 || tit(wh) >= 160) I('ser-widal', 'Widal titer at or above 1:160', 'A single raised titer is suggestive only (vaccination, previous infection and cross-reactions are common). A four-fold rise in paired samples is more meaningful.', ['Blood culture (best in the first week)', 'Typhoid IgM (rapid) if available', 'Repeat Widal after 7 to 10 days'], 'Repeat after 7 to 10 days to look for a rising titer.');
      const bt = nm(/^brucella agglutination/i);
      if (tit(bt) >= 160 || pos(/^brucella ig[mg]|^rose bengal/i)) I('ser-bruc', 'Brucella serology positive or titer at or above 1:160', 'Supports brucellosis in a patient with compatible history or symptoms. Low titers can be residual or cross-reacting.', ['Brucella IgM and IgG', '2-mercaptoethanol or Coombs test', 'Blood culture', 'CBC and liver tests'], 'Repeat in 2 weeks if titer is borderline.');
      if (pos(/^h\. pylori/i)) I('ser-hp', 'H. pylori positive', 'Indicates current infection (stool antigen / urea breath test). Treatment decisions belong to the physician.', ['Test of cure at least 4 weeks after treatment and 2 weeks off PPI (if treated)'], 'No repeat needed.');
      if (pos(/^dengue ns1|^dengue igm/i)) I('ser-dengue', 'Dengue marker positive', 'Supports acute dengue in the right clinical and epidemiological setting. Watch for falling platelets and rising hematocrit.', ['CBC with platelets and HCT, repeated daily if clinically indicated', 'ALT, AST', 'Dengue IgG/IgM pair'], 'Serial CBC recommended.');
      const igm = [['CMV', /^cmv igm/i], ['Rubella', /^rubella igm/i], ['Toxoplasma', /^toxoplasma igm/i], ['HSV', /^hsv igm/i]].filter(x => pos(x[1]));
      if (igm.length) I('ser-igm', igm.map(x => x[0]).join(', ') + ' IgM positive', 'IgM can persist for months and can be falsely positive. In pregnancy this needs careful interpretation.', ['IgG and IgG avidity', 'Repeat IgM/IgG after 2 weeks', 'PCR where appropriate'], 'Repeat after about 2 weeks recommended.');
      if (nm(/mtb|gene ?xpert|tb pcr/i) && pos(/mtb|gene ?xpert|tb pcr/i)) I('ser-tb', 'M. tuberculosis detected', 'Check the rifampicin resistance result printed with the test.', ['Culture and drug susceptibility', 'Chest imaging at the physician\'s discretion'], 'Notify per local regulations.');
      const ana = nm(/^ana/i);
      if (ana && /positive/i.test(ana.res)) I('ser-ana', 'ANA positive' + (tit(ana) ? ' (1:' + tit(ana) + ')' : ''), 'Low titers occur in healthy people. Titer of 1:160 and above with symptoms is more meaningful. Pattern matters.', ['Anti-dsDNA', 'ENA panel (SSA, SSB, Sm, RNP, Scl-70)', 'Complement C3 and C4'], 'No repeat needed.');
      const rf = g1(/^rheumatoid factor/i), ccp = g1(/^anti-ccp/i);
      if ((rf && fx(rf) == 'H') || (ccp && fx(ccp) == 'H')) I('ser-ra', ccp && fx(ccp) == 'H' ? 'Anti-CCP raised' : 'Rheumatoid factor raised', 'Anti-CCP is more specific for rheumatoid arthritis than RF. RF is also raised in infections, other autoimmune disease and in some healthy older people.', ['Anti-CCP / RF (whichever was not done)', 'ESR, CRP', 'Clinical correlation'], 'No repeat needed.');
      const aso = g1(/^aso titer/i);
      if (aso && fx(aso) == 'H') I('ser-aso', 'ASO raised', 'Indicates recent streptococcal infection. Titers stay raised for weeks to months.', ['Anti-DNase B', 'Repeat ASO after 2 weeks to show a rising titer', 'ESR/CRP'], 'Paired sample after 2 weeks recommended.');
      // cardiac
      const tn = g1(/^troponin [it] \(hs\)/i), ckmb = g1(/^ck-mb/i), nt = g1(/^nt-probnp/i), bnp = g1(/^bnp$/i), ldh = g1(/^ldh/i), myo = g1(/^myoglobin/i);
      if (tn && fx(tn) == 'H') { const u = ulnX(tn); if (u && tn.v >= 5 * u && !out.crit.some(c => c.id == tn.l.name)) out.crit.push({ id: tn.l.name, leaf: tn.l, dir: 'H', txt: tn.l.name + ' ' + tn.v + ' ' + (tn.l.unit || '') + ' (at least 5x upper reference limit. Lab policy decides the critical cut-off)' }); }
      if (ckmb && fx(ckmb) == 'H' && !(tn && fx(tn) == 'H')) I('card-ckmb', 'CK-MB raised without raised troponin', 'CK-MB also rises with skeletal muscle injury, exercise and renal disease. Troponin is the preferred marker.', ['hs-Troponin', 'Total CK'], 'Serial sampling recommended if chest pain.');
      if (nt) { const a = ageY(p); const cut = a == null ? 125 : a < 50 ? 450 : a <= 75 ? 900 : 1800; if (nt.v > 125) I('card-nt', 'NT-proBNP raised', 'Value above 125 pg/mL. For acute heart failure the age-adjusted rule-in cut-off is ' + cut + ' pg/mL' + (nt.v >= cut ? ' (this result is above it)' : ' (this result is below it)') + '. Renal impairment, atrial fibrillation and age raise the level.', ['Echocardiography at the physician\'s discretion', 'Creatinine / eGFR'], 'No repeat needed.'); }
      if (bnp && bnp.v > 100) I('card-bnp', 'BNP above 100 pg/mL', 'Supports heart failure in the right setting. Renal impairment and obesity change the level.', ['Echocardiography at the physician\'s discretion'], 'No repeat needed.');
      if (ldh && fx(ldh) == 'H') {
        const bil = g1(/^bilirubin total/i), hbq = g1(/^hemoglobin$/i);
        if (hbq && fx(hbq) == 'L' && bil && fx(bil) == 'H') I('hem-ldh', 'Raised LDH with anemia and raised bilirubin', 'Pattern that suggests hemolysis. Sample hemolysis also raises LDH.', ['Reticulocyte count', 'Peripheral smear', 'Haptoglobin', 'Direct antiglobulin test', 'Indirect bilirubin'], 'Repeat if the sample was hemolyzed.');
        else I('ldh', 'Raised LDH', 'Not specific: hemolysis (including in vitro), tissue damage, hematologic malignancy, liver or muscle disease.', ['Check the sample for hemolysis', 'Clinical correlation'], 'Repeat if the sample was hemolyzed.');
      }
      // other
      const pct = g1(/^procalcitonin/i);
      if (pct && pct.v >= 0.5) I('pct', pct.v >= 2 ? 'Procalcitonin 2 ng/mL or above' : 'Procalcitonin 0.5 ng/mL or above', pct.v >= 2 ? 'High likelihood of systemic bacterial infection or sepsis in a compatible patient.' : 'Bacterial infection is possible. Interpret with the clinical picture.', ['Blood culture (before antibiotics if possible)', 'CBC, CRP, lactate'], 'Repeat in 24 to 48 hours to follow the trend.');
      const b12 = g1(/^vitamin b12/i), fol = g1(/^folate/i), mc = g1(/^mcv$/i);
      if (b12 && fx(b12) == 'L') I('b12', 'Low vitamin B12', 'Deficiency causes macrocytic anemia and neurological symptoms. Borderline values may need confirmation.', ['Methylmalonic acid or homocysteine if borderline', 'CBC and smear', 'Anti-intrinsic factor antibodies'], 'No repeat needed unless borderline.');
      if (fol && fx(fol) == 'L') I('folate', 'Low folate', 'Check diet, alcohol, drugs and malabsorption. Always rule out B12 deficiency before giving folate alone.', ['Vitamin B12', 'CBC'], 'No repeat needed.');
      const am = g1(/^ammonia/i);
      if (am && am.v > 100) out.crit.push({ id: am.l.name, leaf: am.l, dir: 'H', txt: am.l.name + ' ' + am.v + ' ' + (am.l.unit || '') + ' (critical high, above 100). Sample handling (ice, fast transport) strongly affects ammonia.' });
      const amy = g1(/^amylase/i), au = amy && ulnX(amy);
      if (amy && au && amy.v >= 3 * au) I('amylase', 'Amylase 3x ULN or more', 'Supports acute pancreatitis in the right setting. Lipase is more specific.', ['Lipase', 'Imaging at the physician\'s discretion'], 'No repeat needed.');
      // hormones and tumor markers
      const hc = g1(/^beta-hcg/i), female = p.sex == 'F';
      if (hc && hc.v >= 5) I('hcg', 'Raised beta-hCG', female ? 'Consistent with pregnancy if no other cause. Very high or abnormally rising values need clinical review (molar pregnancy, ectopic).' : 'In a male, or a non-pregnant female, raised hCG can indicate a germ-cell or other tumor.', female ? ['Repeat after 48 hours (expected rise about 50 to 100 percent in early pregnancy)', 'Pelvic ultrasound'] : ['AFP, LDH', 'Testicular ultrasound at the physician\'s discretion'], 'Repeat after 48 hours recommended.');
      const psa = g1(/^psa total/i);
      if (psa && psa.v > 4) I('psa', 'PSA above 4 ng/mL', 'Also raised by prostatitis, BPH, recent ejaculation, cycling and catheterization. Age-specific ranges apply.', ['Repeat after 6 weeks avoiding ejaculation, cycling and instrumentation', 'Free PSA and free/total ratio', 'Urine analysis for infection'], 'Repeat recommended before further action.');
      const afp = g1(/^afp/i), cea = g1(/^cea/i), ca = g1(/^ca 125/i);
      if (afp && fx(afp) == 'H') I('afp', afp.v >= 400 ? 'AFP 400 ng/mL or above' : 'AFP raised', 'Raised in hepatocellular carcinoma, germ-cell tumors, pregnancy, chronic hepatitis and cirrhosis. Tumor markers are not diagnostic alone.', ['Liver ultrasound / imaging at the physician\'s discretion', 'Liver function tests, hepatitis markers'], 'Repeat to follow the trend.');
      if (cea && fx(cea) == 'H') I('cea', 'CEA raised', 'Smoking and inflammation raise CEA. It is used mainly for follow-up of colorectal cancer, not for screening.', ['Clinical correlation', 'Repeat to follow the trend'], 'Repeat to follow the trend.');
      if (ca && fx(ca) == 'H') I('ca125', 'CA 125 raised', 'Raised in many benign conditions (menstruation, endometriosis, fibroids, pelvic infection, liver disease) as well as ovarian cancer.', ['Pelvic ultrasound at the physician\'s discretion'], 'Repeat to follow the trend.');
      const prl = g1(/^prolactin/i);
      if (prl && fx(prl) == 'H') I('prl', prl.v > 100 ? 'Prolactin above 100 ng/mL' : 'Raised prolactin', 'Exclude pregnancy, drugs, stress, hypothyroidism and macroprolactin. Values above 100 ng/mL raise the possibility of a pituitary adenoma.', ['Repeat fasting, rested, mid-morning', 'Macroprolactin (PEG precipitation)', 'TSH, beta-hCG, creatinine'], 'Repeat recommended.');
      const fsh = g1(/^fsh/i), lh = g1(/^lh/i), e2 = g1(/^estradiol/i), tst = g1(/^testosterone/i);
      if (female && fsh && lh && lh.v / fsh.v >= 2 && ((tst && fx(tst) == 'H') || true)) I('pcos', 'LH to FSH ratio of 2 or more' + (tst && fx(tst) == 'H' ? ' with raised testosterone' : ''), 'Compatible with a PCOS-type pattern in the right clinical setting (cycle day matters). Not diagnostic alone.', ['Free androgen index / SHBG', 'AMH, 17-OH progesterone', 'Pelvic ultrasound'], 'Repeat on day 2 to 5 of the cycle.');
      if (female && fsh && fx(fsh) == 'H' && (ageY(p) || 99) < 40) I('poi', 'Raised FSH under age 40', 'May indicate reduced ovarian reserve or primary ovarian insufficiency. Needs confirmation.', ['Repeat FSH after 4 to 6 weeks with estradiol', 'AMH'], 'Repeat after 4 to 6 weeks.');
      if (!female && tst && fx(tst) == 'L') I('hypogon', 'Low testosterone' + (fsh && lh ? (fx(fsh) == 'H' || fx(lh) == 'H' ? ' with raised gonadotropins (primary pattern)' : ' with non-raised gonadotropins (secondary pattern)') : ''), 'Confirm with a morning sample on a second day.', ['Repeat morning (8 to 10 am) total testosterone', 'LH, FSH, prolactin', 'SHBG / free testosterone'], 'Repeat recommended.');
      const co = g1(/^cortisol am/i);
      if (co && co.v < 3) I('cort-low', 'Cortisol AM below 3 ug/dL', 'Strongly suggests adrenal insufficiency if the sample was truly taken in the morning. Exogenous steroids interfere.', ['ACTH', 'Short ACTH stimulation test per physician'], 'Confirm sample time. Repeat recommended.');
      if (co && co.v > 25) I('cort-high', 'Cortisol AM above 25 ug/dL', 'Stress, estrogen therapy, obesity and sampling time raise cortisol. Not diagnostic of Cushing syndrome.', ['Overnight 1 mg dexamethasone suppression test', 'Late-night salivary cortisol', '24h urinary free cortisol'], 'Repeat recommended.');
      return;
    }
    function g1(re) { for (const x of L) { if (re.test(x.name)) { const n = N(x.res); if (n != null) return { l: x, v: n }; } } return null; }
    // ---------- patient context (medications, conditions, fasting, pregnancy) from the reception screen
    function clin() {
      const C = ctx.clin; if (!C) return;
      const K = CLIN_KW, txt = ((C.meds || '') + ' ' + (C.cond || '')).toLowerCase(), FG = C.flags || [];
      const has = k => K[k].test(txt) || FG.includes(k) || (k == 'dm' && FG.includes('ins')) || (k == 'ckd' && FG.includes('ckd'));
      const g = (re, u) => get(re, u);
      const preg = p.sex == 'F' && C.preg == 'yes';
      let wk = null; if (preg && C.lmp) { const d = (Date.now() - new Date(C.lmp).getTime()) / 864e5; if (d > 0 && d < 330) wk = Math.floor(d / 7); }
      const tri = wk == null ? null : wk < 14 ? 1 : wk < 28 ? 2 : 3;
      const fl2 = k => (k ? flag(k.l, p) : '');
      const inr = g(/^inr$/i), cr = g(/^creatinine$/i, /mg\/dl/i), kk = g(/^potassium/i), na = g(/^sodium/i), tsh = g(/^tsh$/i), glu = g(/^glucose/i, /mg\/dl/i), hbq = g(/^hemoglobin$/i, /g\/dl/i), ferq = g(/^ferritin/i), wbcq = g(/^wbc( count)?$/i, /10\^3|10\^9/i);
      const alt = g(/^alt/i, /u\/l/i), ast = g(/^ast/i, /u\/l/i), ck = g(/^ck(-total| total)?$|^cpk/i);
      const P = (id, title, text, suggest, rep) => I('clin-' + id, 'Patient context: ' + title, text, suggest || [], rep || '');
      if (has('warf') && inr) P('warf', 'on warfarin / oral anticoagulant', 'INR ' + inr.v + ' should be judged against the therapeutic target set by the physician (commonly 2.0 to 3.0, higher for some mechanical valves), not against the normal range.', inr.v > 3.5 ? ['Inform the physician: INR above the usual target range', 'Check for bleeding signs, drug and diet interactions'] : [], 'No repeat needed unless sample problem.');
      if (has('hep') && g(/^aptt$/i)) P('hep', 'on heparin', 'aPTT should be judged against the therapeutic target of the heparin protocol, not the normal range. Sample timing relative to the dose matters.', [], '');
      if ((has('metf') || has('ckd')) && cr && fl2(cr) == 'H') P('renal', 'metformin or kidney disease with raised creatinine', 'Reduced kidney function with metformin raises the risk of lactic acidosis. Physician review of the dose is suggested.', ['eGFR', 'Lactate if the patient is unwell'], 'Repeat if the sample was not fresh.');
      if (has('acei') && kk && fl2(kk) == 'H') P('acei', 'on ACE inhibitor / ARB / potassium-sparing drug with raised potassium', 'These drugs can raise potassium. Still exclude hemolysis and delayed separation first.', ['Repeat on a fresh sample', 'Creatinine and eGFR'], 'Repeat recommended.');
      if (has('diur') && ((kk && fl2(kk) == 'L') || (na && fl2(na) == 'L'))) P('diur', 'on a diuretic with low potassium or sodium', 'Diuretics commonly lower potassium and sodium.', ['Magnesium', 'Repeat after physician review'], '');
      if (has('statin') && ((alt && fl2(alt) == 'H') || (ast && fl2(ast) == 'H') || (ck && fl2(ck) == 'H'))) P('statin', 'on a statin with raised ALT/AST/CK', 'Statins can raise liver enzymes and, rarely, CK (myopathy). Physician review is suggested.', ['CK if muscle symptoms'], '');
      if (has('levo') && tsh && fl2(tsh) != '') P('levo', 'on levothyroxine with abnormal TSH', 'May reflect dose adjustment needs, poor adherence, or timing and interacting drugs (iron, calcium taken close to the dose).', ['Free T4', 'Repeat 6 to 8 weeks after any dose change'], '');
      if (has('steroid') && ((glu && fl2(glu) == 'H') || (wbcq && fl2(wbcq) == 'H'))) P('steroid', 'on corticosteroids with raised glucose or WBC', 'Steroids raise glucose and cause a neutrophilic leukocytosis without infection.', [], '');
      if (has('chemo') && (hbq && fl2(hbq) == 'L' || wbcq && fl2(wbcq) == 'L')) P('chemo', 'chemotherapy / radiotherapy with low counts', 'Cytopenia is expected after treatment. Check the neutrophil count and report urgently if critical.', ['Absolute neutrophil count', 'Platelets'], '');
      if (has('iron') && ferq) P('iron', 'taking iron supplements', 'Serum iron rises for hours after iron tablets. Ferritin is less affected but recent intake can still interfere.', ['Repeat serum iron after stopping iron for 48 hours if needed'], '');
      if (has('biotin') && L.some(l => /^tsh$|free t3|free t4|troponin|^psa|^ferritin|vitamin d|vitamin b12|folate|cortisol|prolactin|beta-hcg|^fsh|^lh$|estradiol|testosterone|insulin|pth/i.test(l.name))) A('warn', 'Patient reports biotin / hair supplements. High-dose biotin interferes with streptavidin-biotin immunoassays (TSH, free T4, troponin, hormones, vitamin D, B12 and others), causing falsely high or low results.', 'Repeat after stopping biotin for 48 to 72 hours if the result does not fit the clinical picture.');
      if (C.fast == 'no' && L.some(l => /glucose fasting|^fbs|triglycerides|^insulin/i.test(l.name))) A('warn', 'Patient is marked NOT fasting but fasting-dependent tests are reported (fasting glucose, triglycerides, insulin).', 'Interpret with caution or repeat after 8 to 12 hours of fasting.');
      if (preg) {
        const tt = tri ? ' (about week ' + wk + ', trimester ' + tri + ')' : '';
        P('preg', 'pregnant' + tt, 'Reference ranges change in pregnancy (hemoglobin and creatinine fall, ALP, WBC, fibrinogen and D-dimer rise, TSH upper limit is lower in the first trimester). Non-pregnant ranges printed on the report may not apply.', [], '');
        if (hbq && ((tri == 2 && hbq.v < 10.5) || (tri != 2 && hbq.v < 11))) P('preg-anemia', 'anemia in pregnancy', 'Hemoglobin below ' + (tri == 2 ? '10.5' : '11') + ' g/dL meets the WHO/CDC definition of anemia in pregnancy.', ['Ferritin and iron studies', 'Vitamin B12 and folate'], '');
        if (tsh && ((tri == 1 && tsh.v > 4) || (tri != 1 && tsh.v > 4))) P('preg-tsh', 'raised TSH in pregnancy', 'Trimester-specific TSH limits apply (ATA suggests about 4.0 mIU/L upper limit when the lab has no local range).', ['Free T4', 'Anti-TPO'], 'Repeat recommended.');
        const fg = g(/^glucose fasting/i, /mg\/dl/i);
        if (fg && fg.v >= 92) P('preg-gdm', 'fasting glucose 92 mg/dL or above in pregnancy', 'Meets the IADPSG threshold for gestational diabetes at fasting.', ['75 g OGTT if not yet done'], 'Confirmation per protocol.');
        if (cr && cr.v >= 0.8) P('preg-cr', 'creatinine 0.8 mg/dL or above in pregnancy', 'Creatinine is normally lower in pregnancy (about 0.4 to 0.8 mg/dL). Values above 0.8 deserve attention.', ['eGFR / urine protein'], '');
      }
    }
    ext();
    clin();
    if (!adult) return out;
    // chemistry and others
    const g = (re, u) => get(re, u);
    const fbs = g(/^glucose fasting/i, /mg\/dl/i), rbs = g(/^glucose random/i, /mg\/dl/i), pp = g(/^glucose 2h/i, /mg\/dl/i), a1c = g(/^hba1c$|^hemoglobin a1c/i, /%/);
    if (fbs && fbs.v >= 126) I('glu-fbs-dm', 'Fasting glucose in the diabetic range', 'Fasting glucose is 126 mg/dL or above (ADA). Diagnosis needs confirmation on a repeat sample or HbA1c.', ['Repeat fasting glucose on another day', 'HbA1c'], 'Repeat recommended to confirm.');
    else if (fbs && fbs.v >= 100) I('glu-fbs-pre', 'Impaired fasting glucose range', 'Fasting glucose is 100 to 125 mg/dL (prediabetes range, ADA).', ['HbA1c', 'Oral glucose tolerance test if indicated'], 'Repeat or HbA1c recommended.');
    if (rbs && rbs.v >= 200) I('glu-rbs', 'Random glucose 200 mg/dL or above', 'In a patient with symptoms this meets the diabetes criterion (ADA). Otherwise it needs confirmation.', ['Fasting glucose or HbA1c'], 'Repeat or confirm.');
    if (pp && pp.v >= 200) I('glu-pp', '2-hour glucose 200 mg/dL or above', 'In the diabetic range if this is a standard OGTT. Confirm on a repeat.', ['HbA1c', 'Fasting glucose'], 'Repeat recommended to confirm.');
    [fbs, rbs].forEach(q => { if (q && q.v < 70 && q.v >= 40) I('glu-low-' + q.l.name, 'Low glucose', 'Below 70 mg/dL (hypoglycemia alert level). Check for delayed separation or glycolysis in the sample (EDTA/clot tube left on cells).', ['Repeat on a fresh fluoride tube sample', 'Clinical correlation'], 'Repeat recommended.'); });
    if (a1c && a1c.v >= 6.5) I('a1c-dm', 'HbA1c in the diabetic range', 'HbA1c 6.5% or above (ADA). Interpret with care with anemia, hemoglobin variants, recent transfusion or hemolysis.', ['Fasting glucose to confirm'], 'Confirmation by repeat testing recommended unless clearly symptomatic.');
    else if (a1c && a1c.v >= 5.7) I('a1c-pre', 'HbA1c in the prediabetes range', 'HbA1c 5.7 to 6.4% (ADA).', ['Fasting glucose', 'Repeat in 6 to 12 months'], 'No immediate repeat needed.');
    const cr = g(/^creatinine$/i, /mg\/dl/i), urea = g(/^urea$/i), bun = g(/^bun$/i), k = g(/^potassium/i), na = g(/^sodium/i);
    if (cr && cr.v > 0 && age != null && age >= 18) {
      const kap = sex == 'F' ? 0.7 : 0.9, al = sex == 'F' ? -0.241 : -0.302, q = cr.v / kap;
      const egfr = 142 * Math.pow(Math.min(q, 1), al) * Math.pow(Math.max(q, 1), -1.2) * Math.pow(0.9938, age) * (sex == 'F' ? 1.012 : 1);
      if (egfr < 60) I('renal-egfr', 'Reduced estimated GFR (' + Math.round(egfr) + ' mL/min/1.73 m2, CKD-EPI 2021)', 'Below 60. CKD requires persistence for 3 months. Acute kidney injury is possible if creatinine is rising. Interpretation is limited by muscle mass, diet and drugs.', ['Repeat creatinine', 'Urine albumin/creatinine ratio and urinalysis', 'Electrolytes', 'Renal ultrasound at the physician\'s discretion'], 'Repeat recommended.');
    }
    if (k && fl(k) == 'H') I('k-high', 'Raised potassium', 'Exclude hemolysis, delayed separation, and EDTA contamination before reporting. True hyperkalemia needs ECG correlation.', ['Check the sample for hemolysis', 'Repeat on a fresh sample', 'Creatinine and eGFR'], 'Repeat recommended.');
    if (k && fl(k) == 'L') I('k-low', 'Low potassium', 'Causes include GI or urinary losses, diuretics, and low intake. Check magnesium.', ['Magnesium', 'Repeat on a fresh sample'], 'Repeat recommended.');
    if (na && fl(na) == 'L') I('na-low', 'Low sodium', 'Check glucose and lipids/protein (pseudohyponatremia) and drug history.', ['Serum osmolality', 'Urine sodium and osmolality', 'Glucose'], 'Repeat recommended.');
    if (na && fl(na) == 'H') I('na-high', 'Raised sodium', 'Usually dehydration or water loss.', ['Repeat', 'Urine osmolality'], 'Repeat recommended.');
    const ca = g(/^calcium total/i, /mg\/dl/i), alb = g(/^albumin$/i, /g\/dl/i);
    if (ca && alb && (fl(ca) == 'L' || fl(ca) == 'H')) { const cc = r1(ca.v + 0.8 * (4 - alb.v)); I('ca-corr', 'Calcium ' + (fl(ca) == 'L' ? 'low' : 'raised') + ' (albumin-corrected ' + cc + ' mg/dL)', 'Corrected calcium = total calcium + 0.8 x (4 - albumin).', fl(ca) == 'L' ? ['Ionized calcium', 'Magnesium, phosphate, PTH and vitamin D'] : ['Ionized calcium', 'PTH and vitamin D'], 'Repeat recommended.'); }
    const alt = g(/^alt/i, /u\/l/i), ast = g(/^ast/i, /u\/l/i), alp = g(/^alp/i, /u\/l/i), ggt = g(/^ggt/i, /u\/l/i), bil = g(/^bilirubin total/i, /mg\/dl/i);
    const uln = x => { const r = x && ctx.range(x.l, p); return r ? r[1] : null; };
    const xa = alt && uln(alt) ? alt.v / uln(alt) : 0, xs = ast && uln(ast) ? ast.v / uln(ast) : 0;
    if (Math.max(xa, xs) >= 3) I('lft-hep', 'Marked transaminase elevation (3x ULN or more)', 'Hepatocellular pattern. Consider viral or drug-induced hepatitis, ischemic or autoimmune liver injury, and alcohol' + (ast && alt && alt.v > 0 && ast.v / alt.v > 2 ? ' (AST/ALT above 2 raises the possibility of alcohol-related injury)' : '') + '.', ['HBsAg and anti-HCV', 'Repeat liver tests in 1 to 2 weeks', 'Abdominal ultrasound', 'Medication and alcohol history'], 'Repeat recommended.');
    else if (Math.max(xa, xs) > 1) I('lft-mild', 'Mild transaminase elevation', 'Common causes are fatty liver, drugs, viral hepatitis, and muscle injury (AST, CK).', ['Repeat in 2 to 4 weeks', 'HBsAg and anti-HCV', 'Lipids and glucose', 'Abdominal ultrasound'], 'Repeat recommended.');
    if (alp && ggt && fl(alp) == 'H' && fl(ggt) == 'H') I('lft-chol', 'Cholestatic pattern (ALP and GGT raised)', 'Suggests biliary obstruction or cholestasis, or infiltrative liver disease.', ['Direct bilirubin', 'Abdominal ultrasound'], 'Repeat recommended.');
    if (bil && fl(bil) == 'H') I('bili', 'Raised total bilirubin', 'Fractionate to separate unconjugated (hemolysis, Gilbert syndrome) from conjugated (hepatocellular or obstructive) causes.', ['Direct and indirect bilirubin', 'Reticulocyte count and smear if unconjugated', 'Liver tests'], 'Repeat recommended.');
    if (alb && fl(alb) == 'L') I('alb-low', 'Low albumin', 'Seen in chronic liver disease, nephrotic syndrome, protein-losing states, malnutrition, and acute inflammation.', ['PT/INR', 'Urine protein or albumin/creatinine ratio', 'CRP'], 'No repeat needed.');
    const tg = g(/^triglycerides/i, /mg\/dl/i), ldl = g(/^ldl/i, /mg\/dl/i), chol = g(/^cholesterol total/i, /mg\/dl/i);
    if (tg && tg.v >= 500) I('lip-tg', 'Very high triglycerides', 'At 500 mg/dL or above there is a risk of pancreatitis, and LDL calculation is invalid.', ['Repeat in the fasting state', 'Direct LDL', 'Glucose/HbA1c, TSH, liver tests', 'Lipase if abdominal pain'], 'Repeat recommended' + (tg.v >= 1000 ? ' and notify the physician' : '') + '.');
    if ((ldl && fl(ldl) == 'H') || (chol && fl(chol) == 'H')) I('lip-high', 'Raised cholesterol / LDL', 'Look for secondary causes before treatment decisions.', ['TSH', 'Glucose/HbA1c', 'Liver and kidney tests', 'Repeat fasting lipid profile if the first was non-fasting'], 'Repeat recommended if non-fasting.');
    const tsh = g(/^tsh$/i), ft4 = g(/^free t4/i), ft3 = g(/^free t3/i);
    if (tsh && fl(tsh) == 'H') { if (ft4 && fl(ft4) == 'L') I('thy-hypo', 'Primary hypothyroidism pattern', 'High TSH with low free T4.', ['Anti-TPO antibodies'], 'Repeat after treatment starts; no repeat needed to confirm.'); else if (ft4) I('thy-subhypo', 'Subclinical hypothyroidism pattern', 'High TSH with normal free T4. A single TSH can be transiently raised.', ['Repeat TSH and free T4 in 6 to 8 weeks', 'Anti-TPO antibodies'], 'Repeat recommended.'); else I('thy-tsh-h', 'Raised TSH', 'Free T4 was not measured in this visit.', ['Free T4', 'Anti-TPO antibodies'], 'Add free T4.'); }
    if (tsh && fl(tsh) == 'L') { if ((ft4 && fl(ft4) == 'H') || (ft3 && fl(ft3) == 'H')) I('thy-hyper', 'Hyperthyroidism pattern', 'Low TSH with high free T4 or free T3.', ['TSH receptor antibodies (TRAb)', 'Thyroid scan/ultrasound at the physician\'s discretion'], 'No repeat needed.'); else I('thy-tsh-l', 'Low TSH', 'Subclinical hyperthyroidism, non-thyroidal illness, or drugs. Needs free T4/T3.', ['Free T4 and free T3', 'Repeat in 6 to 8 weeks'], 'Repeat recommended.'); }
    const vd = g(/^vitamin d 25/i);
    if (vd && vd.v < 20) I('vitd', 'Vitamin D deficiency range', 'Below 20 ng/mL (Endocrine Society and IOM cut-offs differ slightly).', ['Calcium, phosphate, ALP', 'PTH if indicated'], 'No repeat needed.');
    const fer = g(/^ferritin/i), tsat = g(/^transferrin saturation/i), crp = g(/^crp quantitative/i), esr = g(/^esr/i);
    if (fer && fl(fer) == 'L') I('ferr-low', 'Low ferritin', 'Consistent with depleted iron stores. Ferritin is the most specific single test for iron deficiency.', ['CBC and iron studies', 'Look for the source of iron loss or poor absorption'], 'No repeat needed.');
    if (fer && fl(fer) == 'H' && (crp && fl(crp) == 'H')) I('ferr-high', 'Raised ferritin with raised CRP', 'May reflect inflammation rather than iron overload.', ['Transferrin saturation'], 'No repeat needed.');
    if (crp && crp.v > 10) I('crp', 'CRP above 10 mg/L', 'Suggests significant inflammation or bacterial infection. Not specific.', ['Correlate with WBC and clinical findings', 'Repeat CRP in 24 to 48 hours to follow the trend'], 'Repeat only to monitor.');
    const inr = g(/^inr$/i), aptt = g(/^aptt$/i), dd = g(/^d-dimer/i);
    if ((inr && fl(inr) == 'H') || (aptt && fl(aptt) == 'H')) I('coag', 'Prolonged clotting time', 'Check anticoagulant therapy, sample fill volume and tube, liver disease, vitamin K deficiency, and factor deficiency or inhibitor.', ['Repeat on a properly filled citrate tube', aptt && fl(aptt) == 'H' ? 'Mixing study for a prolonged aPTT' : 'Liver function tests', 'Fibrinogen'], 'Repeat recommended.');
    if (dd && fl(dd) == 'H') I('ddimer', 'Raised D-dimer', 'Non-specific (infection, pregnancy, surgery, malignancy, age). A normal value helps to exclude VTE in low-risk patients.', ['Clinical probability assessment', 'Imaging at the physician\'s discretion'], 'No repeat needed.');
    const trop = g(/^troponin/i, /ng\/l/i);
    if (trop && fl(trop) == 'H') I('trop', 'Raised cardiac troponin', 'Indicates myocardial injury. Clinical and ECG correlation and serial sampling are needed.', ['Repeat troponin at 1 to 3 hours', 'ECG', 'CK-MB if per local protocol'], 'Serial repeat recommended; notify the physician.');
    const amy = g(/^lipase/i), lipULN = amy && uln(amy);
    if (amy && lipULN && amy.v >= 3 * lipULN) I('lipase', 'Lipase 3x ULN or more', 'Supports acute pancreatitis in the right clinical setting.', ['Imaging at the physician\'s discretion', 'Calcium, triglycerides'], 'No repeat needed.');

    // urine microscopy / dipstick (categorical)
    const T = re => L.find(l => re.test(l.name));
    const has = (l, re) => l && re.test(String(l.res || ''));
    const nit = T(/^nitrite$/i), le = T(/^leukocyte esterase/i), pus = T(/^pus cells/i), bac = T(/^bacteria/i), prot = T(/^protein$/i), glu = T(/^glucose$/i), ket = T(/^ketones/i), rbcm = T(/^rbc morphology/i), blood = T(/^blood$/i), rbcu = T(/^rbcs$/i);
    const pusN = pus ? (String(pus.res).match(/\d+/g) || []).map(Number).pop() : null;
    const uti = (has(nit, /pos/i) ? 1 : 0) + (has(le, /\+/) ? 1 : 0) + (pusN != null && pusN > 5 ? 1 : 0) + (bac && flag(bac, p) == 'A' ? 1 : 0);
    if (uti >= 2) I('urine-uti', 'Urinary tract infection pattern', 'Pyuria, nitrite, leukocyte esterase and/or bacteria together. A contaminated sample (squamous epithelial cells) can mimic this.', ['Urine culture and sensitivity', 'Repeat on a clean-catch midstream sample if contaminated'], 'Culture recommended before treatment.');
    if (has(rbcm, /dysmorphic|acanthocyt/i) && prot && flag(prot, p) == 'A') I('urine-glom', 'Glomerular hematuria pattern', 'Dysmorphic RBCs or acanthocytes with proteinuria point toward a glomerular source.', ['Urine albumin/creatinine ratio', 'Creatinine and eGFR', 'Look for RBC casts', 'Nephrology review at the physician\'s discretion'], 'Repeat urinalysis recommended.');
    else if ((has(blood, /\+|pos|trace/i) || (rbcu && flag(rbcu, p) == 'A')) && !has(rbcm, /dysmorphic|acanthocyt/i)) I('urine-hematuria', 'Hematuria', 'Check for menstrual contamination. Non-glomerular causes include stones, infection and urologic lesions.', ['Repeat urinalysis on a clean sample', 'Urine culture if pyuria', 'Imaging at the physician\'s discretion'], 'Repeat recommended.');
    if (glu && flag(glu, p) == 'A') I('urine-glu', 'Glucose in urine', 'Glycosuria suggests hyperglycemia or a lowered renal threshold.', ['Blood glucose and HbA1c'], 'No repeat needed.');
    if (ket && flag(ket, p) == 'A') I('urine-ket', 'Ketones in urine', 'Seen in fasting, vomiting, ketogenic diet and diabetic ketoacidosis.', ['Blood glucose', 'Clinical correlation'], 'No repeat needed.');

    // stool examination (macroscopic, microscopy, parasitology)
    {const st = n => T(new RegExp('^' + n + '$', 'i'));
     const sCon = st('consistency'), sBlood = st('blood \\(macroscopic\\)'), sPus = st('pus cells'),
      sFat = st('fat globules'), sStarch = st('starch granules');
     const present = l => l && String(l.res == null ? '' : l.res).trim() !== '' &&
      !/^(nil|not seen|absent|normal|negative|none)$/i.test(String(l.res).trim());
     const para = ['ova', 'cysts', 'trophozoites', 'oocysts', 'larvae', 'other parasites'].map(n => st(n)).filter(present);
     if (para.length) I('stool-parasite', 'Parasite seen in the stool sample',
      'Identified: ' + para.map(l => l.name + ' ' + String(l.res).trim()).join('; ') + '. One sample can miss an infection.',
      ['Stool concentration', 'Trichrome stained smear', 'Repeat on two more samples'],
      'Repeat recommended.', 'd');
     if (sBlood && /present|pos|streak|mix|frank|\+/i.test(String(sBlood.res || ''))) I('stool-blood', 'Macroscopic blood in the stool',
      'Visible blood points to an inflammatory, infective or structural cause in the lower bowel.',
      ['Stool culture', 'Faecal calprotectin', 'Clinical assessment'],
      'Repeat if contamination is suspected.', 'r');
     const pusN = sPus ? (String(sPus.res).match(/\d+/g) || []).map(Number)[0] : null;
     if (pusN != null && pusN > 5) I('stool-pus', 'Pus cells above the reference range',
      'Pus cells ' + pusN + '/HPF is above the 0-5 range and suggests inflammation or infection.',
      ['Stool culture and sensitivity', 'Faecal calprotectin'],
      'Culture recommended before treatment.', 'd');
     const fatP = present(sFat), starchP = present(sStarch);
     if (fatP || starchP) I('stool-maldigestion', 'Undigested fat or starch in the stool',
      (fatP ? 'Fat globules ' + String(sFat.res).trim() + '. ' : '') + (starchP ? 'Starch granules ' + String(sStarch.res).trim() + '. ' : '') +
      'Undigested fat or starch points to maldigestion or malabsorption.',
      ['Faecal fat or elastase', 'Celiac serology', 'Hb, ferritin, B12'],
      'Repeat on a 3-day collection if it persists.', 'r');
     if (sCon && /^watery$/i.test(String(sCon.res || '').trim())) I('stool-watery', 'Watery stool',
      'Watery stool means acute diarrhoea; the microscopy and the clinical picture decide on a culture.',
      ['Stool culture and sensitivity', 'C. difficile toxin if on antibiotics'],
      'Repeat only if it does not settle.', 'r');}

    // order: more important first (critical already separate)
    return out;
  }
  // approximate age-banded CBC reference ranges (general references, must be verified by the lab)
  const PB = [ // maxAgeYears, Hb, HCT, MCV, WBC
    [28 / 365, [13.5, 21], [42, 65], [98, 118], [9, 30]], [0.5, [9.5, 13.5], [29, 41], [74, 108], [6, 17.5]], [2, [10.5, 13.5], [33, 39], [70, 86], [6, 17]],
    [6, [11.5, 13.5], [34, 40], [75, 87], [5, 15.5]], [12, [11.5, 15.5], [35, 45], [77, 95], [4.5, 13.5]], [18, null, null, [78, 98], [4.5, 13]]];
  function pedRange(l, p) {
    const a = ageY(p); if (a == null || a >= 18 || a < 0) return null;
    const b = PB.find(x => a < x[0]); if (!b) return null; const n = String(l.name || ''), u = String(l.unit || '');
    if (/^hemoglobin$/i.test(n) && /g\/dl/i.test(u)) return b[1] || (p.sex == 'F' ? [12, 16] : [13, 16]);
    if (/^hct$|^hematocrit$/i.test(n) && /%/.test(u)) return b[2] || (p.sex == 'F' ? [36, 46] : [37, 49]);
    if (/^mcv$/i.test(n)) return b[3];
    if (/^wbc( count)?$/i.test(n) && /10\^3|10\^9/i.test(u)) return b[4];
    return null;
  }

  // Rule-based suggested actions for a critical result (technician-facing, bilingual). Not AI, not a diagnosis.
  // t: repeat | verify | add | recall | notify. Rules are general practice and must be checked against the lab's own SOP.
  const A_ = (t, ar, en) => ({ t, ar, en });
  const CRA = [
    [/^potassium/i, 'H', [A_('verify','افحص تحلل العينة (hemolysis) والتأخير في الفصل','Check for hemolysis and delayed separation'), A_('repeat','أعد القياس على عينة جديدة','Re-run on a fresh sample'), A_('recall','اطلب سحب عينة جديدة لو العينة متحللة','Recall the patient for a new sample if hemolyzed')]],
    [/^potassium/i, 'L', [A_('repeat','أعد القياس للتأكد','Re-run to confirm'), A_('add','اقترح قياس Magnesium','Consider adding Magnesium')]],
    [/^sodium/i, '*', [A_('verify','راجع الجلوكوز والدهون في العينة (lipemia) وطريقة القياس','Check glucose and lipemia (method interference)'), A_('repeat','أعد القياس','Re-run')]],
    [/^glucose/i, 'L', [A_('verify','راجع زمن فصل العينة وأنبوب الفلوريد (القيمة الكاذبة المنخفضة)','Check separation delay and fluoride tube (false low)'), A_('repeat','أعد القياس على عينة جديدة','Re-run on a fresh sample')]],
    [/^glucose/i, 'H', [A_('repeat','أعد القياس','Re-run'), A_('add','اقترح Urine ketones و HbA1c','Consider urine ketones and HbA1c')]],
    [/^hemoglobin$|^hct$|^hematocrit$/i, '*', [A_('verify','قارن Hb مع HCT وMCV وراجع الفرق عن النتيجة السابقة','Compare Hb with HCT and MCV, and check the delta vs the previous result'), A_('repeat','أعد CBC على عينة جديدة (تأكد من عدم وجود جلطات)','Repeat CBC on a fresh sample (check for clots)'), A_('add','اقترح Blood film','Consider a peripheral blood film')]],
    [/^wbc/i, '*', [A_('verify','راجع الـ blood film والـ flags في الجهاز','Review the blood film and analyzer flags'), A_('repeat','أعد العد','Repeat the count'), A_('add','اقترح Manual differential','Consider a manual differential')]],
    [/^platelet/i, 'L', [A_('verify','افحص التجمع (clumping) على الـ film','Check for platelet clumping on the film'), A_('repeat','أعد العد، ولو فيه تجمع استخدم أنبوب Citrate','Repeat; use a citrate tube if clumping is seen'), A_('recall','اطلب عينة جديدة لو لزم','Recall for a new sample if needed')]],
    [/^platelet/i, 'H', [A_('verify','راجع الـ film','Review the film'), A_('repeat','أعد العد','Repeat the count')]],
    [/^calcium|^magnesium|^phosph/i, '*', [A_('verify','راجع Albumin ونوع الأنبوب (EDTA يعطي قيمة منخفضة كاذبة)','Check albumin and tube type (EDTA gives a false low)'), A_('repeat','أعد القياس','Re-run')]],
    [/^creatinine$|^bun$/i, '*', [A_('verify','قارن مع النتيجة السابقة (Delta check)','Compare with the previous result (delta check)'), A_('repeat','أعد القياس','Re-run'), A_('add','اقترح Urea/BUN وeGFR وتحليل بول','Consider urea/BUN, eGFR and urinalysis')]],
    [/^bicarbonate|^lactate/i, '*', [A_('verify','راجع طريقة سحب ونقل العينة (التأخير يغيّر القيمة)','Check collection and transport (delay changes the value)'), A_('repeat','أعد على عينة جديدة','Repeat on a fresh sample')]],
    [/^inr$|^aptt$|^fibrinogen$/i, '*', [A_('verify','راجع تعبئة أنبوب Citrate وتلوث العينة بالهيبارين','Check citrate tube fill volume and heparin contamination'), A_('repeat','أعد القياس','Re-run'), A_('recall','اطلب عينة جديدة لو الأنبوب غير مناسب','Recall for a new sample if the tube is unsuitable')]],
    [/^troponin|ammonia/i, '*', [A_('verify','راجع طريقة نقل العينة والتوقيت','Check sample handling and timing'), A_('repeat','أعد القياس','Re-run')]],
    [/^blasts$|^anc$/i, '*', [A_('verify','مراجعة الـ blood film بواسطة الأخصائي المسؤول','Film review by the senior specialist'), A_('repeat','أعد CBC','Repeat CBC')]],
    [/malaria|culture|troponin i rapid/i, '*', [A_('verify','تأكيد بقارئ آخر أو بطريقة أخرى','Confirm with a second reader or method'), A_('repeat','أعد الفحص','Repeat the test')]]
  ];
  function critActions(c) {
    const nm = String(c.id || ''), d = c.dir || '*';
    const hit = CRA.find(r => r[0].test(nm) && (r[1] == '*' || r[1] == d));
    const acts = hit ? hit[2].slice() : [A_('verify','راجع تعريف العينة وحالتها','Check sample identity and condition'), A_('repeat','أعد القياس للتأكد','Re-run to confirm')];
    acts.push(A_('notify','أبلغ الطبيب/الجهة وسجّل الوقت','Notify the physician/unit and record the time'));
    return acts;
  }

  window.CDS = { critActions, analyze, ageY, N, pedRange, clinAlerts };
})();
