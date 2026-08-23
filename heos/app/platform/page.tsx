import type { Metadata } from "next";
import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { CTASection, TrustedBy } from "@/components/sections";
import { PlatformFeatures, PlatformSecurity } from "@/components/heos-content";
import Stats from "@/components/stats";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The H.E.O.S platform: clinical workflows, revenue-cycle automation, care coordination, analytics, and AI agents on one interoperable, HIPAA-ready system.",
};

export default function PlatformPage() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="ONE PLATFORM \ EVERY FUNCTION"
        titleTop="One platform for"
        titleBottom="all of care"
        description="Clinical, financial, and patient-experience modules on a single, intelligent foundation — turn on what you need and add the rest as you grow."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "See solutions", href: "/solutions" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <PlatformFeatures />
        <TrustedBy />
        <PlatformSecurity />
        <Stats />
        <CTASection secondary={{ label: "View pricing", href: "/pricing" }} />
        <Footer />
      </div>
    </main>
  );
}
