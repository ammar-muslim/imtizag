import type { Metadata } from "next";
import { PageHero, Section, FaqList, CtaBlock } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة",
  description:
    "أسئلة عن السعر، والمدة، وملكية الموقع، والاستضافة والدومين، والتعديلات، والصيانة، والدفع.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الأسئلة", value: "٨ أسئلة" }, { label: "المكالمة", value: "٣٠ دقيقة" }, { label: "الرد", value: "في أقرب وقت" }]}
        eyebrow="الأسئلة الشائعة"
        title="أسئلة بتتكرر قبل البدء"
        lead="إجابات مباشرة، ومن غير وعود مش قادرين نلتزم بيها."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اسأل سؤال تاني
        </a>
      </PageHero>

      <Section>
        <div className="max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBlock title="سؤالك مش هنا؟" body="ابعت على واتساب وهنجاوب عليه في أقرب وقت." />
    </>
  );
}
