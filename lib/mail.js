import nodemailer from "nodemailer";

/**
 * Sends one contact-form note to your inbox.
 * Gmail (GMAIL_USER + GMAIL_APP_PASSWORD) is used when set, otherwise Resend (RESEND_API_KEY).
 * Returns "SENT", "NOT_CONFIGURED" or "PROVIDER_ERROR". Server only.
 */
export async function sendContactMail({ name, email, message }) {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const to = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;
  const subject = `Portfolio note from ${name}`;
  const text = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  if (gmailUser && gmailPass && to) {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
    });
    try {
      await transport.sendMail({ from: { name: "Portfolio", address: gmailUser }, to, replyTo: { name, address: email }, subject, text });
      return "SENT";
    } catch (err) {
      console.error("[contact] Gmail send failed:", err?.code || err?.message);
      return "PROVIDER_ERROR";
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject,
        text,
      }),
    }).catch(() => null);
    return res?.ok ? "SENT" : "PROVIDER_ERROR";
  }

  return "NOT_CONFIGURED";
}
