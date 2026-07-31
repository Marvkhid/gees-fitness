import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-background pb-24 pt-32 md:pt-40">
        <Container className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold text-foreground md:text-4xl">Terms & Conditions</h1>
          <p className="mt-3 text-sm text-muted">Last updated: July 2026</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted md:text-base">
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Our Services</h2>
              <p className="mt-3">
                {site.brand} provides physical and virtual fitness training, beginners boxing instruction, gym
                equipment sales, and home or commercial gym setup services as described on this website.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Health & Safety Acknowledgment</h2>
              <p className="mt-3">
                Clients are responsible for disclosing relevant medical history and any known injuries or health
                conditions prior to beginning a training program. It&apos;s recommended that clients consult a
                physician before starting any new exercise program.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Equipment & Gym Setup Orders</h2>
              <p className="mt-3">
                Pricing for equipment sales and gym setup projects is provided on a per-order or per-project basis
                following a consultation. Terms of payment and delivery will be confirmed directly at the time of
                order.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Limitation of Liability</h2>
              <p className="mt-3">
                Physical training carries inherent risk. By participating in coaching services, clients assume
                responsibility for exercising within their own physical limits and following provided guidance as
                instructed.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-lg font-semibold text-foreground">Contact</h2>
              <p className="mt-3">Questions about these terms can be sent to {site.contact.email}.</p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
