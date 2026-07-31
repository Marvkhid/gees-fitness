"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { contactInfo, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { EASE_SIGNATURE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  phone: string;
  goal: string;
  schedule: string;
  message: string;
  company: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  goal: contactInfo.goalOptions[0],
  schedule: contactInfo.scheduleOptions[0],
  message: "",
  company: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative bg-background py-24 md:py-32">
      <Container>
        {showHeading && <SectionHeading eyebrow={contactInfo.eyebrow} heading={contactInfo.heading} description={contactInfo.description} />}

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_SIGNATURE }}
                className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-accent-green/30 bg-surface p-10 text-center"
              >
                <CheckCircle2 className="text-accent-green" size={44} />
                <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Thanks for reaching out — expect a reply within one business day to schedule your free consultation.
                </p>
                <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full Name" htmlFor="name" error={errors.name}>
                    <input id="name" type="text" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass(!!errors.name)} placeholder="Your name" />
                  </Field>
                  <Field label="Email" htmlFor="email" error={errors.email}>
                    <input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass(!!errors.email)} placeholder="you@email.com" />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Phone (optional)" htmlFor="phone">
                    <input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass(false)} placeholder="0906 084 8319" />
                  </Field>
                  <Field label="What do you need?" htmlFor="goal">
                    <select id="goal" value={form.goal} onChange={(e) => update("goal", e.target.value)} className={inputClass(false)}>
                      {contactInfo.goalOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Preferred Schedule" htmlFor="schedule">
                  <select id="schedule" value={form.schedule} onChange={(e) => update("schedule", e.target.value)} className={inputClass(false)}>
                    {contactInfo.scheduleOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Message (optional)" htmlFor="message">
                  <textarea id="message" rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} className={cn(inputClass(false), "resize-none")} placeholder="Tell us a bit about what you're looking for..." />
                </Field>

                {status === "error" && <p className="text-sm text-accent-orange">Something went wrong — please try again in a moment.</p>}

                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "submitting"}>
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Book Free Consultation"
                  )}
                </Button>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-line">
                <iframe title="Studio location map" src={contactInfo.map.embedSrc} width="100%" height="220" loading="lazy" className="grayscale" style={{ border: 0 }} />
              </div>

              <div className="space-y-4 rounded-2xl border border-line bg-surface p-6">
                <ContactRow icon={MapPin} label={site.location.studio} />
                <ContactRow icon={Phone} label={site.contact.phoneDisplay} href={`tel:${site.contact.phone}`} />
                <ContactRow icon={Mail} label={site.contact.email} href={`mailto:${site.contact.email}`} />
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6">
                <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-muted-2">Hours</h4>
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
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-accent-orange">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-2 focus:outline-none",
    hasError ? "border-accent-orange" : "border-line focus:border-accent-green",
  );
}

function ContactRow({ icon: Icon, label, href }: { icon: typeof MapPin; label: string; href?: string }) {
  const content = (
    <span className="flex items-start gap-3 text-sm text-muted">
      <Icon size={16} className="mt-0.5 shrink-0 text-accent-green" />
      <span>{label}</span>
    </span>
  );
  return href ? (
    <a href={href} className="block transition-colors hover:text-foreground">
      {content}
    </a>
  ) : (
    content
  );
}
