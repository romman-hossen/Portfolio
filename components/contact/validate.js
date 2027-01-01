// Shared by the form (client) and the route handler (server) so the rules never drift.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact({ name = "", email = "", message = "" }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = true;
  if (!EMAIL_RE.test(email.trim())) errors.email = true;
  if (message.trim().length < 10) errors.message = true;
  return errors;
}
