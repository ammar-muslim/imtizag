import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, CtaBlock } from "@/components/ui";
import { projects } from "@/content/projects";
import { demos } from "@/content/demos";
import { whatsappHref, arNum } from "@/content/site";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "أوبركود شركة تقنية تساعد الشركات على تطوير حضورها الرقمي وتحسين طريقة عملها، بفهم الاحتياج قبل اختيار الحل.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "السوق", value: "السعودية والإمارات" }, { label: "مشاريع", value: "٣ منشورة" }, { label: "نماذج", value: "٧ جاهزة" }]}
        eyebrow="من نحن"
        title="شركة تقنية تبدأ بالفهم، مش بالتصميم"
        lead="أوبركود شركة تقنية تبني حلول رقمية للشركات. نبدأ بفهم النشاط، نحدد اللي محتاج يتحسن، وبعدين نبني الحل المناسب ونختبره ونسلّمه."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اتكلم معانا
        </a>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6 text-[1rem] leading-[1.95] text-muted">
            <p>
              نساعد الشركات على تطوير حضورها الرقمي وتحسين طريقة عملها من خلال فهم احتياجاتها وبناء الحلول
              الرقمية المناسبة لها. مبنبدأش بخدمة جاهزة، بنبدأ بسؤال: إيه اللي بيوقف الشغل دلوقتي؟
            </p>
            <p>
              بنشتغل دلوقتي على خدمات الويب: مواقع الشركات، والمتاجر، وتطبيقات الويب، وتحسين المواقع القائمة.
              ولو الاحتياج طلع حاجة تانية، بنقولها بصراحة بدل ما نبيعك حاجة مش محتاجها.
            </p>
            <p>
              ليه بنشتغل بالنماذج؟ لأن العميل محتاج يشوف الشغل قبل ما يدفع. عندنا {arNum(demos.length)} نماذج كاملة
              و{arNum(projects.length)} مشاريع منشورة، كلها متاحة تفتحها وتتنقل فيها. ده أوضح من أي كلام عن الخبرة.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { t: "سعر معلن", b: "عرض سعر مكتوب قبل البدء، ومبيتغيرش بعد كده." },
              { t: "نطاق مكتوب", b: "اللي داخل واللي مش داخل، قبل الشغل مش بعده." },
              { t: "تعديلات متفق عليها", b: "جولة على التصميم وجولة على النتيجة، وأي زيادة بعرض منفصل." },
              { t: "الموقع ملكك", b: "الملفات وحسابات النشر باسمك بعد السداد." },
            ].map((i) => (
              <div key={i.t} className="rounded-xl border border-stone bg-white p-5">
                <h2 className="text-[1.02rem] font-semibold">{i.t}</h2>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{i.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="rounded-xl border border-stone bg-paper p-6 md:p-10">
          <h2 className="h2">إزاي نشتغل</h2>
          <p className="lead mt-4 max-w-3xl">
            مكالمة قصيرة، عرض سعر مكتوب، تصميم تشوفه قبل التنفيذ، بعدها تسليم ونشر. كل خطوة ليها مخرج مكتوب،
            وكل قرار بيتاخد على حاجة شفتها.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/process" className="btn btn-primary">
              طريقة العمل بالتفصيل
            </Link>
            <Link href="/demos" className="btn btn-ghost">
              شوف النماذج
            </Link>
          </div>
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
