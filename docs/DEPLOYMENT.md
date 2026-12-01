# النشر على Cloudflare Pages

## ١) المستودع

المستودع العام: <https://github.com/Gamingmonster2/1.COM.LY>

```bash
git clone https://github.com/Gamingmonster2/1.COM.LY.git
cd 1.COM.LY
npm install
npm run build
```

## ٢) ربط Cloudflare Pages

1. افتح Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. اختر `Gamingmonster2/1.COM.LY` والفرع `main`.
3. إعدادات البناء:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `.node-version` = `22` (أو اضبطها يدوياً 22).
4. أضف متغيرات البيئة إن وُجدت (لا حالياً).
5. انشر. ستحصل على رابط `*.pages.dev` للاختبار.

## ٣) ربط النطاق 1.com.ly

1. في المشروع: Custom domains → Add custom domain → `1.com.ly`.
2. عند مزوّد النطاق، وجّه سجلات NS إلى Cloudflare أو أضف سجلات CNAME المطلوبة حسب تعليمات Cloudflare.
3. انتظر تفعيل الشهادة، ثم اختبر `https://1.com.ly/`.

## ٤) التحقق قبل تحويل Blogger

- [ ] كل الأسماء الـ99 تظهر والبحث يعمل.
- [ ] اسم اليوم، الوضع الداكن، النسخ والمشاركة، التثبيت PWA.
- [ ] بطاقات المصادر ومعاينة الفيديو داخل الموقع.
- [ ] بطاقات المشاريع الثلاثة تعمل والمعاينة الحية لا تكسر الصفحة عند انقطاع مصدر.
- [ ] صفحة `/embed` تولّد الكود وتعمل المعاينة، وسكربت `embed.js` يعمل في موقع تجريبي.
- [ ] `_headers` و`_redirects` موجودان في `dist/` بعد البناء.

## ٥) تحويل نسخة Blogger (بعد نجاح الاختبار فقط)

1. انسخ محتوى `legacy/redirect.html` إلى محرّر Blogger (Layout → HTML/JavaScript) وضعه في أعلى الصفحة، أو استبدل قالب Blogger بالكامل به.
2. تأكد من ظهور رابط `https://1.com.ly/` واضحاً بجانب التحويل التلقائي.
3. حدّث `canonical` و`og:url` في Blogger إلى الرابط الجديد.
4. أبلغ عن تغيير العنوان في Google Search Console.

> ملاحظة: Blogspot لا يوفّر تحويل 301 حقيقي على مستوى الخادم؛ لذلك نستخدم meta refresh + JavaScript + رابط يدوي. يُفضّل أن يتولّى Cloudflare النطاق النهائي مباشرة.

## ٦) التحليلات

أوقفنا كود AdSense وCloudflare Insights القديم. إن أردت إحصاءات، فعّل **Cloudflare Web Analytics** من لوحة Cloudflare وأضف سكربته إلى `index.html` فقط بعد مراجعة الخصوصية.

## استكشاف الأخطاء

- إذا لم تظهر Functions: تأكد أن المجلد `functions/` في جذر المستودع وأن أسماء الملفات `api/video.ts` و`api/preview.ts`.
- إذا مُنع iframe في موقع خارجي: راجع سياسة CSP هناك، أو استخدم الرابط البديل من صفحة `/embed`.
