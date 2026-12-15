# QLS
تشغيل سريع بدون بناء: افتح src/index.html بالمتصفح (Chrome/Edge) بدبل كليك.
نسخة ويندوز exe: ارفع المجلد على GitHub > Actions > "بناء نسخة ويندوز" > Run workflow > نزّل QLS-Windows من Artifacts (portable = يشتغل بدون تثبيت).
البيانات محفوظة محليا. خد نسخة احتياطية من الإعدادات دوريا.
الكتالوج: 682 تحليل (39 تحليل مركب) في src/catalog.js. من "التحاليل والأسعار" اضغط "تحميل كتالوج التحاليل الجاهز". كل الأسعار صفر والمدى الطبيعي مرجعي عام، راجعه حسب جهازك.


## تخزين البيانات (نسخة ويندوز)
- البيانات في قاعدة SQLite: ملف `qls.db` داخل `Documents\QLS-Data` (ممكن تغيير المكان من الإعدادات). وضع WAL مع فحص سلامة عند كل تشغيل.
- نسخة احتياطية يومية تلقائية في `backups\` (آخر 30 يوم) + زر "نسخة احتياطية الآن". لو الملف اتلف يسترجع تلقائيا من آخر نسخة سليمة، والملف التالف بيتحفظ على جنب.
- لو SQLite مش متاحة في نسخة Electron، البرنامج بيرجع تلقائيا لملف `data.json` بكتابة آمنة (ملف مؤقت ثم إعادة تسمية + نسخة سابقة).
- نسخة المتصفح (QLS-open-in-browser.html) بتحفظ داخل المتصفح فقط (localStorage) مع نسخة احتياطية يدوية.
- رمز الدخول بيتخزن مشفر (PBKDF2) وده قفل للبرنامج فقط: ملف البيانات نفسه مش مشفر.
- نسخة electron المطلوبة 35 أو أحدث (node:sqlite). لم تُجرَّب داخل Electron نفسه.

## دعم القرار (تنبيهات للفني فقط)
- ملف src/cds.js: قيم حرجة، فحص التناسق، وأنماط مقترحة للـ CBC والكيمياء والغدة والدهون والكبد والكلى والبول والتجلط.
- كلها اقتراحات للمراجعة بواسطة أخصائي المعمل أو الطبيب وليست تشخيصا. الحدود عامة للبالغين وتحتاج مراجعة مع سياسة المعمل وأجهزته. الأطفال: لا تُطبق الحدود.
- القيم الحرجة تظهر في التقرير دائما (صندوق أحمر + HH/LL) مع خانات إبلاغ الطبيب. التفسير يظهر بالطباعة فقط لو علّم الفني عليه.

## Decision support v2
- Added rules: serology (HBsAg, HCV, HIV, VDRL/TPHA, Widal, Brucella, H. pylori, Dengue, TORCH IgM, TB PCR, ANA, RF/anti-CCP, ASO), cardiac (hs-troponin critical at 5x ULN, CK-MB, NT-proBNP/BNP, LDH), hormones and tumor markers (hCG, PSA, AFP, CEA, CA 125, prolactin, FSH/LH, testosterone, cortisol), procalcitonin, B12, folate, ammonia (critical), amylase.
- Red badge in the visits list and a dashboard counter for critical results not yet notified.
- Pediatric: approximate age-banded Hb/HCT/MCV/WBC ranges (CDS.pedRange, used in getRange for patients under 18) and a pediatric critical table. A footnote is printed on pediatric reports. ALL pediatric values are approximate and MUST be verified by the lab.
- Everything is a suggestion: editable, optional print, internal by default.

## Reception screen v3
- Patient: name, age + unit, DOB (auto age), sex, phone, national ID (optional), address, fasting, pregnancy + LMP (gestational week shown), current medications, conditions.
- Patient alerts box (medications/conditions/fasting/pregnancy vs chosen tests) and the same context feeds decision support on the results screen (suggestions only).
- Referring doctor: title + name. New names are saved automatically and offered as you type.
- Tests: full catalog loads automatically on first run if the test list is empty. Two panes: all tests with search (left), chosen tests (right). Panels included.
- Billing: subtotal, discount as fixed amount or percent, total, paid now, remaining.

## Update: reception v3, compact results, CBC auto, calculated parameters, typing fix
- Each patient has one permanent 6-digit code (same barcode on every visit, on labels and the report). History modal from patients, reception and results.
- Reception is one screen (3 columns). Alert checkboxes plus a notes box. Test list shows names only.
- Results are compact (3 columns). CBC differential with immature cells, auto indices, % <-> absolute via WBC, 100% sum check, HCT estimate (Hb x 3, off-switch in settings, printed "est.").
- src/calc.js: calculated parameters (eGFR CKD-EPI 2021, LDL Friedewald/Sampson, VLDL, non-HDL, ratios, TSAT/UIBC/TIBC, HOMA-IR/B, QUICKI, eAG, anion gap, osmolality/gap, BUN, corrected Ca, globulin, A/G, indirect bilirubin, FIB-4, APRI, FAI, ACR/PCR/Ca-Cr, FeNa, FeUrea, 24h urine, creatinine clearance). Calculated only when every input exists; the value is blue, replaces any typed value and the box becomes read-only (it is released again if an input is removed, and approved visits are never rewritten). Shown in blue on screen; no special symbol is printed next to the value. Demo until checked by the lab.
- Native alert/confirm removed (in-app dialogs) and focus restored after dialogs/window focus. Tested in Electron 35 under Linux/xvfb, not on Windows.

## Update: editable ranges and PDF export
- Click any numeric/text range in the results screen to edit it: "this result only" or "change in catalog for all future results". Approved visits are locked.
- Catalog: standalone tests have range fields; panels have editable lines (name;unit;range).
- "تصدير PDF" button in the results screen (enabled after approval). In the Windows app it saves an A4 PDF with a save dialog; in the browser version it opens print, choose Save as PDF.

## Update: launch home screen
- The program opens on a home screen: logo, lab name and 13 big buttons (Reception, Results, Visits, Patients, Tests, Prices, Doctors, Currencies, Accounts, Inventory, Settings, Backup, Dashboard). No sidebar. Each section has a top bar with a "Home" button.
- Prices opens the Tests page (prices are there). Backup opens Settings at the backup card. Currencies stores a currency name and symbol only (no conversion yet).

## Update: home icons and reception layout
- Home buttons: inline SVG icons (no emoji or fonts), names only, 13 buttons from the original menu.
- Reception: doctor box under the patient box; billing card (الحسابات) in its own column with the save button.
- Currencies button and screen removed (12 buttons).

## الاستيراد من ملف المعمل القديم
صفحة الفحوصات > "استيراد من ملف المعمل القديم": تقرير مطابقة، لا يستبدل مدى موجود إلا بتحديد صريح. الفحوصات المستوردة عليها علامة "راجع". الأداة: tools/build_import.py (مراجع فقط، لا بيانات مرضى).

## تحليل السائل المنوي
لوحة Semen Analysis (حدود WHO ديمو) مع حساب العدد الكلي والحركة الكلية.

## المستخدمين والصلاحيات
بلاط "المستخدمين". أول مستخدم لازم يكون مدير. نسيان PIN المدير لا يُسترجع إلا من نسخة احتياطية.

## صفحة إدخال النتائج (جديدة)
قايمة مرضى يمين + كروت لكل بانل/تحليل، فتح لكل بانل بحفظ/اعتماد/PDF/طباعة. تحاليل منفردة تابعة لبانل (مثلا ALT وAST) تفتح البانل الكامل والباقي باهت ومقفول. زر "تعديل المريض / إضافة تحاليل". القيم الطبيعية الجاهزة في البول والبراز والسائل المنوي. تنقل بالكيبورد (Tab/أسهم).

## منحنيات CBC التوضيحية
رسم SVG محسوب من القيم المدخلة (مش من الجهاز)، يظهر في إدخال النتائج، والطباعة اختيارية من الإعدادات (الافتراضي: مقفول).

## الاستقبال
إكمال تلقائي لأسماء المرضى (يتجاهل التشكيل/الهمزات/ة/ى)، أزرار الطباعة: باركود، إيصال، ورقة عمل (A4).

## تحديث: مراجعة الواجهة واللغة
- شاشة دخول جديدة (المستخدمون ورمز الدخول العام)، وزر "تسجيل الخروج" بتأكيد وحفظ وتسجيل في سجل التدقيق، وزر "رجوع" في الشريط العلوي.
- توحيد اللغة في الرسائل والتنبيهات، وتوضيح الاختصارات (LMP، TAT، R/G/P، ج.م)، وعرض السن بالمفرد والمثنى والجمع.
- رفع الخطوط الصغيرة، وإصلاح أعمدة قوائم العمل في الشاشات الصغيرة، وتلميحات للنصوص المقطوعة.
- tools/bundle_browser.py: يعيد بناء QLS-open-in-browser.html من مجلد src (شغّله بعد أي تعديل: python3 tools/bundle_browser.py).
- اختُبر في Chromium على Linux فقط، وليس داخل Electron على ويندوز.

## الاختبارات (للتطوير فقط، لا تدخل في نسخة ويندوز)
- فولدر `tests/`: المعادلات (`calc.js`)، القيم الحرجة (جدول ثابت لكل الحدود) والأنماط (`cds.js`)، طبقة التخزين والنسخ الاحتياطي والاسترجاع (`storage.js`)، الترخيص (`license.js`)، وفحص إن كل الملفات تتحمّل بدون أخطاء صياغة.
- حدود القيم الحرجة: القيمة حرجة لو **أقل من** الحد الأدنى أو **أكبر من** الحد الأعلى (المساواة ليست حرجة). أي تغيير في حد بيفشّل `tests/critical-limits.test.js` عمدًا، وده مقصود: عدّل الاختبار مع اعتماد المعمل.
- التشغيل: `npm test` (يحتاج Node 20 أو أحدث، ولا يحتاج تثبيت أي مكتبة).
- بيشتغل تلقائيا في GitHub Actions قبل بناء نسخة ويندوز، ولو فشل أي اختبار البناء بيقف.
- لازم يتشغل بعد أي تعديل في `src/calc.js` أو `src/cds.js`، ولما تغيّر حد حرج أضف/عدّل الاختبار المقابل.
