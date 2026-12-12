import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { site, whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "وصلتنا رسالتك",
  description: "وصلتنا رسالتك، وهنرد عليك في أقرب وقت.",
  alternates: { canonical: "/thanks" },
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <>
      <PageHero
        eyebrow="تم"
        title="وصلتنا رسالتك"
        lead={`${site.replyNote} لو مستعجل، ابعت على واتساب على طول.`}
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          افتح واتساب
        </a>
        <Link href="/demos" className="btn btn-ghost">
          شوف النماذج في الوقت ده
        </Link>
      </PageHero>

      <Section>
        <div className="max-w-2xl text-[1rem] leading-[1.9] text-muted">
          <p>
            في الوقت اللي بنرد فيه، تقدر تفتح النماذج السبعة وتشوف الشكل والأقسام، أو تقرا صفحة الأسعار عشان
            تعرف إيه اللي بيحدد السعر.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pricing" className="btn btn-ghost">الأسعار</Link>
            <Link href="/process" className="btn btn-ghost">طريقة العمل</Link>
            <Link href="/faq" className="btn btn-ghost">الأسئلة الشائعة</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
