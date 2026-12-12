import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, CtaBlock } from "@/components/ui";
import { DemoCard } from "@/components/Cards";
import { demos } from "@/content/demos";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "النماذج",
  description:
    "سبعة نماذج كاملة لقطاعات: عقارات، عيادة، قاعة مناسبات، تجزئة، ورد وهدايا، وتنسيق حفلات. افتح النموذج وتنقل فيه قبل ما تقرر.",
  alternates: { canonical: "/demos" },
};

export default function DemosPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "النماذج", value: "٧ نماذج كاملة" }, { label: "القطاعات", value: "٤ قطاعات" }, { label: "الحالة", value: "كلها مفتوحة للزيارة" }]}
        eyebrow="نماذج"
        title="سبعة نماذج كاملة تقدر تفتحها وتتنقل فيها"
        lead="كل نموذج اتبنى لقطاع محدد. دي تصاميم عرض اتبنت داخليًا، مش مشاريع عملاء، ومكتوب على كل واحد إنه نموذج تجريبي."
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
          النماذج بتعرض الشكل والأقسام، ومحتواها توضيحي. لما نشتغل على نسختك، المحتوى والصور والبيانات بتبقى
          بتاعتك، والأرقام اللي في النماذج مش أرقام عملاء.
        </p>
      </Section>

      <CtaBlock
        title="عايز نسخة بشعارك ومحتواك؟"
        body="اختار النموذج اللي قريب من شغلك، وابعتلنا اسم نشاطك. هنقولك إيه اللي بيتغير وإيه اللي بيتضاف، والسعر والمدة."
      />
    </>
  );
}
