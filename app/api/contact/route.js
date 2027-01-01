import { NextResponse } from "next/server";
import { validateContact } from "@/components/contact/validate";
import { sendContactMail } from "@/lib/mail";

const json = (body, status) => NextResponse.json(body, { status });

/**
 * POST /api/contact
 * Until Gmail (or Resend) is set up in .env.local (see .env.example) this answers 503 NOT_CONFIGURED,
 * and the form tells the visitor to email directly.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: "INVALID_JSON", message: "Request body must be JSON." }, 400);
  }

  // Honeypot filled in: pretend it worked, send nothing.
  if (typeof body?.company === "string" && body.company.trim()) {
    return json({ ok: true, code: "SENT" }, 200);
  }

  const name = String(body?.name ?? "").trim().slice(0, 120);
  const email = String(body?.email ?? "").trim().slice(0, 200);
  const message = String(body?.message ?? "").trim().slice(0, 5000);

  const errors = validateContact({ name, email, message });
  if (Object.keys(errors).length) {
    return json({ ok: false, code: "VALIDATION_ERROR", fields: Object.keys(errors) }, 400);
  }

  const result = await sendContactMail({ name, email, message });
  if (result === "SENT") return json({ ok: true, code: "SENT" }, 200);
  if (result === "NOT_CONFIGURED") {
    return json(
      { ok: false, code: "NOT_CONFIGURED", message: "The contact form is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD (see .env.example)." },
      503
    );
  }
  return json({ ok: false, code: "PROVIDER_ERROR" }, 502);
}
