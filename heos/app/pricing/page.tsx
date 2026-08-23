import type { Metadata } from "next";
import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { CTASection } from "@/components/sections";
import Pricing from "@/components/pricing";
import Faq from "@/components/faq";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, scalable pricing for H.E.O.S — from single-site clinics to enterprise health systems and payers.",
};

export default function PricingPage() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="SIMPLE \ SCALABLE PRICING"
        titleTop="Pricing that"
        titleBottom="scales with care"
        description="Start with the modules you need today and expand across sites and settings — no rip-and-replace, ever."
        primary={{ label: "Talk to sales", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/platform" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <Pricing />
        <Faq />
        <CTASection
          title="Not sure which plan fits?"
          subtitle="Tell us about your organization and we'll map H.E.O.S to your clinical and financial goals."
        />
        <Footer />
      </div>
    </main>
  );
}
