# LabPro
تشغيل سريع بدون بناء: افتح src/index.html بالمتصفح (Chrome/Edge) بدبل كليك.
نسخة ويندوز exe: ارفع المجلد على GitHub > Actions > "بناء نسخة ويندوز" > Run workflow > نزّل LabPro-Windows من Artifacts (portable = يشتغل بدون تثبيت).
البيانات محفوظة محليا. خد نسخة احتياطية من الإعدادات دوريا.
الكتالوج: 682 تحليل (39 تحليل مركب) في src/catalog.js. من "التحاليل والأسعار" اضغط "تحميل كتالوج التحاليل الجاهز". كل الأسعار صفر والمدى الطبيعي مرجعي عام، راجعه حسب جهازك.


## تخزين البيانات (نسخة ويندوز)
- البيانات في قاعدة SQLite: ملف `labpro.db` داخل `Documents\LabPro-Data` (ممكن تغيير المكان من الإعدادات). وضع WAL مع فحص سلامة عند كل تشغيل.
- نسخة احتياطية يومية تلقائية في `backups\` (آخر 30 يوم) + زر "نسخة احتياطية الآن". لو الملف اتلف يسترجع تلقائيا من آخر نسخة سليمة، والملف التالف بيتحفظ على جنب.
- لو SQLite مش متاحة في نسخة Electron، البرنامج بيرجع تلقائيا لملف `data.json` بكتابة آمنة (ملف مؤقت ثم إعادة تسمية + نسخة سابقة).
- نسخة المتصفح (LabPro-open-in-browser.html) بتحفظ داخل المتصفح فقط (localStorage) مع نسخة احتياطية يدوية.
- رمز الدخول بيتخزن مشفر (PBKDF2) وده قفل للبرنامج فقط: ملف البيانات نفسه مش مشفر.
- نسخة electron المطلوبة 35 أو أحدث (node:sqlite). لم تُجرَّب داخل Electron نفسه.

## دعم القرار (تنبيهات للفني فقط)
- ملف src/cds.js: قيم حرجة، فحص التناسق وdelta، وأنماط مقترحة للـ CBC والكيمياء والغدة والدهون والكبد والكلى والبول والتجلط.
- كلها اقتراحات للمراجعة بواسطة أخصائي المعمل أو الطبيب وليست تشخيصا. الحدود عامة للبالغين وتحتاج مراجعة مع سياسة المعمل وأجهزته. الأطفال: لا تُطبق الحدود.
- القيم الحرجة تظهر في التقرير دائما (صندوق أحمر + HH/LL) مع خانات إبلاغ الطبيب. التفسير يظهر بالطباعة فقط لو علّم الفني عليه.

## Decision support v2
- Added rules: serology (HBsAg, HCV, HIV, VDRL/TPHA, Widal, Brucella, H. pylori, Dengue, TORCH IgM, TB PCR, ANA, RF/anti-CCP, ASO), cardiac (hs-troponin critical at 5x ULN, CK-MB, NT-proBNP/BNP, LDH), hormones and tumor markers (hCG, PSA, AFP, CEA, CA 125, prolactin, FSH/LH, testosterone, cortisol), procalcitonin, B12, folate, ammonia (critical), amylase.
- Red badge in the visits list and a dashboard counter for critical results not yet notified.
- Pediatric: approximate age-banded Hb/HCT/MCV/WBC ranges (CDS.pedRange, used in getRange for patients under 18) and a pediatric critical table. A footnote is printed on pediatric reports. ALL pediatric values are approximate and MUST be verified by the lab.
- Everything is a suggestion: editable, optional print, internal by default.
