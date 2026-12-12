import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section, SectionHead, Bullets, FaqList, CtaBlock } from "@/components/ui";
import { DemoCard, ProjectCard } from "@/components/Cards";
import { services, getService } from "@/content/services";
import { demos } from "@/content/demos";
import { projects } from "@/content/projects";
import { whatsappHref } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.label,
    description: service.lead,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

const steps = [
  { title: "مكالمة ٣٠ دقيقة", body: "نفهم النشاط والهدف." },
  { title: "عرض سعر ونطاق", body: "مكتوب قبل البدء." },
  { title: "تصميم ومراجعة", body: "تشوف وتعدّل قبل التنفيذ." },
  { title: "إطلاق وتسليم", body: "نشر وشرح إدارة المحتوى." },
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedDemos = (service.demoSlugs ?? [])
    .map((s) => demos.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const relatedProjects = (service.projectSlugs ?? [])
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero
        facts={[{ label: "السعر", value: "عرض سعر ثابت قبل البدء" }, { label: "المدة", value: "بتتكتب في العرض" }, { label: "التسليم", value: "نشر على دومينك" }]}
        eyebrow="خدمة"
        title={service.h1}
        lead={service.lead}
      >
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
          اسأل عن الخدمة على واتساب
        </a>
        <Link href="/pricing" className="btn btn-ghost">
          شوف الأسعار
        </Link>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="h2">المشكلة اللي بتحلها</h2>
            <p className="mt-4 text-[1rem] leading-[1.9] text-muted">{service.problem}</p>
          </div>
          <div className="rounded-xl border border-stone bg-white p-6">
            <h3 className="h3">اللي داخل الخدمة</h3>
            <div className="mt-4">
              <Bullets items={service.includes} columns={1} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          eyebrow="الأقسام المطلوبة"
          title="إيه اللي بيحتاجه الموقع في القطاع ده"
          lead="الأقسام دي هي الفرق بين موقع تعريفي وموقع بيستقبل طلبات. بتتفق في النطاق قبل البدء."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {service.sections.map((s) => (
            <div key={s.title} className="rounded-xl border border-stone bg-paper p-6">
              <h3 className="h3">{s.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {relatedDemos.length || relatedProjects.length ? (
        <Section>
          <SectionHead
            eyebrow="شوف قبل ما تقرر"
            title="نماذج ومشاريع في نفس القطاع"
            lead="النماذج تصاميم عرض اتبنت داخليًا، والمشاريع شغل شخصي منشور. الاتنين متاحين تفتحهم دلوقتي."
            action={
              <Link href="/demos" className="btn btn-ghost">
                كل النماذج
              </Link>
            }
          />
          <div className="cardGrid">
            {relatedDemos.map((d) => (
              <DemoCard key={d.slug} demo={d} />
            ))}
            {relatedProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section tone="white">
        <SectionHead eyebrow="طريقة العمل" title="أربع خطوات" />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-stone bg-paper p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-petrol text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="h3 mt-3">{s.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 rounded-xl border border-copper/40 bg-[#fbe9de] p-6">
          <h3 className="h3">السعر</h3>
          <p className="mt-2 text-[0.97rem] leading-relaxed text-petrol-dark">{service.priceNote}</p>
          <Link href="/pricing" className="btn btn-primary mt-4">
            الباقات و«إيه اللي بيغير السعر»
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="أسئلة" title="أسئلة بتتكرر في الخدمة دي" />
        <FaqList items={service.faqs} />
        <p className="mt-6 text-sm text-muted">
          عندك سؤال تاني؟{" "}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-petrol underline underline-offset-4">
            ابعت على واتساب
          </a>
          .
        </p>
      </Section>

      <CtaBlock />
    </>
  );
}
