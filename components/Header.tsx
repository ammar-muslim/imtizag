"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { nav, whatsappHref } from "@/content/site";

const projectLinks = [
  {
    href: "/#projects",
    number: "01",
    title: "مشاريع منشورة",
    description: "استكشف نماذج الأعمال المعروضة على الموقع.",
  },
  {
    href: "/demos",
    number: "02",
    title: "نماذج جاهزة",
    description: "شاهد نماذج وتجارب توضح اتجاهات التنفيذ.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      className={diagonal ? "site-arrow site-arrow--diagonal" : "site-arrow"}
    >
      <path
        d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.5 2.1 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.5-1.8-1.5-1.3-2.4-2.8-2.6-3.8-.1-.7.2-1.3.5-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setProjectsOpen(false);
    setMobileProjectsOpen(false);
  };

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="wrap site-header__wrap">
        <div className="site-header__bar">
          <Link
            href="/"
            aria-label="امتزاج — الرئيسية"
            className="site-header__brand"
            onClick={closeMenus}
          >
            <Logo size={34} />
            <span className="site-header__brand-caption">شريكك التقني لتطوير الأعمال</span>
          </Link>

          <nav aria-label="القائمة الرئيسية" className="site-header__nav">
            {nav.map((item) =>
              item.href === "/#projects" ? (
                <div
                  key={item.href}
                  className={`site-project-menu ${projectsOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setProjectsOpen(true)}
                  onMouseLeave={() => setProjectsOpen(false)}
                  onFocus={() => setProjectsOpen(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setProjectsOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="site-nav-link site-nav-link--trigger"
                    aria-haspopup="true"
                    aria-expanded={projectsOpen}
                    aria-controls="desktop-project-menu"
                    onClick={() => setProjectsOpen((value) => !value)}
                  >
                    <span className="site-nav-link__label">{item.label}</span>
                    <svg className="site-nav-chevron" viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                      <path d="m3.5 6 4.5 4 4.5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="site-nav-link__spark" aria-hidden="true" />
                  </button>

                  <div id="desktop-project-menu" className="site-mega-menu">
                    <div className="site-mega-menu__intro">
                      <span className="site-mega-menu__eyebrow">من الفكرة إلى التنفيذ</span>
                      <strong>مساحات نعرض فيها طريقة تفكيرنا وشغلنا.</strong>
                      <span>تعرّف على المشاريع والنماذج التي توضح أسلوب امتزاج في بناء الحلول.</span>
                    </div>
                    <div className="site-mega-menu__links">
                      {projectLinks.map((project) => (
                        <Link
                          key={project.href}
                          href={project.href}
                          className="site-mega-card"
                          onClick={closeMenus}
                        >
                          <span className="site-mega-card__number">{project.number}</span>
                          <span className="site-mega-card__copy">
                            <strong>{project.title}</strong>
                            <small>{project.description}</small>
                          </span>
                          <ArrowIcon diagonal />
                        </Link>
                      ))}
                    </div>
                    <span className="site-mega-menu__ornament" aria-hidden="true" />
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className="site-nav-link">
                  <span className="site-nav-link__label">{item.label}</span>
                  <span className="site-nav-link__spark" aria-hidden="true" />
                </Link>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="site-whatsapp"
              aria-label="تواصل مع امتزاج عبر واتساب"
            >
              <WhatsAppIcon />
            </a>
            <Link href="/start" className="site-header__cta">
              <span>ابدأ مشروعك</span>
              <ArrowIcon diagonal />
              <span className="site-header__cta-orbit" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            className={`site-menu-toggle ${mobileOpen ? "is-open" : ""}`}
          >
            <span />
            <span />
          </button>
        </div>

        {mobileOpen ? (
          <div id="mobile-nav" className="site-mobile-menu">
            <div className="site-mobile-menu__top">
              <span>تصفّح امتزاج</span>
              <span className="site-mobile-menu__index">القائمة الرئيسية / ٠١</span>
            </div>
            <nav aria-label="قائمة الهاتف" className="site-mobile-nav">
              {nav.map((item, index) =>
                item.href === "/#projects" ? (
                  <div className="site-mobile-projects" key={item.href}>
                    <button
                      type="button"
                      className="site-mobile-nav__link"
                      aria-expanded={mobileProjectsOpen}
                      onClick={() => setMobileProjectsOpen((value) => !value)}
                    >
                      <span className="site-mobile-nav__number">٠{index + 1}</span>
                      <span>{item.label}</span>
                      <svg className={`site-nav-chevron ${mobileProjectsOpen ? "is-rotated" : ""}`} viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                        <path d="m3.5 6 4.5 4 4.5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {mobileProjectsOpen ? (
                      <div className="site-mobile-projects__items">
                        {projectLinks.map((project) => (
                          <Link key={project.href} href={project.href} onClick={closeMenus}>
                            <span>{project.number}</span>
                            {project.title}
                            <ArrowIcon diagonal />
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className="site-mobile-nav__link"
                  >
                    <span className="site-mobile-nav__number">٠{index + 1}</span>
                    <span>{item.label}</span>
                    <ArrowIcon diagonal />
                  </Link>
                )
              )}
            </nav>
            <div className="site-mobile-menu__bottom">
              <Link href="/start" className="site-header__cta" onClick={closeMenus}>
                <span>ابدأ مشروعك</span>
                <ArrowIcon diagonal />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="site-mobile-whatsapp" onClick={closeMenus}>
                <WhatsAppIcon />
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
