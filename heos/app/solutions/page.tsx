import type { Metadata } from "next";
import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { CTASection } from "@/components/sections";
import { SolutionsFeatures } from "@/components/heos-content";
import Stats from "@/components/stats";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "H.E.O.S for hospitals, clinics, payers, specialty groups, telehealth, and population health — one operating system configured for every care setting.",
};

export default function SolutionsPage() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="FOR EVERY CARE SETTING"
        titleTop="Solutions for"
        titleBottom="your organization"
        description="From single-site clinics to multi-state health systems and payers, H.E.O.S adapts to how you deliver and pay for care."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/platform" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <SolutionsFeatures />
        <Stats />
        <Testimonials />
        <CTASection secondary={{ label: "View pricing", href: "/pricing" }} />
        <Footer />
      </div>
    </main>
  );
}
