import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "ابدأ مشروعك",
  description:
    "أسئلة قصيرة عن نشاطك وميزانيتك والوقت المناسب، عشان نرجع لك بعرض سعر مكتوب فيه النطاق والمدة.",
  alternates: { canonical: "/start" },
};

const fields = [
  { name: "name", label: "الاسم", required: true },
  { name: "phone", label: "رقم الواتساب", type: "tel", required: true },
  {
    name: "business",
    label: "نوع النشاط",
    options: ["عقارات", "عيادة أو مركز طبي", "قاعة أو مناسبات", "تجزئة أو متجر", "نشاط تاني"],
    required: true,
  },
  {
    name: "hasSite",
    label: "عندك موقع دلوقتي؟",
    options: ["لأ، مفيش موقع", "أيوه، ومحتاج أعدله", "أيوه، وعايز موقع جديد"],
  },
  {
    name: "need",
    label: "محتاج إيه",
    options: ["موقع تعريفي", "موقع + حجز أو طلب", "متجر إلكتروني", "تحسين موقع موجود", "مش متأكد"],
    required: true,
  },
  {
    name: "budget",
    label: "الميزانية التقريبية",
    options: ["مش محدد لسه", "أقل من ٥ آلاف", "من ٥ لـ ١٠ آلاف", "من ١٠ لـ ٢٠ ألف", "أكتر من ٢٠ ألف"],
  },
  {
    name: "timing",
    label: "محتاجه إمتى",
    options: ["مفيش استعجال", "خلال شهر", "خلال أسبوعين", "بأسرع وقت"],
  },
  { name: "content", label: "مين بيجهز المحتوى والصور؟", options: ["أنا", "محتاج مساعدة", "مش متأكد"] },
  { name: "notes", label: "أي تفاصيل تحب تضيفها", textarea: true },
];

export default function StartPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الأسئلة", value: "٩ أسئلة قصيرة" }, { label: "بعدها", value: "عرض سعر مكتوب" }, { label: "المكالمة", value: "٣٠ دقيقة" }]}
        eyebrow="ابدأ مشروعك"
        title="أسئلة قصيرة، وبعدها عرض سعر مكتوب"
        lead="الأسئلة دي بتوفر مكالمات كتير. كل ما الإجابات تكون أوضح، العرض بيرجع أسرع وأدق."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-xl border border-stone bg-white p-6 md:p-8">
            <ContactForm fields={fields} />
          </div>
          <aside className="space-y-4">
            <div className="rounded-xl border border-stone bg-paper p-6">
              <h2 className="h3">بعد ما تبعت</h2>
              <ol className="mt-3 space-y-2 text-[0.94rem] leading-relaxed text-muted">
                <li>١. نقرا الرسالة ونشوف لو ده شغل نقدر نعمله.</li>
                <li>٢. لو محتاجين توضيح، بنسأل سؤالين على واتساب.</li>
                <li>٣. بنبعت عرض سعر فيه النطاق والسعر والمدة.</li>
                <li>٤. لو موافق، نبدأ بالتصميم قبل أي كود.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-stone bg-white p-6">
              <h2 className="h3">متستعجلش</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                لو مش عارف تختار، اختار «مش متأكد». الأفضل إننا نسألك قبل ما نحدد النطاق على أساس غلط.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
