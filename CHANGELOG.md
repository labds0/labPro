# سجل التغييرات

## Unreleased
- Reception: name, age and sex are mandatory; phone is mandatory unless the admin turns it off (Settings > general). Sex no longer silently defaults to male.
- Grade box next to type selectors (Ova, Casts, Mucus, ...) now offers Few, +, ++, +++, ++++ everywhere.
- Report: when only notes, comment or footer push a panel to a second page, they are tightened so the panel stays on one page. Panels with many parameters still continue on the next page.

## غير منشور
### إصلاحات
- إصلاح اهتزاز خانات نافذة إدخال النتائج: كل جدول له مسؤول واحد عن أعمدته (rgFit / nmwAll / _mfFit)، ونافذة التحليل تظهر بعد استقرار التخطيط، وخانة CBC لا تتغير عند أول حرف. كتابة النتيجة لم تعد تمسح تنسيق الخانة (كانت تقفز 3-4 بكسل مع كل حرف) ولا تُكبّر عمود الوحدة.

- **eGFR:** لا يُحسب لو جنس المريض غير مسجّل (كان يُحسب على أنه ذكر بدون تنبيه).
- **فحص مجموع الـ differential (cds.js):** كان لا يعمل مع أسماء الكتالوج الفعلية لأن التعبير النمطي كان حساسًا لحالة الأحرف (`Neutrophils`). تم الإصلاح.
- **`esc()`:** أصبحت تهرّب علامة `'` أيضًا (`&#39;`)، لسلامة الاستخدام داخل خصائص HTML.
### تنظيف
- **علامة الخنجر (†):** لا تظهر في أي مكان بالبرنامج، والقيم المحسوبة تُميَّز باللون الأزرق فقط. أُضيف اختبار يمنع ظهورها.
- حذف جدول `DELTA` والمتغير `hist` في `cds.js` (كود غير مستخدم؛ فحص Delta الفعلي في `index.html`).
- تصحيح وصف الحقول المحسوبة في README ليطابق السلوك الفعلي.
### جودة وتشغيل
- مجموعة اختبارات آلية (`npm test`): المعادلات، القيم الحرجة (جدول ثابت)، أنماط CBC والسيرولوجي، التخزين والنسخ الاحتياطي والاسترجاع، الترخيص، وفحص صياغة كل الملفات.
- GitHub Actions: مهمة اختبارات تسبق البناء، والبناء لا يبدأ إلا بعد نجاحها.
- إضافة `.gitignore` و`.editorconfig`.

## Unreleased - layout engine and reception
- Result windows: one layout owner (`qlsSettle` engine) sets column widths, row heights and control sizes; no scroll, no jitter on open or typing, no clipped names or boxes (checked on all 1202 catalog panels).
- Culture panels: cards laid out in columns, compact organism row, no scroll.
- Reception: separate patient-title input beside the name; alerts card fits without scroll; unified field fonts, contrast and date-field alignment.
- Themes: two extra skins, Berry (light pink and white) and Sky (glossy navy), cycled with the theme button (classic night, Berry, classic day, Sky); the choice is remembered. Reports, PDF export and print preview are not affected.
- Result window header: patient chips no longer wrap over the page tabs for long names.
- Reception: the post-save results button is green.
- Night themes: alert dialog text is readable (it was dark on dark).
- Reception: removed the cycle-phase field; patient form is now an aligned 4-column grid with equal field heights. Fixed: urine default text values (e.g. Reaction) no longer block saving other panels in the same visit.
- Results window: removed the stray background box behind from/to range fields (WBC/RBC in urine, stool, semen); fields are now individual aligned inputs.
- Urine Amorphous: result is now Absent / Urate / Phosphate; choosing Urate or Phosphate shows a small grade box (Few, +, ++, +++, ++++). Fixed: default urine Reaction text no longer rejected when saving the panel.
- Graded findings (Epithelial Cells, Casts, Crystal, Ova, Cysts, Trophozoites, Oocysts, Larvae, Other Parasites, Fungi, Yeast, Bacteria, Mucus, Charcot-Leyden, Trichomonas, Clue Cells): type is now a select list; choosing a type shows the grade box (Few, +, ++, +++, ++++).
- All normal values of graded findings are now Nil (Amorphous, Mucus, Blood, Stool Concentration, parasites...). Fixed rare scroll in the result window: row planning now reserves the comment strip height and the layout engine owns column mode.
- نافذة النتائج: زرّان في عنوان كل قسم (إخفاء / هذا فقط) للتحكم في ظهور القسم في التقرير (Hide section from report / Print only this section). شكل التقرير لم يتغير.
- المرضى: ألوان الأسماء مقروءة على صفوف الحالة، ومحاذاة شريط البحث والفلاتر. إدخال النتائج: محاذاة أزرار وتواريخ لوحة الفلتر الجانبية.
- ساعة الإيقاف/المؤقتات: نغمة تنبيه أوضح (نغمتين)، تتكرر كل ثانيتين لحد ما يتم إيقافها، وشريط تنبيه أحمر نابض يظهر فوق الشاشة من أي مكان في البرنامج مع زرار إيقاف.
- شريط التنبيه عند انتهاء المؤقت بقى جوه الشريط السفلي الثابت (شريط بيانات المعمل) بدل ما يطفو فوق الشاشة، عشان يضمن إنه ميغطيش أي زرار أبداً حتى مع فتح نافذة النتائج.
