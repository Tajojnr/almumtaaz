"use client";

import { useState } from "react";
import { SCHOOL, mailtoLink, whatsappLink } from "@/lib/school";

const input =
  "w-full rounded-xl border border-[#04150B]/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#02722E]";

export default function AlumniForm() {
  const [error, setError] = useState<string | null>(null);

  function send(kind: "whatsapp" | "email") {
    const form = document.getElementById("alumni-form") as HTMLFormElement;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const field = String(data.get("field_or_profession") ?? "").trim();
    const bio = String(data.get("bio") ?? "").trim();
    const photo = String(data.get("photo_url") ?? "").trim();
    const consent = data.get("consent");
    if (!name || !bio || !consent) {
      setError("Please add your name, your story, and tick the consent box.");
      return;
    }
    setError(null);
    const text = [
      `Assalamu alaikum, I am sharing my ${SCHOOL.name} story.`,
      "",
      `Name: ${name}`,
      field ? `Field / profession: ${field}` : null,
      photo ? `Photo link: ${photo}` : null,
      "",
      bio,
      "",
      `I consent to ${SCHOOL.name} publishing my name, photo and story.`,
    ]
      .filter((l) => l !== null)
      .join("\n");
    const url =
      kind === "whatsapp"
        ? whatsappLink(text)
        : mailtoLink(`Alumni story - ${name}`, text);
    window.open(url, kind === "whatsapp" ? "_blank" : "_self");
  }

  return (
    <form
      id="alumni-form"
      onSubmit={(e) => e.preventDefault()}
      className="mt-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
    >
      {error && (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[#04150B]">Full name</label>
          <input id="name" name="name" type="text" required className={input} />
        </div>
        <div>
          <label htmlFor="field_or_profession" className="mb-1.5 block text-sm font-semibold text-[#04150B]">
            Field or profession
          </label>
          <input
            id="field_or_profession"
            name="field_or_profession"
            type="text"
            placeholder="e.g. Medicine, Law, Education"
            className={input}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="bio" className="mb-1.5 block text-sm font-semibold text-[#04150B]">Your story</label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          required
          placeholder="What did Al-Mumtaz mean for where you are today?"
          className={`${input} resize-none`}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="photo_url" className="mb-1.5 block text-sm font-semibold text-[#04150B]">
          Photo link <span className="font-normal text-[#04150B]/50">(optional)</span>
        </label>
        <input
          id="photo_url"
          name="photo_url"
          type="url"
          placeholder="A link to a photo of you, if you have one hosted online"
          className={input}
        />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-[#04150B]/70">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-[#04150B]/25 text-[#02722E] focus:ring-[#02722E]"
        />
        I consent to {SCHOOL.name} publishing my name, photo, and story on this page and in school materials.
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => send("whatsapp")}
          className="rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1fba58]"
        >
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="rounded-full bg-[#D4A526] px-8 py-3.5 text-sm font-semibold text-[#04150B] transition hover:bg-[#D4A526]/90"
        >
          Send via Email
        </button>
      </div>
    </form>
  );
}
