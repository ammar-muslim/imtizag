"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; textarea?: boolean };

export function ContactForm({ fields, cta = "جهّز الرسالة على واتساب" }: { fields: Field[]; cta?: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);

  function update(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: "" }));
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.required && !values[f.name]?.trim()) next[f.name] = "الحقل ده مطلوب";
    });
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    const lines = fields.map((f) => `${f.label}: ${values[f.name] ?? "-"}`).join("\n");
    const text = `السلام عليكم، أنا ${values["name"] ?? ""}.\n${lines}`;
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {fields.map((f) => (
        <div key={f.name}>
          <label className="label" htmlFor={f.name}>
            {f.label}
            {f.required ? <span className="text-copper-text"> *</span> : null}
          </label>
          {f.textarea ? (
            <textarea
              id={f.name}
              name={f.name}
              rows={4}
              className="field"
              value={values[f.name] ?? ""}
              onChange={(e) => update(f.name, e.target.value)}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            />
          ) : f.options ? (
            <select
              id={f.name}
              name={f.name}
              className="field"
              value={values[f.name] ?? ""}
              onChange={(e) => update(f.name, e.target.value)}
              aria-invalid={Boolean(errors[f.name])}
            >
              <option value="">اختر</option>
              {f.options.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type ?? "text"}
              className="field"
              value={values[f.name] ?? ""}
              onChange={(e) => update(f.name, e.target.value)}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            />
          )}
          {errors[f.name] ? (
            <p id={`${f.name}-error`} className="mt-1 text-sm text-copper-text">
              {errors[f.name]}
            </p>
          ) : null}
        </div>
      ))}

      <button type="submit" className="btn btn-accent w-full sm:w-auto">
        {cta}
      </button>

      <p className="text-sm text-muted">
        الزرار بيفتح واتساب برسالة جاهزة فيها اللي كتبته. متبعتش أي بيانات لحد غير لما تدوس إرسال في واتساب.
      </p>

      {sent ? (
        <div role="status" className="rounded-lg border border-petrol-tint bg-petrol-tint/50 p-4 text-sm">
          <p className="font-semibold text-petrol">جهزنا الرسالة في واتساب.</p>
          <p className="mt-1 text-muted">
            لو واتساب مفتحش،{" "}
            <a href={sent} target="_blank" rel="noopener noreferrer" className="font-medium text-petrol underline">
              اضغط هنا
            </a>
            . وبعد ما تبعت، تقدر تشوف{" "}
            <Link href="/thanks" className="font-medium text-petrol underline">
              صفحة الشكر
            </Link>
            .
          </p>
        </div>
      ) : null}
    </form>
  );
}
