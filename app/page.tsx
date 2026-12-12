/* ------------------------------------------------------------------
   بيانات التواصل — عدّل هنا فقط.
   whatsappNumber: الرقم بالصيغة الدولية بدون + وبدون مسافات، مثال "201012345678"
   email: البريد كما هو، مثال "hello@opercode.com"
   لو سيبتهم فاضيين، الموقع هيعرض علامة واضحة إنهم محتاجين تعديل.
------------------------------------------------------------------- */
const contact = {
  whatsappNumber: "201029167957",
  email: "ammarsbus@gmail.com",
};

const whatsappHref = contact.whatsappNumber
  ? `https://wa.me/${contact.whatsappNumber}`
  : "#contact";

const emailHref = contact.email ? `mailto:${contact.email}` : "#contact";

type Service = {
  title: string;
  body: string;
};

const services: Service[] = [
  {
    title: "مواقع الشركات والصفحات التعريفية",
    body: "صفحة تعريفية أو لاندنج تقول اللي بتعمله بوضوح، بالعربي، وبتحمّل بسرعة على الموبايل.",
  },
  {
    title: "المتاجر الإلكترونية",
    body: "متجر يعرض المنتجات ويستقبل الطلبات، بأقسام مرتبة وصفحة منتج مفهومة ومسار شراء قصير.",
  },
  {
    title: "تطبيقات الويب",
    body: "أداة أو نظام صغير يسهّل عملية عندك: حجز، طلب، متابعة، أو لوحة داخلية لفريقك.",
  },
  {
    title: "تحسين المواقع القائمة وصيانتها",
    body: "الموقع موجود بس بطيء أو مش مضبوط على الموبايل أو صعب تعدّل فيه. نراجع ونصلّح ونخلّيه قابل للإدارة.",
  },
];

/* صور الأعمال محفوظة في public/assets، ومسارها بيختلف وقت النشر على GitHub Pages. */
const assetBase = process.env.GH_PAGES ? "/opercode" : "";

type Project = {
  title: string;
  category: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
};

const realProjects: Project[] = [
  {
    title: "مدار للإلكترونيات",
    category: "تجزئة",
    description:
      "متجر إلكترونيات عربي كامل: أقسام للمنتجات وبحث وسلة، مبني على Next.js.",
    url: "https://the-store-woad.vercel.app",
    image: `${assetBase}/assets/store.webp`,
    imageAlt:
      "لقطة من الصفحة الرئيسية لمتجر مدار للإلكترونيات: بانر أجهزة تكييف وقائمة أقسام المنتجات",
  },
  {
    title: "تقوى",
    category: "تطبيق ويب",
    description:
      "موقع إسلامي فيه مواقيت الصلاة، وكتب ومقالات، ومسار للعلم الشرعي، ووضع ليلي.",
    url: "https://taqwa-zgvn.vercel.app",
    image: `${assetBase}/assets/taqwa.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع تقوى: مواقيت الصلاة وقائمة الأقسام",
  },
  {
    title: "الموقع الشخصي",
    category: "بورتفوليو",
    description:
      "صفحة شخصية بالإنجليزي: تقديم وأعمال وتواصل، بتصميم داكن ولمسة خضراء.",
    url: "https://ammar-portfolio-rho-nine.vercel.app",
    image: `${assetBase}/assets/portfolio.webp`,
    imageAlt:
      "لقطة من الصفحة الرئيسية للموقع الشخصي: الاسم والمسمى وزرّا الأعمال والتواصل",
  },
];

const projects: Project[] = [
  {
    title: "بنيان العقارية",
    category: "عقارات",
    description:
      "وسيط عقاري في الرياض وجدة والدمام، حاسبة تمويل وتواصل واتساب.",
    url: "https://ammar-muslim.github.io/aqar-demo/",
    image: `${assetBase}/assets/aqar.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع بنيان العقارية: صورة فيلا مع نموذج بحث عن عقار",
  },
  {
    title: "مجمع د. أحمد ابانمي الطبي",
    category: "عيادة",
    description: "شبكة تخصصات وشرح لكل قسم، وترتيب واضح للمعلومات.",
    url: "https://ammar-muslim.github.io/abanomy-clinic-demo/",
    image: `${assetBase}/assets/abanomy.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع مجمع د. أحمد ابانمي الطبي: صورة الاستقبال وقائمة التخصصات",
  },
  {
    title: "قاعة كريستال",
    category: "مناسبات",
    description: "معرض صور القاعات وتفاصيل الأقسام وطلب معاينة.",
    url: "https://ammar-muslim.github.io/crystal-hall-demo/",
    image: `${assetBase}/assets/crystal.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع قاعة كريستال: صورة القاعة الرئيسية بالثريات",
  },
  {
    title: "رويال للأثاث",
    category: "أثاث",
    description: "أقسام المنتجات والمعرض وطلب عرض سعر.",
    url: "https://ammar-muslim.github.io/royal-furniture-demo/",
    image: `${assetBase}/assets/royal.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع رويال للأثاث: صورة صالة معروضات الأثاث",
  },
  {
    title: "روز حلم",
    category: "ورد وهدايا",
    description: "باقات ورد وعلب هدايا وتنسيق مناسبات داخل الرياض.",
    url: "https://ammar-muslim.github.io/roz-hallam-demo/",
    image: `${assetBase}/assets/roz.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع روز حلم: صورة باقة ورد طبيعي",
  },
  {
    title: "سكة الزهور",
    category: "تنسيق حفلات",
    description: "كوش أعراس واستقبال وتنسيق طاولات.",
    url: "https://ammar-muslim.github.io/sikat-alzhor-demo/",
    image: `${assetBase}/assets/sikat.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع سكة الزهور: صورة كوش أعراس منسّق بالورد",
  },
  {
    title: "رواق العقارية",
    category: "عقارات",
    description: "وساطة عقارية في القاهرة الكبرى، وحدات بعد معاينة وتقييم.",
    url: "https://ammar-muslim.github.io/rawaq/",
    image: `${assetBase}/assets/rawaq.webp`,
    imageAlt: "لقطة من الصفحة الرئيسية لموقع رواق العقارية: صورة فيلا ونموذج بحث",
  },
];

type Step = {
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    title: "سؤال واحد قبل أي حاجة",
    body: "مين هيفتح الصفحة، وإيه اللي محتاج يلاقيه في أول عشر ثواني. من هنا بنحدد الأقسام والهدف قبل الكود.",
  },
  {
    title: "التصميم قبل التنفيذ",
    body: "نبعتلك شكل الصفحات تشوفه وتعدّل عليه. بعد موافقتك نبدأ التنفيذ، مش قبلها.",
  },
  {
    title: "تسليم وإدارة",
    body: "ننشر الموقع، وبعد التسليم نشرحلك إزاي تعدّل المحتوى بنفسك، ونبقى موجودين للصيانة.",
  },
];

const capabilities = [
  "مواقع الشركات",
  "المتاجر الإلكترونية",
  "تطبيقات الويب",
  "تحسين المواقع القائمة",
];

const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-chalk";
const ghostButton =
  "inline-flex items-center justify-center rounded-full border border-line px-7 py-3.5 text-sm font-medium text-chalk transition-colors hover:border-chalk";

function ProjectCard({
  project,
  index,
  demo = false,
}: {
  project: Project;
  index: number;
  demo?: boolean;
}) {
  return (
    <li>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col"
      >
        <div className="overflow-hidden rounded-xl border border-line bg-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="text-xs text-fog">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-base font-medium leading-7 transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-fog">
            {project.category}
          </span>
          {demo ? (
            <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-accent">
              نموذج
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-sm leading-7 text-fog">{project.description}</p>

        <span className="mt-auto pt-3 text-sm text-fog transition-colors group-hover:text-accent">
          زيارة الموقع ↗
        </span>
      </a>
    </li>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="text-base font-semibold tracking-[0.18em] text-chalk">
              OPERCODE
            </span>
            <span className="hidden text-xs text-fog sm:inline">أوبير كود</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-fog md:flex">
            <a href="#services" className="transition-colors hover:text-chalk">
              الخدمات
            </a>
            <a href="#work" className="transition-colors hover:text-chalk">
              الأعمال
            </a>
            <a href="#process" className="transition-colors hover:text-chalk">
              طريقة العمل
            </a>
          </nav>

          <a
            href={whatsappHref}
            className="rounded-full border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            تواصل
          </a>
        </div>
      </header>

      <main>
        {/* أول الصفحة */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
            <p className="text-xs tracking-[0.24em] text-fog">
              شركة تقنية للشركات
            </p>

            <h1 className="mt-8 max-w-3xl text-balance text-[2rem] font-semibold leading-[1.35] sm:text-5xl sm:leading-[1.25] lg:text-6xl lg:leading-[1.2]">
              نبدأ من شغلك،{" "}
              <span className="text-accent">مش من التصميم.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-fog sm:text-lg sm:leading-9">
              أوبير كود شركة تقنية تبني مواقع ومتاجر وتطبيقات ويب للشركات.
              نقرا احتياجك الأول، نحدد اللي محتاج يتحل، وبعدين نبني ونظبط
              ونسلّم.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={whatsappHref} className={primaryButton}>
                اتكلم معانا
              </a>
              <a href="#work" className={ghostButton}>
                شوف الأعمال
              </a>
            </div>

            <ul className="mt-16 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-sm text-fog sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-px w-4 shrink-0 bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* الخدمات */}
        <section id="services" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
            <div className="flex items-baseline justify-between gap-6">
              <h2 className="text-2xl font-semibold sm:text-3xl">الخدمات</h2>
              <span className="text-xs tracking-[0.24em] text-fog">01</span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-7 text-fog">
              بنشتغل على اللي الشركة محتاجاه فعلًا، مش على كل حاجة نقدر
              نعملها. لو مشروعك مش من دول، قوللنا وإحنا نقولك بصراحة.
            </p>

            <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {services.map((service, index) => (
                <article key={service.title} className="bg-ink p-7 sm:p-9">
                  <span className="text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-medium leading-8">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-fog">
                    {service.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* الأعمال */}
        <section id="work" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
            <div className="flex items-baseline justify-between gap-6">
              <h2 className="text-2xl font-semibold sm:text-3xl">الأعمال</h2>
              <span className="text-xs tracking-[0.24em] text-fog">02</span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-7 text-fog">
              مشاريع كاملة اشتغلنا عليها ونشرناها، كل واحدة تقدر تفتحها
              وتجربها.
            </p>

            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {realProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </ul>

            <div className="mt-20 border-t border-line pt-12">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="text-xl font-semibold sm:text-2xl">نماذج</h3>
                <span className="text-xs text-fog">٧ نماذج</span>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-7 text-fog">
                سبعة نماذج بنيناها داخليًا كأعمال مرجعية، مش مشاريع لعملاء. كل
                واحد اتبنى لقطاع مختلف عشان يوضّح طريقة التفكير والتنفيذ.
              </p>

              <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    demo
                  />
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* طريقة العمل */}
        <section id="process" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
            <div className="flex items-baseline justify-between gap-6">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                طريقة العمل
              </h2>
              <span className="text-xs tracking-[0.24em] text-fog">03</span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-7 text-fog">
              ثلاث خطوات واضحة، وكل خطوة بتعرف فيها إنت فين والخطوة الجاية
              إيه.
            </p>

            <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t border-line pt-6">
                  <span className="text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-medium leading-7">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-fog">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* تواصل */}
        <section id="contact" className="scroll-mt-20 bg-panel">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
            <h2 className="max-w-2xl text-balance text-[1.75rem] font-semibold leading-[1.4] sm:text-4xl sm:leading-[1.3]">
              عندك شغل محتاج موقع أو نظام؟
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-fog sm:text-base sm:leading-8">
              ابعت سطرين عن شغلك وإيه اللي محتاج يتحل. نرد ونقولك لو ده حاجة
              نقدر نعملها، وإيه الخطوة الجاية.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={whatsappHref} className={primaryButton} dir="auto">
                واتساب: {contact.whatsappNumber || "[رقم الواتساب]"}
              </a>
              <a href={emailHref} className={ghostButton} dir="auto">
                إيميل: {contact.email || "[البريد الإلكتروني]"}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs text-fog sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="tracking-[0.18em] text-chalk">OPERCODE</span>
          <span>حلول رقمية للشركات</span>
          <span>© أوبير كود</span>
        </div>
      </footer>
    </div>
  );
}
