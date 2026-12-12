"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { nav, whatsappHref } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-paper/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href="/" aria-label="OPERCODE — الرئيسية" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.92rem] font-medium text-petrol-dark/80 transition-colors hover:text-copper-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent px-3 py-2 text-[0.85rem] sm:px-5 sm:py-3 sm:text-[0.95rem]"
          >
            واتساب
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone bg-white text-petrol lg:hidden"
          >
            <span className="sr-only">{open ? "إغلاق القائمة" : "فتح القائمة"}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-stone bg-white lg:hidden">
          <nav aria-label="قائمة الموبايل" className="wrap flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-stone/70 py-3 text-[0.98rem] font-medium text-petrol-dark last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent mt-4 mb-2"
              onClick={() => setOpen(false)}
            >
              اتكلم على واتساب
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
