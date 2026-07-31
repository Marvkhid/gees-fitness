import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a free consultation with ${site.name} in ${site.location.full}, or get started with virtual coaching from anywhere.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="bg-background pb-4 pt-16 md:pt-20">
          <Container>
            <span className="mb-4 inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.2em] text-accent-green">
              <span className="h-px w-6 bg-accent-green" />
              Let&apos;s Talk
            </span>
            <h1 className="max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.1] text-foreground md:text-5xl">
              Your first consultation is free — and there&apos;s no pressure.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Tell us about your goals below, or reach out directly by phone or email. Expect a reply within one business day.
            </p>
          </Container>
        </section>
        <ContactSection showHeading={false} />
      </main>
      <Footer />
    </>
  );
}
