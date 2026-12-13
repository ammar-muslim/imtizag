import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section, Bullets, CtaBlock } from "@/components/ui";
import { demos, getDemo } from "@/content/demos";
import { site } from "@/content/site";

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};
  return {
    title: `مشروع ${demo.name}`,
    description: demo.summary,
    alternates: { canonical: `/demos/${demo.slug}` },
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  const others = demos.filter((d) => d.slug !== demo.slug).slice(0, 3);
  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `السلام عليكم، شفت مشروع ${demo.name} على موقع امتزاج وعايز نسخة بشعارنا ومحتوانا.`
  )}`;

  return (
    <>
      <section className="border-b border-stone bg-white">
        <div className="wrap py-12 md:py-16">
          <nav aria-label="مسار التنقل" className="mb-6 text-sm text-muted">
            <Link href="/demos" className="hover:text-petrol">
              المشاريع
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{demo.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="badge badge-copper">مشروع تجريبي</span>
                <span className="badge">{demo.sector}</span>
              </div>
              <h1 className="h1">{demo.name}</h1>
              <p className="lead mt-4">{demo.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={demo.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  افتح المشروع
                </a>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  اطلب نسخة بشعارك
                </a>
              </div>
            </div>
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-stone bg-paper"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={demo.image}
                alt={demo.imageAlt}
                width={1200}
                height={750}
                className="thumb"
                loading="eager"
              />
            </a>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="h2">إيه اللي اتبنى فيه</h2>
            <div className="mt-5">
              <Bullets items={demo.built} columns={1} />
            </div>
          </div>
          <aside className="rounded-xl border border-stone bg-white p-6">
            <h3 className="h3">لمين ينفع</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{demo.suits}</p>
            <hr className="rule my-5" />
            <p className="text-[0.9rem] leading-relaxed text-muted">
              المشروع ده توضيحي: المحتوى والصور والأرقام اللي جواه مش بيانات عميل حقيقي.
            </p>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-5 w-full">
              عايز نسخة بشعارك ومحتواك؟
            </a>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <h2 className="h2 mb-8">مشاريع تانية</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((d) => (
            <Link
              key={d.slug}
              href={`/demos/${d.slug}`}
              className="card card-hover p-5"
            >
              <span className="badge mb-3 self-start">{d.sector}</span>
              <h3 className="h3">{d.name}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{d.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
