"use client";

import { useState } from "react";
import { SCHOOL, mailtoLink, whatsappLink } from "@/lib/school";

const SUBJECTS = [
  { value: "Admissions Inquiry", label: "Admissions Inquiry" },
  { value: "Quranic / Islamic Studies", label: "Quranic / Islamic Studies" },
  { value: "General Question", label: "General Question" },
  { value: "Partnership Opportunity", label: "Partnership Opportunity" },
  { value: "Other", label: "Other" },
];

const field =
  "rounded-full border border-[#04150B]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#02722E] focus:ring-2 focus:ring-[#02722E]/20 transition";

export default function ContactForm() {
  const [error, setError] = useState<string | null>(null);

  function build(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !subject || !message) {
      setError("Please fill in your name, subject and message.");
      return null;
    }
    setError(null);
    const text = [
      `Assalamu alaikum, I am contacting ${SCHOOL.name}.`,
      "",
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      `Subject: ${subject}`,
      "",
      message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    return { subject, text };
  }

  function send(kind: "whatsapp" | "email") {
    const form = document.getElementById("contact-form") as HTMLFormElement;
    const built = build(form);
    if (!built) return;
    const url =
      kind === "whatsapp"
        ? whatsappLink(built.text)
        : mailtoLink(`${built.subject} - ${SCHOOL.name} website`, built.text);
    window.open(url, kind === "whatsapp" ? "_blank" : "_self");
  }

  return (
    <form id="contact-form" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5">
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          Full Name <span className="text-[#D4A526]">*</span>
        </label>
        <input type="text" id="name" name="name" required className={field} placeholder="Your full name" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
          <input type="tel" id="phone" name="phone" className={field} placeholder="+234 803 000 0000" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">Email Address</label>
          <input type="email" id="email" name="email" className={field} placeholder="your.email@example.com" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-sm font-medium">
          Subject <span className="text-[#D4A526]">*</span>
        </label>
        <select id="subject" name="subject" required defaultValue="" className={`${field} bg-white`}>
          <option value="" disabled>Select a subject</option>
          {SUBJECTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message <span className="text-[#D4A526]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="rounded-2xl border border-[#04150B]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#02722E] focus:ring-2 focus:ring-[#02722E]/20 transition resize-none"
          placeholder="Please share your inquiry or question..."
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => send("whatsapp")}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1fba58] hover:shadow-lg"
        >
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#02722E] px-8 py-3.5 text-sm font-semibold text-[#F4F8EC] transition hover:bg-[#025624] hover:shadow-lg"
        >
          Send via Email
        </button>
      </div>
      <p className="text-xs text-[#04150B]/50">
        This opens WhatsApp or your email app with your message ready to send to the school.
      </p>
    </form>
  );
}
