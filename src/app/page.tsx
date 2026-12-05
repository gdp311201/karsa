import { Navbar } from "@/components/karsa/landing/navbar";
import { Hero } from "@/components/karsa/landing/hero";
import { Beliefs } from "@/components/karsa/landing/beliefs";
import { Process } from "@/components/karsa/landing/process";
import { AISpotlight } from "@/components/karsa/landing/ai-spotlight";
import { Packages } from "@/components/karsa/landing/packages";
import { DesignCollection } from "@/components/karsa/landing/design-collection";
import { Testimonials } from "@/components/karsa/landing/testimonials";
import { FAQ } from "@/components/karsa/landing/faq";
import { FinalCTA } from "@/components/karsa/landing/final-cta";
import { Footer } from "@/components/karsa/landing/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--cream)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Beliefs />
        <Process />
        <AISpotlight />
        <Packages />
        <DesignCollection />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
