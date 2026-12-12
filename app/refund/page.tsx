import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "الإلغاء والاسترجاع",
  description: "إمتى يحق للعميل يلغي، وإيه اللي بيترجع في كل مرحلة من مراحل الشغل.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <>
      <PageHero
        eyebrow="السياسات"
        title="الإلغاء والاسترجاع"
        lead="كل مرحلة ليها وضع واضح، والتفاصيل بتتكتب في عرض السعر قبل البدء."
      />
      <Section>
        <div className="max-w-3xl space-y-6 text-[0.98rem] leading-[1.9] text-muted">
          <div>
            <h2 className="h3 text-petrol-dark">قبل بدء التنفيذ</h2>
            <p className="mt-2">
              لو ألغيت قبل ما نبدأ التصميم، بيتوقف الشغل وبيترجع المبلغ المدفوع بعد خصم أي شغل اتعمل فعليًا (زي
              البحث أو تجهيز المحتوى أو شراء أصول مدفوعة باسمك).
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">بعد التصميم وقبل التنفيذ</h2>
            <p className="mt-2">
              الشغل في المرحلة دي بيكون اتعمل فيه جزء كبير، فبيتحسب نصيب المرحلة المنفذة، والباقي بيترجع.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">بعد التنفيذ</h2>
            <p className="mt-2">
              بعد تسليم الموقع ونشره، الشغل اتنفذ واتسلّم، فمفيش استرجاع للمبلغ. اللي بيفضل هو الصيانة أو
              التعديلات، ودي ليها شروط منفصلة.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">لو التأخير من ناحيتنا</h2>
            <p className="mt-2">
              لو التأخير من عندنا ومش متفقين على موعد جديد، تقدر تلغي وتستلم اللي اتعمل لحد اللحظة دي، وبيترجع
              الباقي.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">إزاي تطلب</h2>
            <p className="mt-2">
              الطلب بيتكتب على الإيميل{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-petrol underline underline-offset-4" dir="ltr">
                {site.email}
              </a>{" "}
              عشان يبقى فيه سجل للطرفين، وبنرد بخطوات الإغلاق والمبلغ المستحق.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
