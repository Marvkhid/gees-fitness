# Gee's Fitness — Coach WallyG

Production-ready Next.js 16 (App Router) site for Gee's Fitness in Sagamu, Ogun State.
Same design system throughout (colors, fonts, animations, layout) — only the content and
photos are specific to this business.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build && npm run start`.

> **Fonts note:** uses `next/font/google` (Sora, Space Grotesk, Inter), which downloads font
> files at build time from Google Fonts. Needs normal internet access — works automatically
> the first time you run `npm run dev` or `npm run build` on a machine with regular access.

## Email Setup (Contact Form & Newsletter)

Both forms are wired to real API routes using **Nodemailer with Gmail + an App Password** —
no third-party email service, no account to sign up for beyond Gmail itself.

1. `cp .env.local.example .env.local`
2. Turn on **2-Step Verification** on the Gmail account that should send/receive these
   emails (required before Google will issue App Passwords) — Google Account → Security.
3. Generate an App Password at **myaccount.google.com/apppasswords**. Google shows it as
   16 letters in 4 groups (e.g. `abcd efgh ijkl mnop`) — this is NOT your normal Gmail
   password, and it's the only time Google shows it to you.
4. In `.env.local`, set:
   ```
   EMAIL_USER=wallygbaba@gmail.com
   EMAIL_PASS=abcdefghijklmnop
   ```
   (paste the app password with or without spaces — both work)
5. Restart the dev server (`npm run dev`) — env vars only load on startup.
6. Submit the contact form — the email lands in the same `EMAIL_USER` inbox, with
   **Reply-To** set to whoever filled out the form, so replying goes straight to them.

Gmail's SMTP has a ~500-email/day sending limit on regular accounts — completely fine for
a contact form and newsletter signups, but worth knowing if this business ever scales up
its email volume significantly.

## Content

Everything text-based lives in `content/site.ts` — name, contact info, services, FAQ, etc.
Real photos are in `public/images/real/`.

## Still Needed From Coach WallyG (see accompanying message for full detail)

- **Pricing** — real numbers for training plans, equipment, and gym setup (currently framed
  as "contact for pricing" rather than invented figures)
- **Testimonials** — real client quotes (section currently shows an honest "coming soon" state)
- **Certifications** — any formal fitness certifications to replace the capability-marker
  strip on the About page
- **Achievements** — any competitions, awards, or press worth featuring
- **WhatsApp number** — the floating WhatsApp button currently uses the same number as the
  phone contact (`content/site.ts` → `site.contact.whatsapp`). If WhatsApp is on a different
  line, that's a one-line edit.
- **Real logo** — the favicon (`app/icon.svg`) is a placeholder "G" monogram in the brand
  colors. Swap in a real logo file once available.
