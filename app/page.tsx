import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { WhyIntentFi } from "@/components/why-intentfi"
import { FeaturesSection } from "@/components/features-section"
import { ProtocolsSection } from "@/components/protocols-section"
import { StatsSection } from "@/components/stats-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div id="home">
          <HeroSection />
        </div>
        <StatsSection />
        <HowItWorks />
        <FeaturesSection />
        <div id="about">
          <WhyIntentFi />
        </div>
        <ProtocolsSection />
        <div id="contact">
          <CTASection />
        </div>
        <Footer />
      </main>
    </>
  )
}
