import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PulseDivider } from "@/components/ui/PulseDivider";
import { about, credentials, expertiseTags, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.name} of ${site.brand} — training since 2018, offering physical and virtual coaching in ${site.location.full}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="relative overflow-hidden bg-background py-20 md:py-28">
          <Container>
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
              <Reveal>
                <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line">
                  <Image src={about.image.src} alt={about.image.alt} fill sizes="(max-width: 1024px) 100vw, 480px" priority className="object-cover object-top" />
                </div>
              </Reveal>
              <div>
                <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />
                <Reveal delay={0.1} className="mt-6 space-y-4">
                  <p className="text-base leading-relaxed text-muted md:text-lg">{about.bioLong}</p>
                </Reveal>
                <Reveal delay={0.2} className="mt-8">
                  <Button href="/contact">Book Free Consultation</Button>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        <Container>
          <PulseDivider />
        </Container>

        <section className="bg-background py-20 md:py-24">
          <Container>
            <SectionHeading eyebrow="What We Do" heading="Capabilities, not just a workout" />
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {credentials.map((cred) => (
                <Reveal key={cred.name}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-line bg-surface p-5">
                    <BadgeCheck size={20} className="mt-0.5 shrink-0 text-accent-green" />
                    <div>
                      <p className="font-heading text-sm font-semibold text-foreground">{cred.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{cred.issuer}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-surface py-20 md:py-28">
          <Container>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-line bg-background p-8">
                  <h3 className="font-heading text-lg font-semibold text-accent-green">Mission</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{about.mission}</p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="h-full rounded-2xl border border-line bg-background p-8">
                  <h3 className="font-heading text-lg font-semibold text-accent-green">Vision</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{about.vision}</p>
                </div>
              </Reveal>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {about.values.map((value) => (
                <Reveal key={value.title}>
                  <div className="h-full rounded-2xl border border-line bg-background p-7">
                    <h4 className="font-heading text-base font-semibold text-foreground">{value.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-background py-20 md:py-28">
          <Container>
            <SectionHeading eyebrow="Journey" heading="The story so far" />
            <div className="relative mt-14 space-y-10 border-l border-line pl-8 md:pl-10">
              {about.timeline.map((item) => (
                <Reveal key={item.year} className="relative">
                  <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-green md:-left-[calc(2.5rem+5px)]" />
                  <span className="font-heading text-sm font-semibold text-accent-green">{item.year}</span>
                  <h4 className="mt-1 font-heading text-lg font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{item.description}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-surface py-20 md:py-24">
          <Container>
            <SectionHeading eyebrow="Areas of Expertise" heading="What Gee's Fitness covers" description="Beyond the six core services, here's the full range Coach WallyG works across." />
            <div className="mt-10 flex flex-wrap gap-3">
              {expertiseTags.map((tag) => (
                <span key={tag} className="rounded-full border border-line bg-background px-5 py-2.5 text-sm text-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
