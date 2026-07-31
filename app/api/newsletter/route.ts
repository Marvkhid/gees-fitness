import { NextRequest, NextResponse } from "next/server";
import { getMailTransporter } from "@/lib/nodemailer";
import { site } from "@/content/site";
import { escapeHtml } from "@/lib/utils";

export const runtime = "nodejs";

interface NewsletterPayload {
  email?: string;
  company?: string; // honeypot
}

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export async function POST(req: NextRequest) {
  let body: NewsletterPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (body.company) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const email = body.email?.trim();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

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

  try {
    await transporter.sendMail({
      from: `"${site.brand} Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: "New newsletter signup",
      text: `New newsletter signup: ${email}`,
      html: `<p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;">New newsletter signup: <strong>${escapeHtml(email)}</strong></p>`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Nodemailer send error (newsletter):", err);
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again in a moment." },
      { status: 500 },
    );
  }
}
