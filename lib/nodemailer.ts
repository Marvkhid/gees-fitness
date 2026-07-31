import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

// Instantiated lazily (not at module scope): Route Handlers get evaluated
// during `next build`'s page-data-collection step, so anything that reads
// env vars eagerly at import time can break the build for anyone who
// hasn't set EMAIL_USER / EMAIL_PASS yet — which is the default,
// out-of-the-box state of this project.
let transporter: Transporter | null = null;

export function getMailTransporter(): Transporter | null {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }
  return transporter;
}
