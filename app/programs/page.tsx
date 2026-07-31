import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { programs, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore ${site.brand}'s services — physical and virtual training, beginners boxing, equipment sales, and home or commercial gym setup in ${site.location.full}.`,
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="bg-background py-20 md:py-28">
          <Container>
            <SectionHeading
              eyebrow="Services"
              heading="Six services, one goal"
              description="Training, equipment, and gym setup — everything you need to get fit, from your first session to a fully built-out gym."
            />
          </Container>
        </section>

        <div className="space-y-20 bg-background pb-20 md:space-y-28 md:pb-28">
          {programs.map((program, i) => (
            <section key={program.slug} id={program.slug} className="scroll-mt-24">
              <Container>
                <div className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <Reveal>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line">
                      <Image src={program.image.src} alt={program.image.alt} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
                    </div>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <span className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-accent-green">
                      Service {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">{program.title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{program.description}</p>
                    <ul className="mt-6 space-y-3">
                      {program.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-sm text-muted md:text-base">
                          <Check size={16} className="mt-1 shrink-0 text-accent-green" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <Button href="/contact" className="mt-8">
                      Book Free Consultation
                    </Button>
                  </Reveal>
                </div>
              </Container>
            </section>
          ))}
        </div>

        <section className="bg-surface py-20 md:py-24">
          <Container>
            <div className="flex flex-col items-center gap-6 rounded-2xl border border-line bg-background p-10 text-center md:p-16">
              <h2 className="max-w-xl font-display text-2xl font-semibold text-foreground md:text-3xl">
                Not sure which service fits? Let&apos;s figure it out together.
              </h2>
              <Button href="/contact" size="lg">
                Book Free Consultation
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
