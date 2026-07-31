"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { site, footer } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon, TikTokIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

const socialLinks = [
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "TikTok", href: site.social.tiktok, icon: TikTokIcon },
  { label: "LinkedIn", href: site.social.linkedin, icon: LinkedinIcon },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative border-t border-line bg-surface">
      <Container className="py-16 md:py-20">
        <Reveal>
          <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-line pb-14 md:flex-row md:items-end">
            <div className="max-w-md">
              <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">{footer.closingCta}</h3>
            </div>
            <Button href="/contact" size="lg">
              Book Free Consultation
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
              {site.shortBrand}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{footer.brandStatement}</p>
            <ul className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent-green hover:text-accent-green"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-muted-2">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-muted-2">Services</h4>
            <ul className="mt-5 space-y-3">
              {footer.programLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-muted-2">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>{site.location.studio}</li>
              <li>
                <a href={`tel:${site.contact.phone}`} className="hover:text-foreground">
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="hover:text-foreground">
                  {site.contact.email}
                </a>
              </li>
            </ul>
            <h4 className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-muted-2">Hours</h4>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h4 className="font-heading text-sm font-semibold text-foreground">Stay in the loop</h4>
              <p className="mt-1 text-sm text-muted">Training tips and updates. No spam, unsubscribe anytime.</p>
            </div>
            <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-2">
              <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="footer-company">Company</label>
                <input
                  id="footer-company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full rounded-full border border-line bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-2 focus:border-accent-green focus:outline-none"
                />
                <Button type="submit" size="md" className="shrink-0 px-5" disabled={status === "submitting"}>
                  {status === "success" ? "Subscribed" : status === "submitting" ? "..." : "Subscribe"}
                </Button>
              </div>
              {status === "error" && <p className="text-xs text-accent-orange">Something went wrong — please try again.</p>}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
          <p className="text-xs text-muted-2">
            © {new Date().getFullYear()} {site.brand}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footer.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-muted-2 hover:text-foreground">
                {link.label}
              </Link>
            ))}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent-green hover:text-accent-green"
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
