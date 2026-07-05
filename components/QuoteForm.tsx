"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { site } from "@/lib/site";

/**
 * The 4-field quote form, wired to Netlify Forms.
 *
 * How it works on Netlify: the static file public/__forms.html contains a
 * plain-HTML copy of this form, which Netlify's build-time scanner uses to
 * register it. This component then POSTs urlencoded data to that path.
 * Submissions appear in the Netlify dashboard under Forms → "quote".
 * (Add the same fields in BOTH places if you ever extend the form —
 * but think twice: every extra field loses inquiries.)
 */

type Status = "idle" | "submitting" | "success" | "error";

export default function QuoteForm({ id = "quote-form" }: { id?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [context, setContext] = useState("");

  // Capture which CTA sent the visitor here (?context=redesign, etc.) so
  // each inquiry arrives labeled. Read from window to stay static-export
  // friendly (no Suspense/searchParams bailout needed).
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("context");
    if (value) setContext(value);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const data = new FormData(event.currentTarget);
    const body = new URLSearchParams();
    data.forEach((value, key) => body.append(key, value.toString()));

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form POST failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex h-full flex-col items-center justify-center gap-3 rounded-3xl bg-white p-10 text-center shadow-card"
        role="status"
      >
        <CheckCircle2 className="h-10 w-10 text-emerald-600" aria-hidden="true" />
        <h3 className="text-xl font-bold text-ink">Request received!</h3>
        <p className="max-w-xs leading-relaxed text-muted">
          Thanks — we&apos;ll get back to you with a free quote, usually
          within a day.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink placeholder:text-slate-400 shadow-sm transition-colors focus:border-brand";

  return (
    <form
      id={id}
      name="quote"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl bg-white p-7 shadow-card sm:p-8"
    >
      <input type="hidden" name="form-name" value="quote" />
      <input type="hidden" name="context" value={context} />
      {/* honeypot — hidden from humans, catnip for bots */}
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-semibold text-ink">
          Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Jane Smith"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${id}-business`} className="mb-1.5 block text-sm font-semibold text-ink">
          Business name
        </label>
        <input
          id={`${id}-business`}
          name="business"
          type="text"
          required
          autoComplete="organization"
          placeholder="Smith Landscaping"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${id}-website`} className="mb-1.5 block text-sm font-semibold text-ink">
          Current website{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="smithlandscaping.com — or leave blank"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-semibold text-ink">
          What do you need?
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={4}
          placeholder="A new website, a redesign, help ranking on Google…"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Get My Free Quote"
        )}
      </button>

      {status === "error" && (
        <p className="text-sm text-rose-600" role="alert">
          Something went wrong sending the form. Please email us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </p>
      )}

      <p className="text-center text-xs leading-relaxed text-muted">
        No obligation, no pressure — just a free quote, usually within a day.
      </p>
    </form>
  );
}
