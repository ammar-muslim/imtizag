import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "الشروط",
  description: "شروط الشغل: النطاق، التسليم، التعديلات، الملكية، والتأخير.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="السياسات"
        title="شروط الشغل"
        lead="الشروط دي بتتكتب بالتفصيل في عرض السعر، والصفحة دي بتوضح الشكل العام قبل أي اتفاق."
      />
      <Section>
        <div className="max-w-3xl space-y-6 text-[0.98rem] leading-[1.9] text-muted">
          <div>
            <h2 className="h3 text-petrol-dark">النطاق</h2>
            <p className="mt-2">
              كل مشروع بيبدأ بعرض سعر مكتوب فيه الصفحات والوظايف اللي هتتسلم، واللي مش داخل. أي شغل برّه النطاق
              بياخد عرض سعر منفصل قبل التنفيذ.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">التسليم</h2>
            <p className="mt-2">
              التسليم بيتم على الدومين الخاص بالعميل، بعد اختبار الصفحات والصور والفورم. المدة بتتكتب في عرض السعر
              وبتتحسب من الموافقة على التصميم واستلام المحتوى.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">التعديلات</h2>
            <p className="mt-2">
              فيه مراجعة على التصميم قبل التنفيذ، ومراجعة على النتيجة بعد التنفيذ. عدد الجولات بيتكتب في العرض.
              التعديلات بعد كده بتتحسب كشغل إضافي.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">الملكية</h2>
            <p className="mt-2">
              الملفات والكود وحسابات النشر بتبقى ملك العميل بعد السداد الكامل. الدومين والاستضافة بيتدفعوا باسم
              العميل، وإحنا بنجهزهم ونربطهم.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">التأخير</h2>
            <p className="mt-2">
              التأخير في المحتوى أو المراجعات من ناحية العميل بيأجل التسليم بنفس المدة. والتأخير من ناحيتنا بيتم
              الإعلان عنه قبل الموعد مش بعده.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">الخدمات الخارجية</h2>
            <p className="mt-2">
              الاستضافة، والدومين، وبوابات الدفع، وواتساب خدمات خارجية لها شروطها. إحنا بنربطها وبنختبرها، ومسؤولية
              استمرارها على مزود الخدمة.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">التواصل</h2>
            <p className="mt-2">
              القرارات المهمة بتتكتب (في عرض السعر أو على الإيميل) عشان متبقى معلقة على مكالمة. لأي استفسار:{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-petrol underline underline-offset-4" dir="ltr">
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
