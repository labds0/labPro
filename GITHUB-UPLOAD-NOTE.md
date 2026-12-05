# ملاحظة الرفع على GitHub — نسخة QLS (b34)

الملفات دي هي كود QLS الكامل بعد تحويل كل الأسماء لـ QLS، جاهزة تتحط في جذر الريبو (labds0/labPro) بنفس المسارات. ارفعها كلها واستبدل الملفات القديمة، وبعدها امسح الملفات اللي في قائمة الحذف تحت.

## اللي جوه
- `package.json` — الاسم `qls`، وappId `com.qls.app`، ومنتج `QLS`، وملفات التثبيت: `QLS-Setup-<version>.exe` (مثبّت) و`QLS-Portable-<version>.exe` (بدون تثبيت)
- `main.js` — التشغيل، فحص الترخيص، فتح ملف التفعيل، التحديث التلقائي
- `license.js` — التحقق من الترخيص (المفتاح العام بس)
- `preload.js` و `preload-act.js` — الجسر بين الواجهة والبرنامج
- `storage.js` — التخزين في `qls.db` والنسخ الاحتياطي
- `qvnet.js` — الاتصال بخدمة التحقق
- `src/` — الواجهة كلها: `index.html`، ملفات js، صفحة التفعيل `activate.html`، الخطوط (Cairo + QLSSub + QLSWord)، وشعارات `src/assets/`
- `icon.png` و `icon.ico` — أيقونة البرنامج
- `.github/workflows/build-windows.yml` — بناء نسخة ويندوز من GitHub
- `QLS-open-in-browser.html` — نسخة العرض في المتصفح
- `tools/build_import.py` و `verify-server/` و `README.md`

## امسح الملفات دي من الريبو بعد الرفع
- `LabPro-open-in-browser.html` — اتغيّر اسمه لـ `QLS-open-in-browser.html`
- `build/C` و `build/icon.png` — مجلد بناء قديم، مش جزء من الكود
- (اختياري) `خطوات-الرفع.txt` — ملاحظة قديمة

## اللي متشالش عن قصد
- `keygen/` — فيه المفتاح السري، ممنوع يتحط على GitHub
- `node_modules` و `dist` — بتتولد وقت البناء
- مجلد البيانات وأي ملف `.db` أو `.log`

## بناء نسخة ويندوز
Actions ← «بناء ونشر نسخة ويندوز» ← Run workflow (لو عايز إصدار جديد اكتب رقمه، لازم يكون أكبر من اللي في package.json ومش منشور قبل كده) ← بعد ما يخلص: نزّل `QLS-Windows` من Artifacts، وكمان الملفات هتكون في Releases.

الملف ده للتوضيح بس، تقدر تمسحه من الريبو.
