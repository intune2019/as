import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { TrustedBy, CTASection } from "@/components/sections";
import { HomeFeatures } from "@/components/heos-content";
import Stats from "@/components/stats";
import Testimonials from "@/components/testimonials";
import Pricing from "@/components/pricing";
import Faq from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="CLINICAL \ FINANCIAL \ PATIENT EXPERIENCE"
        titleTop="The Healthcare"
        titleBottom="Operating System"
        description="H.E.O.S unifies clinical, financial, and patient experience into one intelligent, autonomous platform."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/platform" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <TrustedBy />
        <HomeFeatures />
        <Stats />
        <Testimonials />
        <Pricing />
        <Faq />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
