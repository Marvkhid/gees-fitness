import { NextRequest, NextResponse } from "next/server";
import { getMailTransporter } from "@/lib/nodemailer";
import { site } from "@/content/site";
import { escapeHtml } from "@/lib/utils";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  goal?: string;
  schedule?: string;
  message?: string;
  // Honeypot field — real visitors never see or fill this input (see the
  // hidden field in ContactSection.tsx). Bots that fill every field trip it.
  company?: string;
}

const EMAIL_RE = /^\S+@\S+\.\S+$/; 

export async function POST(req: NextRequest) {
  // --- Parse ---------------------------------------------------------
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot tripped — respond success so the bot learns nothing, but
  // skip sending an email.
  if (body.company) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // --- Validate --------------------------------------------------------
  const name = body.name?.trim();
  const email = body.email?.trim();

  if (!name || !email) {
    return NextResponse.json(
      { error: "Name and email are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // --- Check mail is configured ----------------------------------------
  const transporter = getMailTransporter();
  if (!transporter) {
    console.error(
      "EMAIL_USER / EMAIL_PASS are not set in .env.local — see README for setup.",
    );
    return NextResponse.json(
      { error: "Email service isn't configured yet." },
      { status: 500 },
    );
  }

  const phone = body.phone?.trim();
  const goal = body.goal?.trim();
  const schedule = body.schedule?.trim();
  const message = body.message?.trim();

  // --- Build the email ---------------------------------------------------
  const rows: Array<[string, string | undefined]> = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Looking for", goal],
    ["Preferred schedule", schedule],
  ];

  const rowsHtml = rows
    .filter(([, value]) => !!value)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #e5e5e7;font-family:Arial,Helvetica,sans-serif;">
            <div style="color:#9a9aa2;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">${label}</div>
            <div style="color:#0b0b0b;font-size:16px;margin-top:4px;word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(value as string)}</div>
          </td>
        </tr>`,
    )
    .join("");

  const messageRowHtml = message
    ? `
        <tr>
          <td style="padding:14px 0 0;font-family:Arial,Helvetica,sans-serif;">
            <div style="color:#9a9aa2;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">Message</div>
            <div style="color:#0b0b0b;font-size:16px;line-height:1.6;margin-top:4px;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(message)}</div>
          </td>
        </tr>`
    : "";

  
  const html = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f5;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background:#0b0b0b;padding:24px 28px;">
                <div style="color:#32d74b;font-weight:bold;letter-spacing:0.08em;font-size:13px;text-transform:uppercase;font-family:Arial,Helvetica,sans-serif;">${escapeHtml(site.brand)}</div>
                <div style="color:#ffffff;font-size:20px;font-weight:bold;margin-top:8px;font-family:Arial,Helvetica,sans-serif;">New consultation request</div>
              </td>
            </tr>
            <tr>
              <td style="padding:6px 28px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  ${rowsHtml}
                  ${messageRowHtml}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px 28px;">
                <a href="mailto:${email}" style="display:inline-block;background:#32d74b;color:#0b0b0b;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;font-size:14px;font-family:Arial,Helvetica,sans-serif;">Reply to ${escapeHtml(name)}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;

  const text = rows
    .filter(([, value]) => !!value)
    .map(([label, value]) => `${label}: ${value}`)
    .concat(message ? [`Message: ${message}`] : [])
    .join("\n");

  // --- Send --------------------------------------------------------------
  try {
    await transporter.sendMail({
      from: `"${site.brand} Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New consultation request from ${name}`,
      text,
      html,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Nodemailer send error (contact):", err);
    return NextResponse.json(
      { error: "Gee's Fitness is temporarily unavailable. Please try again in a moment." },
      { status: 500 },
    );
  }
}