import Link from "next/link";
import { Section, SectionHead, Bullets, FaqList, CtaBlock } from "@/components/ui";
import { ProjectCard, DemoCard, ServiceCard } from "@/components/Cards";
import { services } from "@/content/services";
import { demos } from "@/content/demos";
import { projects } from "@/content/projects";
import { plans, priceFactors } from "@/content/pricing";
import { faqs } from "@/content/faqs";
import { site, whatsappHref, asset, arNum } from "@/content/site";

const sectors = ["عقارات", "عيادات", "قاعات ومناسبات", "تجزئة"];

const why = [
  {
    title: "سعر معلن قبل ما تبدأ",
    body: "عرض سعر ثابت مكتوب فيه اللي داخل واللي مش داخل. مفيش رقم جديد بيظهر في النص.",
  },
  {
    title: "تشوف الشغل قبل ما تدفع",
    body: "نماذج كاملة تفتحها وتتنقل فيها، ومشاريع شغالة على النت. القرار بيتبني على حاجة شفتها.",
  },
  {
    title: "نطاق ومدة مكتوبين",
    body: "إيه اللي هيتسلم وإمتى، في عرض السعر قبل البدء. والتعديلات بتتفق قبل الشغل مش بعده.",
  },
];

const steps = [
  { n: "١", title: "مكالمة ٣٠ دقيقة", body: "نفهم النشاط، والعميل اللي بيوصلك، واللي محتاج يتحل. من غير عرض ولا بيع." },
  { n: "٢", title: "عرض سعر ونطاق", body: "مكتوب: الصفحات، اللي داخل، اللي مش داخل، السعر، والمدة." },
  { n: "٣", title: "تصميم ومراجعة", body: "تشوف شكل الصفحات وتعدّل عليه قبل التنفيذ، مش بعده." },
  { n: "٤", title: "إطلاق وتسليم", body: "ننشر الموقع، ونشرحلك إزاي تعدّل المحتوى بنفسك، والموقع يبقى ملكك." },
];

export default function HomePage() {
  const homeDemos = demos.slice(0, 6);

  return (
    <>
      {/* الهيرو */}
      <section className="relative overflow-hidden border-b border-stone bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to left, rgba(15,76,85,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,76,85,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 70% 30%, #000 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, #000 30%, transparent 75%)",
          }}
        />
        <div className="wrap relative py-14 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="eyebrow mb-4">شركة تقنية · {site.market}</p>
              <h1 className="h1">نبدأ من شغلك، مش من التصميم.</h1>
              <p className="lead mt-5 max-w-xl">
                أوبركود شركة تقنية تبني مواقع ومتاجر وتطبيقات ويب للشركات. نقرا احتياجك الأول، نحدد اللي محتاج
                يتحل، وبعدين نبني ونسلّم.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/demos" className="btn btn-primary">
                  شوف النماذج
                </Link>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  اتكلم معانا
                </a>
              </div>
              <p className="mt-6 text-sm text-muted">
                {arNum(projects.length)} مشاريع شغالة على النت · {arNum(demos.length)} نماذج جاهزة
              </p>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-stone bg-white shadow-[0_24px_60px_-40px_rgba(10,35,40,0.55)]">
                <div className="flex items-center gap-1.5 border-b border-stone bg-paper px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-stone" />
                  <span className="h-2 w-2 rounded-full bg-stone" />
                  <span className="h-2 w-2 rounded-full bg-stone" />
                  <span className="ms-2 text-[0.68rem] text-muted" dir="ltr">
                    aqar-demo
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("aqar.webp")}
                  alt="لقطة من نموذج بنيان العقارية: بحث عن عقار وقائمة المدن"
                  width={1200}
                  height={750}
                  className="block w-full"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* شريط القطاعات */}
      <section className="border-b border-stone bg-white">
        <div className="wrap flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-2">
            {sectors.map((s) => (
              <li key={s} className="badge">
                {s}
              </li>
            ))}
          </ul>
          <p className="text-[0.92rem] text-muted">
            {arNum(projects.length)} مشاريع شغالة و{arNum(demos.length)} نماذج جاهزة،{" "}
            <Link href="/demos" className="font-semibold text-petrol underline decoration-stone underline-offset-4 hover:decoration-copper">
              افتحها دلوقتي
            </Link>
            .
          </p>
        </div>
      </section>

      {/* الخدمات */}
      <Section id="services">
        <SectionHead
          eyebrow="الخدمات"
          title="بنشتغل على اللي الشركة محتاجاه، مش على كل حاجة نقدر نعملها"
          lead="خمس خدمات ويب، كل واحدة ليها صفحة تشرح اللي داخل فيها والأقسام اللي بيحتاجها الموقع."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
          <div className="card justify-center bg-petrol-tint/40 p-6">
            <p className="text-[0.95rem] leading-relaxed text-petrol-dark">
              مش لاقي اللي بتدور عليه؟
              <br />
              ابعتلنا على واتساب وقولنا نشاطك، وهنقولك بصراحة لو ده حاجة نقدر نعملها.
            </p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4 self-start">
              اسأل على واتساب
            </a>
          </div>
        </div>
      </Section>

      {/* المشاريع */}
      <Section id="projects" tone="white">
        <SectionHead
          eyebrow="مشاريع"
          title="منتجات ومواقع اتبنت واتنشرت"
          lead="كل واحدة شغالة على النت، تقدر تفتحها وتستخدمها. دي شغل شخصي، مش شغل عملاء مدفوع."
          action={
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              اسأل عن مشروع مشابه
            </a>
          }
        />
        <div className="cardGrid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {/* النماذج */}
      <Section id="demos">
        <SectionHead
          eyebrow="نماذج"
          title="سبعة نماذج كاملة، كل واحد لقطاع"
          lead="افتحها وتنقل فيها قبل ما تقرر. كل نموذج اتبنى لقطاع محدد، ومكتوب عليه إنه نموذج تجريبي."
          action={
            <Link href="/demos" className="btn btn-primary">
              شوف السبعة
            </Link>
          }
        />
        <div className="cardGrid">
          {homeDemos.map((d) => (
            <DemoCard key={d.slug} demo={d} />
          ))}
        </div>
      </Section>

      {/* ليه تشتغل معانا */}
      <Section tone="white">
        <SectionHead eyebrow="ليه تشتغل معانا" title="تلات حاجات بس، وكلها بتتقاس" />
        <div className="grid gap-6 md:grid-cols-3">
          {why.map((item, i) => (
            <div key={item.title} className="rounded-xl border border-stone bg-paper p-6">
              <span className="font-latin text-sm font-semibold text-copper-text" dir="ltr">
                0{i + 1}
              </span>
              <h3 className="h3 mt-2">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* طريقة العمل */}
      <Section>
        <SectionHead
          eyebrow="طريقة العمل"
          title="أربع خطوات، وكل خطوة بتعرف فيها إنت فين"
          action={
            <Link href="/process" className="btn btn-ghost">
              تفاصيل الخطوات
            </Link>
          }
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="rounded-xl border border-stone bg-white p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-petrol text-sm font-semibold text-white">
                {s.n}
              </span>
              <h3 className="h3 mt-3">{s.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* الأسعار */}
      <Section tone="white">
        <SectionHead
          eyebrow="الأسعار"
          title="تلات باقات، وسعر مكتوب قبل البدء"
          lead="الباقات بتوضح شكل كل مستوى. السعر النهائي بيتحدد بعد مكالمة ٣٠ دقيقة، ومبيتغيرش بعد عرض السعر."
          action={
            <Link href="/pricing" className="btn btn-ghost">
              صفحة الأسعار
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border bg-white p-6 ${
                plan.featured ? "border-copper" : "border-stone"
              }`}
            >
              <h3 className="h3">{plan.name}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{plan.description}</p>
              <p className="mt-4 text-[1.05rem] font-semibold text-petrol">
                {plan.price === null ? "اطلب عرض سعر" : `${plan.price} ${plan.currency}`}
              </p>
              <div className="mt-5">
                <Bullets items={plan.includes.slice(0, 4)} columns={1} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          اللي بيغيّر السعر: {priceFactors.slice(0, 4).join(" · ")}.{" "}
          <Link href="/pricing" className="font-medium text-petrol underline decoration-stone underline-offset-4">
            التفاصيل
          </Link>
        </p>
      </Section>

      {/* الأسئلة */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-3">الأسئلة الشائعة</p>
            <h2 className="h2">أسئلة بتتكرر قبل البدء</h2>
            <p className="lead mt-4">لو سؤالك مش هنا، ابعت على واتساب وهنجاوب عليه من غير لف.</p>
            <Link href="/faq" className="btn btn-ghost mt-6">
              كل الأسئلة
            </Link>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
