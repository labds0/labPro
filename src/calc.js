// QLS calculated parameters. Standard published formulas. A value is calculated only when every input exists.
// Calculated values are marked, can be overwritten by typing, and are never a replacement for a measured result when the lab prefers measuring.
(function () {
  const U = {
    cr: [/^(serum )?creatinine( \(for clearance\))?$/i, /mg\/dl/i], na: [/^sodium( \(na\))?$/i, /mmol|meq/i], cl: [/^chloride/i], hco3: [/^bicarbonate/i], urea: [/^urea$/i, /mg\/dl/i], bun: [/^bun$/i, /mg\/dl/i],
    glu: [/^glucose (fasting|random)/i, /mg\/dl/i], gluF: [/^glucose fasting/i, /mg\/dl/i], ins: [/^insulin fasting/i], a1c: [/^hba1c$/i, /%/],
    tc: [/^cholesterol total$/i, /mg\/dl/i], hdl: [/^hdl/i, /mg\/dl/i], tg: [/^triglycerides$/i, /mg\/dl/i], ldl: [/^ldl( \(calculated\)| cholesterol \((direct|calculated)\))$/i, /mg\/dl/i],
    alb: [/^albumin$/i, /g\/dl/i], tp: [/^total protein$/i, /g\/dl/i], ca: [/^calcium total$/i, /mg\/dl/i], bt: [/^bilirubin total$/i], bd: [/^bilirubin direct$/i],
    ast: [/^ast(?!\/)/i, /u\/l/i], alt: [/^alt(?!\/)/i, /u\/l/i], plt: [/^platelets?( count)?$/i, /10\^3|10\^9/i], fe: [/^serum iron$/i], tibc: [/^tibc$/i], uibc: [/^uibc$/i],
    tt: [/^testosterone total/i, /ng\/dl/i], shbg: [/^shbg$/i], osm: [/^serum osmolality$/i],
    ucr: [/^urine creatinine \((spot|conc\.)\)$/i, /mg\/dl/i], ualb: [/^urine albumin \(spot\)$|^microalbumin \(urine\)$/i], uprot: [/^urine protein \((spot|conc\.)\)$/i, /mg\/dl/i], uca: [/^urine calcium \((spot|conc\.)\)$/i, /mg\/dl/i],
    una: [/^urine sodium \((spot|conc\.)\)$/i], uk: [/^urine potassium \((spot|conc\.)\)$/i], uurea: [/^urine urea \((spot|conc\.)\)$/i, /mg\/dl/i], uua: [/^urine uric acid \(conc\.\)$/i], uph: [/^urine phosphorus \(conc\.\)$/i], vol: [/^urine volume 24h$/i]
  };
  U.psaf=[/^psa free$/i];U.psat=[/^psa total$/i];U.cd4=[/^cd4 count$/i];U.cd8=[/^cd8 count$/i];U.ret=[/^reticulocyte count$/i];U.hct=[/^hct$|^hematocrit/i];U.hb=[/^(hemoglobin|hb)$/i,/g\/dl/i];U.seg=[/^segmented$/i];U.t4t=[/^total t4$/i,/ug\/dl/i];U.t3u=[/^t3 uptake$/i,/%/];U.ua=[/^uric acid$/i,/mg\/dl/i];U.klk=[/^free light chains kappa$/i];U.kll=[/^free light chains lambda$/i];U.rbc=[/^(rbc|rbc count|red blood cells?( count)?)$/i,/10\^/i];
  U.wbc=[/^wbc( count)?$/i];U.neu=[/^neutrophils$/i];U.lym=[/^lymphocytes$/i];U.mon=[/^monocytes$/i];U.eos=[/^eosinophils$/i];U.bas=[/^basophils$/i];U.band=[/^bands$/i];U.seg=[/^neutrophils \(segmented\)$/i];
  U.sconc=[/^sperm concentration$/i];U.svol=[/^semen volume$/i,/ml/i];U.spr=[/^progressive motility \(pr\)$/i];U.snp=[/^non-progressive motility \(np\)$/i];
  // PT concentration: uses the lab's own calibration curve when entered (log-log interpolation between points), otherwise the approximate control/patient x 100.
  const ptConc = g => {
    let cv = '';
    try { cv = ((typeof S !== 'undefined' && S && S.settings && S.settings.coag) || {}).curve || ''; } catch (e) {}
    const pts = String(cv).split(/\n|;/).map(x => x.trim().split(/[:=,\s]+/).map(Number)).filter(a => a.length >= 2 && a[0] > 0 && a[1] > 0).sort((a, b) => a[0] - b[0]);
    if (pts.length >= 2) {
      const t = g.ptp;
      if (t < pts[0][0] || t > pts[pts.length - 1][0]) return null;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        if (t >= a[0] && t <= b[0]) { const f = (Math.log(t) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0])); return Math.exp(Math.log(a[1]) + f * (Math.log(b[1]) - Math.log(a[1]))); }
      }
    }
    return g.ptc / g.ptp * 100;
  };
  const bunOf = g => g.bun != null ? g.bun : g.urea != null ? g.urea * 0.467 : null;
  U.ptp=[/^pt \(patient\)$/i];U.ptc=[/^pt control/i];U.isi=[/^isi$/i];U.ap=[/^aptt \(patient\)$/i];U.apc=[/^aptt control/i];U.ttp=[/^tt \(patient\)$/i];U.ttc=[/^tt control/i];
  const R = (re, inp, dp, f, note) => ({ re, inp, dp, f, note });
  const FORMS = [
    R(/^pt ratio$/i, ['ptp', 'ptc'], 2, g => g.ptp / g.ptc, 'PT ratio = patient PT / control PT'),
    R(/^inr$/i, ['ptp', 'ptc', 'isi'], 2, g => Math.pow(g.ptp / g.ptc, g.isi), 'INR = (patient PT / control PT) ^ ISI. ISI belongs to the thromboplastin lot'),
    R(/^pt concentration$/i, ['ptp', 'ptc'], 0, g => ptConc(g), 'PT concentration % (approximate) = control PT / patient PT x 100. Use the reagent calibration curve if the lab prefers it'),
    R(/^aptt ratio$/i, ['ap', 'apc'], 2, g => g.ap / g.apc, 'aPTT ratio = patient aPTT / control aPTT'),
    R(/^tt ratio$/i, ['ttp', 'ttc'], 2, g => g.ttp / g.ttc, 'TT ratio = patient TT / control TT'),
    R(/^egfr/i, ['cr'], 0, (g, c) => { if (c.age == null || c.age < 18 || (c.sex != 'F' && c.sex != 'M')) return null; const k = c.sex == 'F' ? 0.7 : 0.9, a = c.sex == 'F' ? -0.241 : -0.302, q = g.cr / k; return 142 * Math.pow(Math.min(q, 1), a) * Math.pow(Math.max(q, 1), -1.2) * Math.pow(0.9938, c.age) * (c.sex == 'F' ? 1.012 : 1); }, 'eGFR CKD-EPI 2021 (creatinine, race-free): 142 x min(Scr/k,1)^a x max(Scr/k,1)^-1.200 x 0.9938^age x 1.012 if female. Adults only. mL/min/1.73 m2'),
    R(/^ldl( \(calculated\)| cholesterol \(calculated\))$/i, ['tc', 'hdl', 'tg'], 0, (g, c) => { if (g.tg < 400) return g.tc - g.hdl - g.tg / 5; if (g.tg <= 800) { const nh = g.tc - g.hdl; return g.tc / 0.948 - g.hdl / 0.971 - (g.tg / 8.56 + g.tg * nh / 2140 - g.tg * g.tg / 16100) - 9.44; } return null; }, 'LDL = TC - HDL - TG/5 (Friedewald, valid only when TG < 400 mg/dL). For TG 400 to 800 the Sampson (NIH) equation is used instead. Above 800: not calculated, use direct LDL. mg/dL'),
    R(/^vldl/i, ['tg'], 0, g => g.tg < 400 ? g.tg / 5 : null, 'VLDL = TG / 5 (valid only when TG < 400 mg/dL). mg/dL'),
    R(/^non-hdl/i, ['tc', 'hdl'], 0, g => g.tc - g.hdl, 'Non-HDL = Total cholesterol - HDL. mg/dL'),
    R(/^cholesterol\/hdl ratio$/i, ['tc', 'hdl'], 2, g => g.tc / g.hdl, 'Total cholesterol / HDL'),
    R(/^ldl\/hdl ratio$/i, ['ldl', 'hdl'], 2, g => g.ldl / g.hdl, 'LDL / HDL'),
    R(/^tg\/hdl ratio$/i, ['tg', 'hdl'], 2, g => g.tg / g.hdl, 'TG / HDL (mg/dL)'),
    R(/^transferrin saturation$/i, ['fe', 'tibc'], 1, g => g.fe / g.tibc * 100, 'TSAT % = serum iron / TIBC x 100'),
    R(/^tibc$/i, ['fe', 'uibc'], 0, g => g.fe + g.uibc, 'TIBC = serum iron + UIBC. ug/dL'),
    R(/^uibc$/i, ['fe', 'tibc'], 0, g => g.tibc - g.fe, 'UIBC = TIBC - serum iron. ug/dL'),
    R(/^homa-ir$/i, ['gluF', 'ins'], 2, g => g.gluF * g.ins / 405, 'HOMA-IR = fasting glucose (mg/dL) x fasting insulin (uIU/mL) / 405'),
    R(/^neutrophils absolute$/i, ['wbc', 'neu'], 2, g => g.wbc * g.neu / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^lymphocytes absolute$/i, ['wbc', 'lym'], 2, g => g.wbc * g.lym / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^monocytes absolute$/i, ['wbc', 'mon'], 2, g => g.wbc * g.mon / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^eosinophils absolute$/i, ['wbc', 'eos'], 2, g => g.wbc * g.eos / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^basophils absolute$/i, ['wbc', 'bas'], 2, g => g.wbc * g.bas / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^neutrophils \(segmented\) absolute$/i, ['wbc', 'seg'], 2, g => g.wbc * g.seg / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^bands absolute$/i, ['wbc', 'band'], 2, g => g.wbc * g.band / 100, 'Absolute count = WBC x percentage / 100. 10^3/uL'),
    R(/^homa2-ir$/i, ['gluF', 'ins'], 2, g => 0.5 * g.gluF * g.ins / 405, 'HOMA2-IR (APPROXIMATE) = 0.5 x classic HOMA-IR. Not the Oxford HOMA2 computer model. Use the Oxford HOMA2 calculator for exact values'),
    R(/^homa2-%s$/i, ['gluF', 'ins'], 0, g => g.gluF * g.ins > 0 ? 100 / (0.5 * g.gluF * g.ins / 405) : null, 'HOMA2-%S (APPROXIMATE) = 100 / HOMA2-IR (approximate). Not the Oxford HOMA2 computer model'),
    R(/^homa2-%b$/i, ['gluF', 'ins'], 0, g => g.gluF > 63 ? 360 * g.ins / (g.gluF - 63) : null, 'HOMA2-%B (APPROXIMATE) = classic HOMA-B formula 360 x insulin / (glucose - 63). Not the Oxford HOMA2 computer model. Invalid if glucose <= 63'),
    R(/^homa-b$/i, ['gluF', 'ins'], 0, g => g.gluF > 63 ? 360 * g.ins / (g.gluF - 63) : null, 'HOMA-B % = 360 x fasting insulin (uIU/mL) / (fasting glucose mg/dL - 63). Invalid if glucose <= 63'),
    R(/^quicki$/i, ['gluF', 'ins'], 3, g => 1 / (Math.log10(g.ins) + Math.log10(g.gluF)), 'QUICKI = 1 / (log10 insulin uIU/mL + log10 glucose mg/dL)'),
    R(/^estimated average glucose/i, ['a1c'], 0, g => 28.7 * g.a1c - 46.7, 'eAG (mg/dL) = 28.7 x HbA1c% - 46.7 (ADAG)'),
    R(/^anion gap$/i, ['na', 'cl', 'hco3'], 0, g => g.na - (g.cl + g.hco3), 'Anion gap = Na - (Cl + HCO3), potassium not included. mmol/L'),
    R(/^osmolality \(calculated\)$/i, ['na', 'glu', 'urea'], 0, g => 2 * g.na + g.glu / 18 + bunOf(g) / 2.8, 'Calculated osmolality = 2 x Na + glucose/18 + BUN/2.8. mOsm/kg'),
    R(/^osmolal gap$/i, ['osm', 'na', 'glu', 'urea'], 0, g => g.osm - (2 * g.na + g.glu / 18 + bunOf(g) / 2.8), 'Osmolal gap = measured osmolality - calculated osmolality (2Na + glucose/18 + BUN/2.8)'),
    R(/^bun$/i, ['urea'], 1, g => g.urea * 0.467, 'BUN = urea x 0.467 (urea mg/dL). mg/dL'),
    R(/^bun\/creatinine ratio$/i, ['cr', 'urea'], 1, g => bunOf(g) / g.cr, 'BUN / creatinine (BUN from urea x 0.467 if BUN not entered)'),
    R(/^calcium corrected/i, ['ca', 'alb'], 1, g => g.ca + 0.8 * (4 - g.alb), 'Corrected Ca = total Ca + 0.8 x (4.0 - albumin g/dL). mg/dL. Unreliable in severe illness or abnormal albumin'),
    R(/^globulin$/i, ['tp', 'alb'], 1, g => g.tp - g.alb, 'Globulin = total protein - albumin. g/dL'),
    R(/^a\/g ratio$/i, ['tp', 'alb'], 2, g => g.tp - g.alb > 0 ? g.alb / (g.tp - g.alb) : null, 'A/G ratio = albumin / (total protein - albumin)'),
    R(/^bilirubin indirect$/i, ['bt', 'bd'], 2, g => g.bt - g.bd, 'Indirect bilirubin = total - direct. mg/dL'),
    R(/^fib-4/i, ['ast', 'alt', 'plt'], 2, (g, c) => c.age >= 18 && g.alt > 0 ? c.age * g.ast / (g.plt * Math.sqrt(g.alt)) : null, 'FIB-4 = age x AST / (platelets 10^9/L x sqrt(ALT)). Adults. Below 1.3 low risk, above 2.67 high risk of advanced fibrosis (ages 35-65)'),
    R(/^apri$/i, ['ast', 'plt'], 2, (g, c) => c.astUln ? (g.ast / c.astUln) / g.plt * 100 : null, 'APRI = (AST / AST upper limit of normal) / platelets (10^9/L) x 100'),
    R(/^free androgen index/i, ['tt', 'shbg'], 1, g => (g.tt * 0.0347) / g.shbg * 100, 'FAI = total testosterone (nmol/L, = ng/dL x 0.0347) / SHBG (nmol/L) x 100'),
    R(/^albumin\/creatinine ratio \(urine\)$/i, ['ualb', 'ucr'], 1, g => g.ualb * 100 / g.ucr, 'ACR (mg/g) = urine albumin (mg/L) x 100 / urine creatinine (mg/dL)'),
    R(/^urine protein\/creatinine ratio$/i, ['uprot', 'ucr'], 0, g => g.uprot / g.ucr * 1000, 'PCR (mg/g) = urine protein (mg/dL) / urine creatinine (mg/dL) x 1000'),
    R(/^urine calcium\/creatinine ratio$/i, ['uca', 'ucr'], 2, g => g.uca / g.ucr, 'Ca/Cr (mg/mg) = urine calcium (mg/dL) / urine creatinine (mg/dL)'),
    R(/^fena$/i, ['una', 'cr', 'na', 'ucr'], 2, g => g.una * g.cr / (g.na * g.ucr) * 100, 'FeNa % = (urine Na x serum Cr) / (serum Na x urine Cr) x 100. Unreliable on diuretics'),
    R(/^feurea$/i, ['uurea', 'cr', 'urea', 'ucr'], 1, g => g.uurea * g.cr / (g.urea * g.ucr) * 100, 'FeUrea % = (urine urea x serum Cr) / (serum urea x urine Cr) x 100'),
    R(/^ast\/alt ratio$/i, ['ast', 'alt'], 2, g => g.ast / g.alt, 'AST / ALT (De Ritis ratio)'),
    R(/^free\/total psa ratio$|^psa ratio$/i, ['psaf', 'psat'], 1, g => g.psaf / g.psat * 100, 'Free PSA / total PSA x 100'),
    R(/^cd4\/cd8 ratio$/i, ['cd4', 'cd8'], 2, g => g.cd4 / g.cd8, 'CD4 count / CD8 count'),
    R(/^segmented absolute$/i, ['wbc', 'seg'], 2, g => g.wbc * g.seg / 100, 'Absolute count = WBC x segmented % / 100. 10^3/uL'),
    R(/^absolute neutrophil count \(anc\)$/i, ['wbc', 'neu'], 0, g => g.wbc * g.neu / 100 * 1000, 'ANC (/uL) = WBC (10^3/uL) x neutrophils % / 100 x 1000'),
    R(/^reticulocyte absolute$/i, ['ret', 'rbc'], 0, g => g.ret / 100 * g.rbc * 1000, 'Reticulocyte absolute (10^9/L) = retic % / 100 x RBC (10^6/uL) x 1000'),
    R(/^kappa\/lambda ratio$/i, ['klk', 'kll'], 2, g => g.kll > 0 ? g.klk / g.kll : null, 'Kappa/Lambda = free light chains kappa / lambda (mg/L)'),
    R(/^uric acid\s*\/\s*creatinine ratio$/i, ['ua', 'cr'], 2, g => g.cr > 0 ? g.ua / g.cr : null, 'Uric acid / creatinine ratio (both mg/dL)'),
    R(/^urea clearance$/i, ['uurea', 'urea', 'vol'], 0, g => g.urea > 0 ? (g.uurea / g.urea) * (g.vol / 1440) : null, 'Urea clearance (mL/min) = (urine urea / serum urea) x (24h volume mL / 1440). Not normalized to body surface area'),
    R(/^free thyroxine index$/i, ['t4t','t3u'], 2, g => g.t4t * g.t3u / 100, 'Free thyroxine index (T7) = total T4 (ug/dL) x T3 uptake (%) / 100'),
    R(/^mchc$/i, ['hb', 'hct'], 1, g => g.hct > 0 ? g.hb / g.hct * 100 : null, 'MCHC = hemoglobin (g/dL) / hematocrit (%) x 100'),
    R(/^mcv$/i, ['hct', 'rbc'], 0, g => g.rbc > 0 ? g.hct / g.rbc * 10 : null, 'MCV = hematocrit (%) / RBC (10^6/uL) x 10. fL'),
    R(/^mch$/i, ['hb', 'rbc'], 1, g => g.rbc > 0 ? g.hb / g.rbc * 10 : null, 'MCH = hemoglobin (g/dL) / RBC (10^6/uL) x 10. pg'),
    R(/^corrected reticulocyte count$/i, ['ret', 'hct'], 2, g => g.ret * g.hct / 45, 'Corrected retic % = retic % x HCT / 45'),
    R(/^total sperm count$/i, ['sconc', 'svol'], 1, g => g.sconc * g.svol, 'Total sperm count (million) = concentration (million/mL) x semen volume (mL)'),
    R(/^total motility \(pr\+np\)$/i, ['spr', 'snp'], 0, g => g.spr + g.snp, 'Total motility = progressive (PR) + non-progressive (NP)'),
    R(/^total motile sperm count/i, ['svol', 'sconc', 'spr', 'snp'], 1, g => g.svol * g.sconc * (g.spr + g.snp) / 100, 'TMSC (million) = volume (mL) x concentration (million/mL) x (PR + NP) / 100'),
    R(/^total progressive motile count/i, ['svol', 'sconc', 'spr'], 1, g => g.svol * g.sconc * g.spr / 100, 'TPMC (million) = volume (mL) x concentration (million/mL) x PR / 100'),
    R(/^immotile \(im\)$/i, ['spr', 'snp'], 0, g => g.spr + g.snp <= 100 ? 100 - g.spr - g.snp : null, 'Immotile = 100 - PR - NP'),
    R(/^urine protein 24h$/i, ['uprot', 'vol'], 0, g => g.uprot * g.vol / 100, 'Protein/24h (mg) = urine protein (mg/dL) x volume (mL) / 100'),
    R(/^urine creatinine 24h$/i, ['ucr', 'vol'], 2, g => g.ucr * g.vol / 100 / 1000, 'Creatinine/24h (g) = urine creatinine (mg/dL) x volume (mL) / 100 / 1000'),
    R(/^creatinine clearance$/i, ['ucr', 'vol', 'cr'], 0, g => (g.ucr / g.cr) * (g.vol / 1440), 'CrCl (mL/min) = (urine Cr / serum Cr) x (24h volume mL / 1440). Not normalized to body surface area'),
    R(/^urine urea 24h$/i, ['uurea', 'vol'], 1, g => g.uurea * g.vol / 100 / 1000, 'Urea/24h (g) = urine urea (mg/dL) x volume (mL) / 100 / 1000'),
    R(/^urine uric acid 24h$/i, ['uua', 'vol'], 0, g => g.uua * g.vol / 100, 'Uric acid/24h (mg) = conc (mg/dL) x volume (mL) / 100'),
    R(/^urine sodium 24h$/i, ['una', 'vol'], 0, g => g.una * g.vol / 1000, 'Sodium/24h (mmol) = conc (mmol/L) x volume (mL) / 1000'),
    R(/^urine potassium 24h$/i, ['uk', 'vol'], 0, g => g.uk * g.vol / 1000, 'Potassium/24h (mmol) = conc (mmol/L) x volume (mL) / 1000'),
    R(/^urine calcium 24h$/i, ['uca', 'vol'], 0, g => g.uca * g.vol / 100, 'Calcium/24h (mg) = conc (mg/dL) x volume (mL) / 100'),
    R(/^urine phosphorus 24h$/i, ['uph', 'vol'], 2, g => g.uph * g.vol / 100 / 1000, 'Phosphorus/24h (g) = conc (mg/dL) x volume (mL) / 100 / 1000')
  ];
  const NUM = x => { const s = String(x == null ? '' : x).trim(); return /^-?\d+(\.\d+)?$/.test(s) ? +s : null; };
  const spec = name => FORMS.find(f => f.re.test(name)) || null;
  // LV: [{l, k, j}] all leaves of a visit. set(entry, valueOrNull, dp, spec) is supplied by the caller and applies the value.
  function run(LV, ctx, set) {
    for (let pass = 0; pass < 3; pass++) {
      LV.forEach(e => {
        const sp = spec(e.l.name); if (!sp) return;
        /* a typed value is replaced by the calculation once every input is present */
        const g = {};
        for (const key of sp.inp) {
          const u = U[key]; let val = null;
          for (const o of LV) { if (o.l === e.l || o.l.est) continue; if (!u[0].test(o.l.name)) continue; if (u[1] && o.l.unit && !u[1].test(o.l.unit)) continue; const n = NUM(o.l.res); if (n != null) { val = n; break; } }
          if (val == null) { g[key] = null; break; } g[key] = val;
        }
        let x = null;
        if (sp.inp.every(k => g[k] != null)) {
          const c = Object.assign({}, ctx);
          if (sp.inp.includes('ast')) { const a = LV.find(o => U.ast[0].test(o.l.name)); c.astUln = a && ctx.upper ? ctx.upper(a.l) : null; }
          try { x = sp.f(g, c); } catch (er) { x = null; }
          if (x != null && (!isFinite(x) || x < 0)) x = null;
        }
        set(e, x, sp.dp, sp);
      });
    }
  }
  window.CALC = { run, spec, FORMS, NUM, U };
})();
