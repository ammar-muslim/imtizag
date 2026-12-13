import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, CtaBlock } from "@/components/ui";
import { DemoCard } from "@/components/Cards";
import { demos } from "@/content/demos";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "المشاريع الجاهزة",
  description:
    "مشاريع كاملة لقطاعات: عقارات، عيادة، قاعة مناسبات، تجزئة، ورد وهدايا، وتنسيق حفلات. افتح المشروع وتنقل فيه قبل ما تقرر.",
  alternates: { canonical: "/demos" },
};

export default function DemosPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الحالة", value: "كلها مفتوحة للزيارة" }]}
        eyebrow="مشاريع جاهزة"
        title="مشاريع كاملة تقدر تفتحها وتتنقل فيها"
        lead="كل مشروع اتبنى لقطاع محدد. دي تصاميم عرض اتبنت داخليًا، مش شغل عملاء مدفوع، ومكتوب على كل واحد إنه مشروع تجريبي."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اطلب نسخة بشعارك
        </a>
        <Link href="/services" className="btn btn-ghost">
          الخدمات
        </Link>
      </PageHero>

      <Section>
        <div className="cardGrid">
          {demos.map((d) => (
            <DemoCard key={d.slug} demo={d} />
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
          المشاريع دي بتعرض الشكل والأقسام، ومحتواها توضيحي. لما نشتغل على نسختك، المحتوى والصور والبيانات بتبقى
          بتاعتك، والأرقام اللي فيها مش أرقام عملاء.
        </p>
      </Section>

      <CtaBlock
        title="عايز نسخة بشعارك ومحتواك؟"
        body="اختار المشروع اللي قريب من شغلك، وابعتلنا اسم نشاطك. هنقولك إيه اللي بيتغير وإيه اللي بيتضاف، والسعر والمدة."
      />
    </>
  );
}
