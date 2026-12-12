import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappHref, site } from "@/content/site";

export function Section({
  children,
  className = "",
  id,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "white" | "tint" | "dark";
}) {
  const tones: Record<string, string> = {
    paper: "bg-paper text-petrol-dark",
    white: "bg-white text-petrol-dark",
    tint: "bg-petrol-tint/50 text-petrol-dark",
    dark: "bg-petrol-dark text-white",
  };
  return (
    <section id={id} className={`section ${tones[tone]} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 className="h2">{title}</h2>
        {lead ? <p className="lead mt-4">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  facts,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  facts?: { label: string; value: string }[];
}) {
  return (
    <section className="border-b border-stone bg-white">
      <div className="wrap py-12 md:py-16">
        <div className={`grid gap-10 ${facts ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-center" : ""}`}>
          <div className="max-w-3xl">
            {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
            <h1 className="h1">{title}</h1>
            {lead ? <p className="lead mt-5 max-w-2xl">{lead}</p> : null}
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          {facts ? (
            <div className="rounded-xl border border-stone bg-paper p-6">
              <p className="text-[0.8rem] font-semibold tracking-wide text-muted">باختصار</p>
              <dl className="mt-4">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-baseline justify-between gap-4 border-b border-stone/70 py-3 first:pt-0 last:border-0 last:pb-0"
                  >
                    <dt className="text-[0.85rem] text-muted">{f.label}</dt>
                    <dd className="text-end text-[0.92rem] font-semibold text-petrol-dark" dir="auto">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Bullets({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul
      className={`grid gap-x-8 gap-y-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.98rem] leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-copper"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[1.02rem] font-semibold">
            <span>{item.q}</span>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 text-copper-text transition-transform group-open:rotate-45"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-[0.97rem] leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBlock({
  title = "عندك شغل محتاج موقع؟",
  body = "ابعت سطرين عن نشاطك وإيه اللي محتاج يتحل. هنقولك لو ده حاجة نقدر نعملها، وإيه الخطوة الجاية.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-petrol-dark text-white">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="h2">{title}</h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-white/75">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-onDark">
              اتكلم على واتساب
            </a>
            <Link href="/start" className="btn btn-outlineDark">
              ابدأ مشروعك
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-muted ${className}`}>
      واتساب{" "}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-petrol underline decoration-stone underline-offset-4 hover:decoration-copper"
        dir="ltr"
      >
        {site.phone}
      </a>{" "}
      · إيميل{" "}
      <a
        href={`mailto:${site.email}`}
        className="font-medium text-petrol underline decoration-stone underline-offset-4 hover:decoration-copper"
        dir="ltr"
      >
        {site.email}
      </a>
    </p>
  );
}
