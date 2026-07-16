import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { TopBanner } from "@/components/site/TopBanner";
import { SiteNavbar } from "@/components/site/SiteNavbar";
import { Hero } from "@/components/site/Hero";
import { FeaturedEvents } from "@/components/site/FeaturedEvents";
import { MarketplacePreview } from "@/components/site/MarketplacePreview";
import { WhyDifferent } from "@/components/site/WhyDifferent";
import { HowItWorks } from "@/components/site/HowItWorks";
import { WhyTokenized } from "@/components/site/WhyTokenized";
import { Testimonials } from "@/components/site/Testimonials";
import { BlockchainSecurity } from "@/components/site/BlockchainSecurity";
import { SiteFAQ } from "@/components/site/SiteFAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { SiteFooter } from "@/components/site/SiteFooter";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <TopBanner />
      <SiteNavbar />
      <main className="relative">
        <Hero />
        <FeaturedEvents />
        <MarketplacePreview />
        <WhyDifferent />
        <HowItWorks />
        <WhyTokenized />
        <Testimonials />
        <BlockchainSecurity />
        <SiteFAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}
