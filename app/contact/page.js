"use client";

import { useState } from "react";

const COMPANY_SIZES = ["1–24", "25–100", "101–500", "501–1,000", "1,000+"];

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      e.target.reset();
    } catch (err) {
      setStatus("idle");
      setError("Something went wrong sending this. Try again, or email directly.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-serif text-4xl text-ink">Let&apos;s talk</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink/70">
        Tell us a bit about your business. We respond to every inquiry within
        one business day.
      </p>

      {status === "sent" ? (
        <div className="mt-10 rounded-2xl bg-forest-light p-8 text-forest">
          <p className="font-medium">Thanks — that&apos;s in.</p>
          <p className="mt-1 text-sm">We&apos;ll be in touch within one business day.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Company" name="company" />
            <div>
              <label className="text-sm font-medium text-ink/70">Company size</label>
              <select
                name="companySize"
                className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-teal"
              >
                <option value="">Select…</option>
                {COMPANY_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size} employees
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-ink/70">
              What are you hoping AI could help with?
            </label>
            <textarea
              name="message"
              rows={5}
              required
              className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-teal"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-teal px-7 py-3 text-sm font-medium text-white transition hover:bg-teal-dark disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </form>
      )}
    </div>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink/70">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-teal"
      />
    </div>
  );
}
