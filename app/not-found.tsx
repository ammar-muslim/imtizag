import Link from "next/link";
import { PageHero, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="الصفحة دي مش موجودة"
        lead="الرابط ممكن يكون قديم أو مكتوب غلط. من هنا تقدر تكمل."
      >
        <Link href="/" className="btn btn-primary">
          الرئيسية
        </Link>
        <Link href="/demos" className="btn btn-ghost">
          المشاريع
        </Link>
      </PageHero>
      <Section>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/services" className="font-medium text-petrol underline underline-offset-4">الخدمات</Link>
          <Link href="/pricing" className="font-medium text-petrol underline underline-offset-4">الأسعار</Link>
          <Link href="/contact" className="font-medium text-petrol underline underline-offset-4">تواصل</Link>
        </div>
      </Section>
    </>
  );
}
