# New Look Aachen – Website

موقع ثابت (HTML / CSS / JS) لصالون **New Look Aachen** — بدون أي أداة بناء. كل شي محلي: الخطوط، Three.js، الصور. لا يوجد Cookies ولا Tracking ولا طلبات لسيرفرات خارجية.

## الملفات

```
index.html            الصفحة الرئيسية (SEO + Schema.org + FAQ)
impressum.html        Impressum (يحتاج 3 بيانات منك، شوف القائمة تحت)
datenschutz.html      Datenschutz
404.html              صفحة الخطأ
robots.txt            يسمح لجوجل ولمحركات الذكاء الاصطناعي
sitemap.xml           خريطة الموقع (مع الصور)
llms.txt              ملخص للمساعدات الذكية (ChatGPT, Claude, Perplexity ...)
site.webmanifest      بيانات الأيقونات
vercel.json           رؤوس الأمان والتخزين المؤقت (لـ Vercel)
favicon.ico / favicon.svg / apple-touch-icon.png / icon-192.png / icon-512.png
og-image.jpg          صورة المشاركة (واتساب، فيسبوك، جوجل ...)
assets/css/style.css
assets/js/main.js
assets/js/vendor/three.min.js   (Three.js r128، محلي)
assets/fonts/         Bodoni Moda + Hanken Grotesk (محلية، GDPR)
assets/images/        صور الفريق والصالون
```

## 1) الرفع على GitHub

```bash
cd newlook-aachen
git init
git add .
git commit -m "New Look Aachen – Website"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/newlook-aachen.git
git push -u origin main
```

أو من المتصفح: أنشئ Repository جديد ← **Add file ← Upload files** ← اسحب كل محتوى المجلد (بما فيه المجلد `assets` والملفات المخفية `.nojekyll` و`.gitignore`).

## 2) النشر (اختر واحد)

- **Vercel** (الموصى به): Import Project ← اختر الـ Repository ← Framework Preset: *Other* ← Deploy بدون أي Build Command. الملف `vercel.json` يفعّل تلقائياً رؤوس الأمان (CSP وHSTS وX-Frame-Options وغيرها) والتخزين المؤقت. بعد النشر افحص الموقع على https://securityheaders.com. ملاحظة: HSTS مضبوط مع `includeSubDomains`، فإذا كان لك Subdomains أخرى على دومين الصالون بدون HTTPS احذف هذا الجزء من `vercel.json`.
- **Netlify**: Add new site ← Import from Git ← بدون Build command، Publish directory = `/`.
- **GitHub Pages**: Settings ← Pages ← Branch: `main` / root. (ملف `.nojekyll` موجود.)

ثم اربط الدومين (مثلاً `newlook-ac.de`) من إعدادات الاستضافة.

## 3) قبل الإطلاق (مهم)

1. **impressum.html**: استبدل الحقول المظلّلة `[ ... ]`: الاسم الكامل للمالك، الـ USt-IdNr. (أو احذف الفقرة إن لم يوجد)، والـ Handwerkskammer المسؤولة.
2. اطلب من محامٍ أو مولّد قانوني مراجعة **Impressum** و**Datenschutz**. النصوص مكتوبة لهذا الموقع لكنها ليست استشارة قانونية. إذا استخدمت استضافة معيّنة (Vercel / GitHub / Netlify) اذكرها في فقرة Hosting.
3. **الدومين**: كل الروابط المطلقة (canonical, sitemap, robots, og:url, JSON-LD, llms.txt) تستخدم `https://newlook-ac.de`. إذا اخترت دومين مختلفاً، استبدله في كل الملفات (Find & Replace).
4. **الصور**: صور الفريق والصالون المرفوعة تبدو مولّدة بالذكاء الاصطناعي. الأفضل استبدالها بصور حقيقية لنفس الأشخاص بنفس الأسماء، وعلى صورة Rosa علامة Gemini في الزاوية.

## 4) ليظهر الموقع في جوجل (Friseur Aachen)

الموقع جاهز تقنياً، لكن الترتيب المحلي في جوجل يعتمد خصوصاً على هذه الخطوات خارج الكود:

1. **Google Business Profile** (الأهم للبحث المحلي «Friseur Aachen» وخرائط جوجل): أنشئ أو طالب بملف الصالون، الفئة الرئيسية «Friseursalon»، ثم أضف رابط الموقع والصور والخدمات وساعات العمل.
2. **Google Search Console**: أضف الدومين، ثم أرسل `https://newlook-ac.de/sitemap.xml`، واطلب فهرسة الصفحة الرئيسية.
3. **Bing Webmaster Tools**: استورد الموقع من Search Console (يغذّي أيضاً ChatGPT Search وغيره).
4. **تطابق البيانات (NAP)**: الاسم والعنوان والهاتف يجب أن تكون مطابقة حرفياً في الموقع وGoogle Business وفي أدلة مثل Yelp وGelbe Seiten.
5. **التقييمات**: اطلب من الزبائن تقييمات على Google باستمرار. بعد ذلك يمكنك إضافتها للموقع (بعد استئذانهم).

## ماذا تم عمله من SEO / AEO / GEO

- **SEO**: عنوان ووصف مكتوبان للبحث المحلي، H1 واحد مع الكلمات المفتاحية، canonical، Open Graph وTwitter Cards، صور بـ alt وأبعاد وlazy-loading، خطوط وسكربتات محلية (سرعة + GDPR)، sitemap مع الصور، robots.txt.
- **Local SEO**: Schema.org من نوع `HairSalon` (عنوان، هاتف، ساعات العمل، `areaServed`: Aachen وWürselen وStolberg وHerzogenrath وEschweiler وAlsdorf وBaesweiler، كتالوج أسعار، الفريق).
- **AEO** (إجابات مباشرة): قسم FAQ ظاهر مع `FAQPage` Schema، كل إجابة تبدأ بالجواب مباشرة.
- **GEO** (محركات الذكاء الاصطناعي): `llms.txt`، السماح الصريح لـ GPTBot وClaudeBot وPerplexityBot وغيرها في robots.txt، حقائق واضحة ومتسقة (عنوان، أسعار، ساعات).

## تعديل المحتوى لاحقاً

- **الأسعار**: في `assets/js/main.js` داخل `DATA` (وكذلك الجدول في `llms.txt` والـ JSON-LD في `index.html` إذا تغيّرت الأسعار الأساسية).
- **صور المعرض**: ضع الصورة في `assets/images/` وأضف زر `<button>` جديد في قسم `#gal` داخل `index.html`.
- **الفريق**: في قسم `#team` داخل `index.html`.

## ملاحظة عن التخزين المؤقت (Cache)

عند تعديل `assets/css/style.css` أو `assets/js/main.js` غيّر رقم النسخة في الروابط داخل ملفات HTML (`style.css?v=4` ← `?v=5`) حتى يحمّل المتصفح الملف الجديد فوراً.
