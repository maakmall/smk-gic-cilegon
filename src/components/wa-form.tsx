"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Labels = {
  name: string;
  school: string;
  program: string;
  programAny: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  greeting: string;
  from: string;
  interest: string;
};

// Builds a WhatsApp message on the client; no server needed for a static site.
export function WhatsappForm({
  labels,
  contacts,
  programs,
}: {
  labels: Labels;
  contacts: readonly { name: string; wa: string }[];
  programs: { value: string; label: string }[];
}) {
  const [to, setTo] = useState(contacts[0].wa);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const school = String(f.get("school") ?? "").trim();
    const program = String(f.get("program") ?? "");
    const message = String(f.get("message") ?? "").trim();
    const text = [
      `${labels.greeting} ${name}${school ? ` ${labels.from} ${school}` : ""}.`,
      `${labels.interest}: ${program}`,
      "",
      message,
    ].join("\n");
    window.open(`https://wa.me/${to}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-300 outline-none transition focus:border-navy-400 focus:ring-4 focus:ring-navy-100";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm font-semibold text-navy-700">
        {labels.name}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block text-sm font-semibold text-navy-700">
        {labels.school}
        <input name="school" className={field} />
      </label>
      <label className="block text-sm font-semibold text-navy-700">
        {labels.program}
        <select name="program" className={field} defaultValue={programs[0].value}>
          {programs.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
          <option value={labels.programAny}>{labels.programAny}</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-navy-700">
        WhatsApp
        <select className={field} value={to} onChange={(e) => setTo(e.target.value)}>
          {contacts.map((c) => (
            <option key={c.wa} value={c.wa}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold text-navy-700 sm:col-span-2">
        {labels.message}
        <textarea name="message" required rows={4} placeholder={labels.messagePlaceholder} className={field} />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-lg shadow-green-600/20 transition hover:brightness-95 sm:w-auto"
        >
          <Send className="size-4" /> {labels.submit}
        </button>
      </div>
    </form>
  );
}
