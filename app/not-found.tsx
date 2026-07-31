import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PulseDivider } from "@/components/ui/PulseDivider";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[80vh] items-center bg-background pt-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <span className="font-display text-7xl font-semibold text-accent-green md:text-8xl">404</span>
            <PulseDivider className="mx-auto my-8 max-w-xs" />
            <h1 className="font-display text-2xl font-semibold text-foreground md:text-3xl">
              Oops, just reach out to Wally instead. He&apos;ll be happy to help you out.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/">Back to Home</Button>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
