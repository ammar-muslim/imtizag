import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, SectionHead, Bullets, CtaBlock } from "@/components/ui";
import { ServiceCard } from "@/components/Cards";
import { services } from "@/content/services";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "الخدمات",
  description:
    "خمس خدمات ويب: مواقع المكاتب العقارية، مواقع العيادات والمراكز الطبية، مواقع القاعات، المتاجر الإلكترونية، وتحسين المواقع القائمة.",
  alternates: { canonical: "/services" },
};

const steps = [
  { title: "مكالمة ٣٠ دقيقة", body: "نفهم النشاط والهدف والعميل اللي بيوصلك." },
  { title: "عرض سعر ونطاق", body: "مكتوب: الصفحات، اللي داخل، اللي مش داخل، السعر، والمدة." },
  { title: "تصميم ومراجعة", body: "تشوف الشكل وتعدّل قبل التنفيذ." },
  { title: "إطلاق وتسليم", body: "ننشر ونشرحلك إزاي تعدّل المحتوى بنفسك." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الخدمات", value: "٥ خدمات ويب" }, { label: "نماذج", value: "٧ جاهزة للفتح" }, { label: "مشاريع", value: "٣ منشورة" }]}
        eyebrow="الخدمات"
        title="بنبني مواقع للشركات اللي بتشتغل على العميل مباشرة"
        lead="كل خدمة ليها صفحة تشرح المشكلة اللي بتحلها، واللي داخل فيها، والأقسام اللي بيحتاجها الموقع في القطاع ده."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اتكلم على واتساب
        </a>
        <Link href="/demos" className="btn btn-ghost">
          شوف النماذج
        </Link>
      </PageHero>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <p className="mt-8 text-[0.98rem] text-muted">
          مش لاقي اللي بتدور عليه؟{" "}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-petrol underline decoration-stone underline-offset-4 hover:decoration-copper"
          >
            ابعتلنا على واتساب
          </a>{" "}
          وقولنا نشاطك، وهنقولك بصراحة لو ده حاجة نقدر نعملها.
        </p>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="طريقة العمل"
          title="أربع خطوات ثابتة في كل خدمة"
          action={
            <Link href="/process" className="btn btn-ghost">
              التفاصيل
            </Link>
          }
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-stone bg-paper p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-petrol text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="h3 mt-3">{s.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="h2">اللي داخل في كل خدمة</h2>
            <p className="lead mt-3">
              البنود دي بتتكتب في عرض السعر قبل البدء، ومفيش بند بيظهر بعد الشغل.
            </p>
          </div>
          <Bullets
            columns={1}
            items={[
              "تصميم مخصص على هوية الشركة",
              "توافق كامل مع الموبايل",
              "أساسيات الظهور في جوجل",
              "فورم تواصل وزر واتساب",
              "تسليم ونشر على دومينك",
              "شرح لإدارة المحتوى بنفسك",
            ]}
          />
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
