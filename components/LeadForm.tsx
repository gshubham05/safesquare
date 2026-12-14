"use client";
import { useState } from "react";

type Kind = "callback" | "site-visit" | "sell-land";

export default function LeadForm({
  kind,
  propertyTitle,
  title,
  cta = "Request Callback",
}: {
  kind: Kind;
  propertyTitle?: string;
  title?: string;
  cta?: string;
}) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name || data.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test((data.phone || "").trim())) errs.phone = "Enter a valid 10-digit mobile number.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, propertyTitle }),
      });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-2xl border border-gold-500/40 bg-white p-6 text-center">
        <p className="font-serif text-2xl text-emerald-900">Thank you!</p>
        <p className="mt-2 text-sm text-ink/70">Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-luxe">
      {title && <h3 className="font-serif text-xl">{title}</h3>}

      <div>
        <label htmlFor={`${kind}-name`} className="mb-1 block text-sm font-medium">Full name</label>
        <input id={`${kind}-name`} name="name" autoComplete="name" className="field" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${kind}-name-err` : undefined} />
        {errors.name && <p id={`${kind}-name-err`} className="mt-1 text-sm text-red-700">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${kind}-phone`} className="mb-1 block text-sm font-medium">Mobile number</label>
        <input id={`${kind}-phone`} name="phone" type="tel" inputMode="numeric" pattern="[0-9]*" maxLength={10} autoComplete="tel-national" className="field" placeholder="10-digit number" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${kind}-phone-err` : undefined} />
        {errors.phone && <p id={`${kind}-phone-err`} className="mt-1 text-sm text-red-700">{errors.phone}</p>}
      </div>

      {kind === "site-visit" && (
        <div>
          <label htmlFor="visit-time" className="mb-1 block text-sm font-medium">Preferred time</label>
          <select id="visit-time" name="time" className="field">
            <option>Morning (9am – 12pm)</option>
            <option>Afternoon (12pm – 4pm)</option>
            <option>Evening (4pm – 6pm)</option>
          </select>
        </div>
      )}

      {kind === "sell-land" && (
        <>
          <div>
            <label htmlFor="sell-location" className="mb-1 block text-sm font-medium">Land location</label>
            <input id="sell-location" name="location" className="field" placeholder="Area / village" />
          </div>
          <div>
            <label htmlFor="sell-area" className="mb-1 block text-sm font-medium">Approx. area</label>
            <input id="sell-area" name="area" className="field" placeholder="e.g. 200 sq yd" />
          </div>
        </>
      )}

      {kind === "callback" && (
        <div>
          <label htmlFor="cb-interest" className="mb-1 block text-sm font-medium">I'm looking for</label>
          <select id="cb-interest" name="interest" className="field">
            <option>Residential plot</option>
            <option>Investment land</option>
            <option>Agricultural land</option>
            <option>Commercial plot</option>
          </select>
        </div>
      )}

      {state === "error" && <p role="alert" className="text-sm text-red-700">Something went wrong. Please try again or WhatsApp us.</p>}

      <button type="submit" disabled={state === "loading"} className="btn btn-gold w-full disabled:opacity-60">
        {state === "loading" ? "Sending…" : cta}
      </button>
    </form>
  );
}
