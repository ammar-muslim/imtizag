import Link from "next/link";
import type { Service } from "@/content/services";
import type { Demo } from "@/content/demos";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";

const demoMessage = (name: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `السلام عليكم، شفت نموذج ${name} على موقع أوبركود وعايز نسخة بشعارنا ومحتوانا.`
  )}`;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-hover">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="thumb"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="badge badge-copper">مشروع شخصي</span>
          <span className="badge">{project.sector}</span>
        </div>
        <h3 className="h3">{project.name}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:text-copper-text"
        >
          افتح المشروع
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function DemoCard({ demo, compact = false }: { demo: Demo; compact?: boolean }) {
  return (
    <article className="card card-hover">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={demo.image}
        alt={demo.imageAlt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="thumb"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="badge badge-copper">نموذج تجريبي</span>
          <span className="badge">{demo.sector}</span>
        </div>
        <h3 className="h3">{demo.name}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{demo.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:text-copper-text"
          >
            افتح النموذج
            <span aria-hidden="true">↗</span>
          </a>
          {compact ? null : (
            <Link
              href={`/demos/${demo.slug}`}
              className="ms-auto text-sm font-medium text-muted hover:text-petrol"
            >
              التفاصيل
            </Link>
          )}
        </div>
        {compact ? null : (
          <a
            href={demoMessage(demo.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-sm font-medium text-copper-text hover:underline"
          >
            اطلب نسخة بشعارك
          </a>
        )}
      </div>
    </article>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="card card-hover p-6">
      <span
        aria-hidden="true"
        className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-petrol-tint text-petrol"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="1.5" y="1.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="10.5" y="1.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="1.5" y="10.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="10.5" y="10.5" width="6" height="6" rx="1.2" fill="currentColor" opacity="0.35" />
        </svg>
      </span>
      <h3 className="h3">{service.label}</h3>
      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{service.lead}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol">
        تفاصيل الخدمة
        <span aria-hidden="true">←</span>
      </span>
    </Link>
  );
}
