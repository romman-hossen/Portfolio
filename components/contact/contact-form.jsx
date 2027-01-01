"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { validateContact } from "@/components/contact/validate";

const FIELDS = [
  { id: "name", type: "text", autoComplete: "name" },
  { id: "email", type: "email", autoComplete: "email" },
  { id: "message", multiline: true },
];

/** Minimal note form. Validates inline, posts to /api/contact, speaks in the site's voice. */
export function ContactForm({ copy, email }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | notConfigured | failed

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
        e.target.reset();
      } else setStatus(body.code === "NOT_CONFIGURED" ? "notConfigured" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const fallback = status === "notConfigured" || status === "failed";

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      <h3 className="mono-label border-b border-line pb-3">{copy.title}</h3>

      {FIELDS.map((f) => {
        const Field = f.multiline ? Textarea : Input;
        const invalid = Boolean(errors[f.id]);
        return (
          <div key={f.id}>
            <Label htmlFor={`contact-${f.id}`}>{copy[f.id]}</Label>
            <Field
              id={`contact-${f.id}`}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={copy[`${f.id}Ph`]}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? `contact-${f.id}-error` : undefined}
              onChange={() => invalid && setErrors((prev) => ({ ...prev, [f.id]: false }))}
              required
            />
            {invalid && (
              <p id={`contact-${f.id}-error`} className="mt-2 font-mono text-mono text-fg">
                <span aria-hidden="true">— </span>
                {copy.errors[f.id]}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[100vw] size-px overflow-hidden">
        <label htmlFor="contact-company">{copy.honeypot}</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.submit}
        </Button>
        <p role="status" aria-live="polite" className="max-w-[38ch] text-small text-muted">
          {status === "sent" && copy.sent}
          {fallback && (
            <>
              {status === "notConfigured" ? copy.notConfigured : copy.failed}{" "}
              <a href={`mailto:${email}`} className="text-fg underline decoration-accent underline-offset-4">
                {email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
