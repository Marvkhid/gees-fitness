import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseMe } from "@/components/sections/WhyChooseMe";
import { Programs } from "@/components/sections/Programs";
import { WorkoutPhilosophy } from "@/components/sections/WorkoutPhilosophy";
import { TransformationResults } from "@/components/sections/TransformationResults";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Gallery } from "@/components/sections/Gallery";
import { FAQ } from "@/components/sections/FAQ";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { ContactSection } from "@/components/sections/ContactSection";
import { PulseDivider } from "@/components/ui/PulseDivider";
import { Container } from "@/components/ui/Container";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutPreview />
        <Container>
          <PulseDivider />
        </Container>
        <WhyChooseMe />
        <Programs />
        <WorkoutPhilosophy />
        <TransformationResults />
        <Container>
          <PulseDivider />
        </Container>
        <Testimonials />
        <Pricing />
        <Gallery />
        <FAQ />
        <BlogPreview />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
