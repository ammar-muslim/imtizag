import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, SectionHead, Bullets, FaqList, CtaBlock } from "@/components/ui";
import { plans, priceFactors, notIncluded, deliveryDays } from "@/content/pricing";
import { faqs } from "@/content/faqs";
import { whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "الأسعار",
  description:
    "تلات باقات لبناء موقع: موقع تعريفي، موقع مع نظام طلب أو حجز، ومتجر إلكتروني. السعر النهائي بيتحدد بعد مكالمة ٣٠ دقيقة ومبيتغيرش بعد عرض السعر.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        facts={[{ label: "الباقات", value: "٣ باقات" }, { label: "السعر", value: "ثابت بعد عرض السعر" }, { label: "رسوم مخفية", value: "مفيش" }]}
        eyebrow="الأسعار"
        title="سعر مكتوب قبل البدء، ومفيش رسوم مخفية"
        lead="الباقات بتوضح شكل كل مستوى واللي داخل فيه. الرقم النهائي بيتحدد بعد مكالمة ٣٠ دقيقة، ومبيتغيرش بعد عرض السعر."
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اطلب عرض سعر
        </a>
        <Link href="/process" className="btn btn-ghost">
          طريقة العمل
        </Link>
      </PageHero>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border bg-white p-6 ${
                plan.featured ? "border-copper ring-1 ring-copper/25" : "border-stone"
              }`}
            >
              {plan.featured ? <span className="badge badge-copper mb-3 self-start">الأكثر طلبًا</span> : null}
              <h2 className="h3">{plan.name}</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{plan.description}</p>
              <p className="mt-5 text-[1.15rem] font-semibold text-petrol">
                {plan.price === null ? "اطلب عرض سعر" : `${plan.price} ${plan.currency}`}
              </p>
              <div className="mt-5 flex-1">
                <Bullets items={plan.includes} columns={1} />
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 ${plan.featured ? "btn btn-accent" : "btn btn-primary"}`}
              >
                اطلب الباقة دي
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-stone bg-white p-6">
            <h2 className="h3">إيه اللي بيغيّر السعر</h2>
            <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
              {priceFactors.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-stone bg-white p-6">
            <h2 className="h3">إيه اللي مش داخل</h2>
            <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
              {notIncluded.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg bg-paper p-4 text-[0.9rem] leading-relaxed text-petrol-dark">
              مدة التسليم:{" "}
              {deliveryDays === null
                ? "بتتكتب في عرض السعر قبل البدء، ومبنوعدش بمدة مش قادرين نلتزم بيها."
                : `${deliveryDays} يوم من الموافقة على التصميم واستلام المحتوى.`}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead eyebrow="أسئلة" title="أسئلة عن السعر والدفع" />
        <FaqList items={faqs.slice(0, 5)} />
      </Section>

      <CtaBlock title="عايز رقم على شغلك بالتحديد؟" body="ابعت نشاطك وإيه اللي محتاجه، وهنرد بعرض سعر مكتوب فيه النطاق والسعر والمدة." />
    </>
  );
}
