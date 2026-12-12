import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "الخصوصية",
  description: "إيه البيانات اللي بتتجمع في الموقع، وفين بتروح، وإزاي تطلب حذفها.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="السياسات" title="الخصوصية" lead="صفحة قصيرة تقول بالظبط إيه اللي بيحصل في بياناتك." />
      <Section>
        <div className="max-w-3xl space-y-6 text-[0.98rem] leading-[1.9] text-muted">
          <div>
            <h2 className="h3 text-petrol-dark">إيه اللي بتكتبه</h2>
            <p className="mt-2">
              الفورم في صفحة التواصل وصفحة «ابدأ مشروعك» بيطلب الاسم ورقم الواتساب، وأحيانًا الإيميل ونوع النشاط
              والتفاصيل اللي بتحب تضيفها.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">فين بتروح البيانات</h2>
            <p className="mt-2">
              الموقع مش بيسجل البيانات في قاعدة بيانات ولا على سيرفر. الزرار بيجهّز رسالة ويفتحها في واتساب على
              جهازك، وإنت اللي بتدوس إرسال. يعني الرسالة بتوصلنا على واتساب، أو على الإيميل لو بعتّه بنفسك.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">الكوكيز والتحليل</h2>
            <p className="mt-2">
              الموقع مش بيستخدم أدوات تحليل زيارات ولا كوكيز تتبّع. مفيش إعلانات ولا أدوات بتتابعك على مواقع تانية.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">مين بيشوفها</h2>
            <p className="mt-2">
              الرسائل بتتقرا عندنا لغرض الرد على طلبك وتحديد لو الشغل مناسب. مبنبيعش البيانات ولا بنشاركها مع طرف
              تالت لأغراض تسويقية.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">حذف البيانات</h2>
            <p className="mt-2">
              تقدر تطلب حذف رسالتك وبياناتك في أي وقت. ابعت على{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-petrol underline underline-offset-4" dir="ltr">
                {site.email}
              </a>{" "}
              وهنمسح اللي عندنا في المحادثة.
            </p>
          </div>
          <div>
            <h2 className="h3 text-petrol-dark">خدمات خارجية</h2>
            <p className="mt-2">
              الزيارات بتوصل عبر استضافة الموقع، وواتساب والإيميل خدمات خارجية لها سياساتها. إحنا مسؤولين عن اللي
              بنعمله بالبيانات اللي توصلنا، مش عن طريقة عمل الخدمات دي.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
