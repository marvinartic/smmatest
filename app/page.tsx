import { Hero } from "@/components/hero";
import { LogoSection } from "@/components/logo-section";
import { FeaturedWork } from "@/components/featured-work"; 
import { ProblemSection } from "@/components/problem-section";
import { SolutionSection } from "@/components/solution-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FeaturesSection } from "@/components/features-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";


export default function Home() {
  return (
    <>
      {/* Lignes verticales de marge (Gardées de ton code) */}
      <div className="pointer-events-none fixed inset-0 z-50">
        <div className="mx-auto h-full max-w-7xl">
          <div className="relative h-full">
            <div className="absolute left-0 top-0 h-full w-px bg-zinc-700/5" /> {/* J'ai mis /5 au lieu de /30 pour que ce soit discret sur fond blanc */}
            <div className="absolute right-0 top-0 h-full w-px bg-zinc-700/5" />
          </div>
        </div>
      </div>

      <main className="bg-white">
        <Hero />
        <LogoSection />
        
        {/* FeaturedWork est maintenant ICI, avant le Problème */}
        <FeaturedWork />

        <ProblemSection />
        <SolutionSection />
        <FeaturesSection/>
        <TestimonialsSection />
        <CtaSection />
      </main>

      <Footer />
    </>
  );
}