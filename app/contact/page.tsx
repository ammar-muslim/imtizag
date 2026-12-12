import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { site, whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "تواصل",
  description:
    "تواصل مع أوبركود على واتساب أو الإيميل. اكتب نشاطك وإيه اللي محتاجه، وهنرد عليك في أقرب وقت.",
  alternates: { canonical: "/contact" },
};

const fields = [
  { name: "name", label: "الاسم", required: true },
  { name: "phone", label: "رقم الواتساب", type: "tel", required: true },
  { name: "email", label: "الإيميل (اختياري)", type: "email" },
  {
    name: "business",
    label: "نوع النشاط",
    options: ["عقارات", "عيادة أو مركز طبي", "قاعة أو مناسبات", "تجزئة أو متجر", "نشاط تاني"],
    required: true,
  },
  { name: "need", label: "إيه اللي محتاجه", textarea: true, required: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "واتساب", value: "+201029167957" }, { label: "إيميل", value: "ammarsbus@gmail.com" }, { label: "الرد", value: "في أقرب وقت" }]}
        eyebrow="تواصل"
        title="ابعت سطرين عن شغلك"
        lead="قولنا نشاطك وإيه اللي محتاج يتحل، وهنقولك لو ده حاجة نقدر نعملها وإيه الخطوة الجاية."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl border border-stone bg-white p-6 md:p-8">
            <h2 className="h3 mb-5">نموذج سريع</h2>
            <ContactForm fields={fields} />
          </div>

          <aside className="space-y-4">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
              اتكلم على واتساب
            </a>
            <div className="rounded-xl border border-stone bg-white p-6">
              <h2 className="h3">بيانات التواصل</h2>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                <li>
                  <span className="text-muted">واتساب: </span>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-petrol" dir="ltr">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <span className="text-muted">تليفون: </span>
                  <a href={`tel:${site.phone}`} className="font-medium text-petrol" dir="ltr">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <span className="text-muted">إيميل: </span>
                  <a href={`mailto:${site.email}`} className="font-medium text-petrol" dir="ltr">
                    {site.email}
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">{site.replyNote}</p>
            </div>
            <div className="rounded-xl border border-stone bg-paper p-6">
              <h2 className="h3">عايز تسأل أكتر قبل ما تكلمنا؟</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                الأسعار وطريقة العمل والأسئلة الشائعة كلها مكتوبة، مش محتاجة مكالمة.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <Link href="/pricing" className="font-medium text-petrol underline underline-offset-4">الأسعار</Link>
                <Link href="/process" className="font-medium text-petrol underline underline-offset-4">طريقة العمل</Link>
                <Link href="/faq" className="font-medium text-petrol underline underline-offset-4">الأسئلة</Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
