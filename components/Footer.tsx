import Link from "next/link";
import { Logo } from "./Logo";
import { site, whatsappHref } from "@/content/site";
import { services } from "@/content/services";
import { demos } from "@/content/demos";
import { projects } from "@/content/projects";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-petrol-dark text-white">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="mb-3 text-[0.8rem] font-semibold text-white/60">الخدمات</p>
            <ul className="space-y-2 text-[0.92rem] text-white/85">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-copper-light">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[0.8rem] font-semibold text-white/60">مشاريع</p>
            <ul className="space-y-2 text-[0.92rem] text-white/85">
              {projects.map((p) => (
                <li key={p.slug}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-copper-light">
                    {p.name}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/demos" className="hover:text-copper-light">
                  النماذج السبعة
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[0.8rem] font-semibold text-white/60">الشركة</p>
            <ul className="space-y-2 text-[0.92rem] text-white/85">
              <li><Link href="/about" className="hover:text-copper-light">من نحن</Link></li>
              <li><Link href="/process" className="hover:text-copper-light">طريقة العمل</Link></li>
              <li><Link href="/pricing" className="hover:text-copper-light">الأسعار</Link></li>
              <li><Link href="/faq" className="hover:text-copper-light">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[0.8rem] font-semibold text-white/60">تواصل</p>
            <ul className="space-y-2 text-[0.92rem] text-white/85">
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-copper-light" dir="ltr">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-copper-light" dir="ltr">
                  {site.email}
                </a>
              </li>
              <li><Link href="/contact" className="hover:text-copper-light">صفحة التواصل</Link></li>
              <li><Link href="/start" className="hover:text-copper-light">ابدأ مشروعك</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <Logo mono className="text-white" />
            <p className="mt-3 text-[0.9rem] leading-relaxed text-white/65">
              نساعد الشركات على تطوير حضورها الرقمي وتحسين طريقة عملها من خلال فهم احتياجاتها وبناء الحلول الرقمية المناسبة لها.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-[0.85rem] text-white/60 md:items-end">
            <div className="flex flex-wrap gap-4">
              <Link href="/privacy" className="hover:text-white">الخصوصية</Link>
              <Link href="/terms" className="hover:text-white">الشروط</Link>
              <Link href="/refund" className="hover:text-white">الإلغاء والاسترجاع</Link>
            </div>
            <p>© {new Date().getFullYear()} OPERCODE · أوبركود</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
