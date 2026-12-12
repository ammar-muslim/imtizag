import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, SectionHead, CtaBlock } from "@/components/ui";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "طريقة العمل",
  description:
    "أربع خطوات: مكالمة ٣٠ دقيقة، عرض سعر ونطاق مكتوب، تصميم ومراجعة، ثم إطلاق وتسليم. كل خطوة بتعرف فيها إنت فين.",
  alternates: { canonical: "/process" },
};

const steps = [
  {
    n: "١",
    title: "مكالمة ٣٠ دقيقة",
    body: "نفهم النشاط، مين العميل اللي بيوصلك، وإيه اللي محتاج يتحل. مش بنعرض ولا بنبيع في المكالمة دي.",
    need: "محتاج منك: ٣٠ دقيقة، وأسئلة عن الشغل نفسه.",
  },
  {
    n: "٢",
    title: "عرض سعر ونطاق مكتوب",
    body: "ورقة فيها الصفحات، اللي داخل، اللي مش داخل، السعر، والمدة. لو مش واضح حاجة، بتتكتب قبل البدء مش بعده.",
    need: "محتاج منك: مراجعة الورقة والموافقة عليها.",
  },
  {
    n: "٣",
    title: "تصميم ومراجعة",
    body: "تشوف شكل الصفحات قبل التنفيذ، وتعدّل عليه. التعديل قبل الكود أرخص وأسرع من التعديل بعده.",
    need: "محتاج منك: المحتوى والصور، والملاحظات في جولة واحدة.",
  },
  {
    n: "٤",
    title: "إطلاق وتسليم",
    body: "ننشر على الدومين، ونتأكد إن الصفحات والصور والفورم شغالين، ونسلّم الملفات وحسابات النشر باسمك.",
    need: "محتاج منك: وصول لحساب الدومين أو الاستضافة، أو نجهزه معاك.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الخطوات", value: "٤ خطوات" }, { label: "المخرج", value: "عرض سعر مكتوب" }, { label: "التسليم", value: "نشر على دومينك" }]}
        eyebrow="طريقة العمل"
        title="أربع خطوات، وكل خطوة بتعرف فيها إنت فين"
        lead="الشغل كله مكتوب: النطاق، السعر، المدة، والتعديلات. مفيش حاجة بتتفق بالكلام الشفهي."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          ابدأ بمكالمة
        </a>
      </PageHero>

      <Section>
        <ol className="space-y-4">
          {steps.map((s) => (
            <li key={s.n} className="rounded-xl border border-stone bg-white p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-petrol text-base font-semibold text-white">
                  {s.n}
                </span>
                <div>
                  <h2 className="h3">{s.title}</h2>
                  <p className="mt-2 max-w-2xl text-[0.97rem] leading-relaxed text-muted">{s.body}</p>
                  <p className="mt-3 text-sm font-medium text-copper-text">{s.need}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="قبل ما نبدأ"
          title="حاجات بتوفر وقت ومصاريف"
          lead="لو جهزت الحاجات دي، الشغل بيمشي أسرع، والتعديلات بتقل."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "المحتوى", b: "نصوص الخدمات والأسئلة اللي بتتكرر. لو مش موجودة، بنساعدك في الترتيب مش في التأليف." },
            { t: "الصور", b: "صور حقيقية للمكان أو الشغل. الصور التوضيحية بتبان واضح إنها مش بتاعتك." },
            { t: "الأرقام", b: "أسعار الخدمات ومواعيد العمل. من غيرها الصفحة بتفضل ناقصة." },
          ].map((i) => (
            <div key={i.t} className="rounded-xl border border-stone bg-paper p-6">
              <h3 className="h3">{i.t}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{i.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          تفاصيل التعديلات والصيانة في{" "}
          <Link href="/faq" className="font-medium text-petrol underline underline-offset-4">
            الأسئلة الشائعة
          </Link>
          .
        </p>
      </Section>

      <CtaBlock />
    </>
  );
}
