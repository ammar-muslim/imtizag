# امتزاج (Imtizag) — موقع الشركة

موقع الشركة التعريفي لـ«امتزاج»: موقع متعدد الصفحات بالعربي (RTL) مبني بـ Next.js وTailwind، ومُصدَّر كموقع ثابت (static export) ومنشور على GitHub Pages على https://ammar-muslim.github.io/imtizag/.

## تشغيل المشروع

```bash
npm install
npm run dev
```

ثم افتح http://localhost:3000.

## بناء نسخة الإنتاج

```bash
npm run build
```

البناء بيعمل تصدير ثابت، والناتج بيطلع في مجلد `out/` (بسبب `output: "export"` في `next.config.ts`). ارفع محتوى `out/` زي ما هو على أي استضافة ثابتة.

## تعديل بيانات التواصل

كل بيانات الموقع (الاسم، الوصف، رقم الواتساب، الإيميل) في `content/site.ts`.

## الملفات الأساسية

- `app/page.tsx` — الصفحة كلها: الهيرو، الخدمات، الأعمال، طريقة الشغل، التواصل.
- `app/layout.tsx` — اللغة والاتجاه (RTL) والخط والبيانات الوصفية.
- `app/globals.css` — الألوان والأنماط الأساسية (Tailwind v4).
- `next.config.ts` — إعداد التصدير الثابت.
