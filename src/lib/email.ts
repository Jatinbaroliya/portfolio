import nodemailer from "nodemailer";

/**
 * Gmail app passwords are shown as "xxxx xxxx xxxx xxxx" but must be used
 * without spaces. Also strips accidental quotes from .env values.
 */
export function normalizeEmailPassword(pass: string) {
  return pass.trim().replace(/^["']|["']$/g, "").replace(/\s+/g, "");
}

/**
 * Validates required SMTP env vars. Only call from server code (API routes).
 */
export function getEmailConfig() {
  const host = process.env.EMAIL_HOST;
  const port = process.env.EMAIL_PORT;
  const secure = process.env.EMAIL_SECURE;
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS
    ? normalizeEmailPassword(process.env.EMAIL_PASS)
    : undefined;
  const to = process.env.EMAIL_TO?.trim();

  if (!host || !port || !user || !pass || !to) {
    return null;
  }

  return {
    host,
    port: Number(port),
    secure: secure === "true",
    user,
    pass,
    to,
  };
}

export function createMailTransporter() {
  const config = getEmailConfig();
  if (!config) return null;

  // `service: "gmail"` handles host/port/TLS for Gmail accounts reliably.
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

/** Returns a user-friendly message for common Nodemailer errors */
export function getEmailErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code?: string }).code;
    if (code === "EAUTH") {
      return "Email authentication failed. Use a Gmail App Password (not your normal password) in .env.local and restart the dev server.";
    }
  }
  return "Failed to send message. Please try again later.";
}
