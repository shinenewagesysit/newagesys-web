"use client";

import { useRef, useState } from "react";
import Icon from "@/components/Icon";

/* ─── Types ──────────────────────────────────────────────────── */
type Field = "name" | "email" | "company" | "phone" | "interest" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "loading" | "success" | "error";

const INTERESTS = [
  "IT Staffing & Consulting",
  "Software Development",
  "AI & Digital Transformation",
  "Business Solutions",
  "Other",
];

/* ─── Helpers ────────────────────────────────────────────────── */
function validate(data: Record<Field, string>): Errors {
  const e: Errors = {};
  if (!data.name.trim()) e.name = "Full name is required.";
  if (!data.email.trim()) {
    e.email = "Business email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    e.email = "Please enter a valid email address.";
  }
  if (data.phone && !/^[\d\s\+\-\(\)]{7,20}$/.test(data.phone)) {
    e.phone = "Please enter a valid phone number.";
  }
  if (!data.message.trim()) e.message = "Please share your requirements.";
  return e;
}

/* ─── Sub-components ─────────────────────────────────────────── */

function InputField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-white/60">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-[12px] text-red-500">{error}</p>
      )}
    </div>
  );
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border ${err ? "border-red-400 bg-red-50/40" : "border-line bg-white"} px-4 py-3 text-[15px] text-ink placeholder:text-mute/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors`;

/* ─── Contact Form ───────────────────────────────────────────── */

export function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "", email: "", company: "", phone: "", interest: "", message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function set(field: Field) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus("loading");
    try {
      // Build a mailto: fallback — real backend can replace this.
      const subject = encodeURIComponent(`NewAgeSys Contact – ${values.name}`);
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\nPhone: ${values.phone}\nInterest: ${values.interest}\n\n${values.message}`
      );
      window.location.href = `mailto:contact@newagesys.com?subject=${subject}&body=${body}`;
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-10 text-center text-white">
        <span className="flex size-14 items-center justify-center rounded-full bg-white/20 text-white">
          <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </span>
        <h3 className="text-[20px] font-medium">Message sent!</h3>
        <p className="max-w-sm text-[15px] leading-relaxed text-white/70">
          Thank you for reaching out. Our team will get back to you within one business day.
        </p>
        <button
          onClick={() => { setStatus("idle"); setValues({ name:"",email:"",company:"",phone:"",interest:"",message:"" }); }}
          className="mt-2 text-[14px] font-medium text-white/60 hover:text-white transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Send a message">
      <InputField id="name" label="Full Name" required error={errors.name}>
        <input id="name" type="text" autoComplete="name" value={values.name} onChange={set("name")}
          className={inputCls(errors.name)} placeholder="John Smith" />
      </InputField>

      <InputField id="email" label="Business Email" required error={errors.email}>
        <input id="email" type="email" autoComplete="email" value={values.email} onChange={set("email")}
          className={inputCls(errors.email)} placeholder="john@company.com" />
      </InputField>

      <InputField id="phone" label="Phone Number" error={errors.phone}>
        <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")}
          className={inputCls(errors.phone)} placeholder="+1 (555) 000-0000" />
      </InputField>

      <InputField id="company" label="Company Name">
        <input id="company" type="text" autoComplete="organization" value={values.company} onChange={set("company")}
          className={inputCls()} placeholder="Acme Corporation" />
      </InputField>

      <InputField id="interest" label="I'm Interested In">
        <select id="interest" value={values.interest} onChange={set("interest")} className={inputCls()}>
          <option value="">Select a service...</option>
          {INTERESTS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </InputField>

      <InputField id="message" label="Message" required error={errors.message}>
        <textarea id="message" rows={5} value={values.message} onChange={set("message")}
          className={`${inputCls(errors.message)} resize-none`}
          placeholder="Tell us about your project..." />
      </InputField>

      {status === "error" && (
        <p className="rounded-xl border border-red-400/50 bg-red-500/20 px-4 py-3 text-[14px] text-red-200">
          Something went wrong. Please try again or email us directly at contact@newagesys.com.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-10 text-[15px] font-medium text-navy transition-all duration-300 hover:bg-ice disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}

/* ─── Scroll-to-form button ──────────────────────────────────── */

export function ScrollToForm({ children }: { children: React.ReactNode }) {
  return (
    <button
      onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
      className="inline-flex items-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent"
    >
      {children}
      <Icon name="arrowUpRight" className="size-3.5" />
    </button>
  );
}
