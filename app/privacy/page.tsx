import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-background pb-24 pt-32 md:pt-40">
        <Container className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold text-foreground md:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted">Last updated: July 2026</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted md:text-base">
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Information We Collect</h2>
              <p className="mt-3">
                When you submit your form on this site, we collect the information you provide directly — your
                name, email address, phone number, and any message you include. We do not collect payment information
                through this website.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">How We Use Your Information</h2>
              <p className="mt-3">
                Information submitted through this site is used solely to respond to your inquiry and — if you opt in
                — send occasional updates by email. We do not sell or share your information with third parties for
                marketing purposes.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Your Rights</h2>
              <p className="mt-3">
                You may request access to, correction of, or deletion of any personal information you&apos;ve submitted
                by contacting {site.contact.email}.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Contact</h2>
              <p className="mt-3">
                Questions about this policy can be sent to {site.contact.email} or {site.contact.phoneDisplay}.
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
