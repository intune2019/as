import type { Metadata } from "next";
import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { CTASection } from "@/components/sections";
import { CompanyValues } from "@/components/heos-content";
import Stats from "@/components/stats";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Company",
  description:
    "H.E.O.S is on a mission to unify healthcare on one intelligent operating system — patient-first, clinician-led, and built on trust.",
};

export default function CompanyPage() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="PATIENT-FIRST \ CLINICIAN-LED"
        titleTop="Unifying care,"
        titleBottom="one system at a time"
        description="We're building the operating system healthcare has been missing — so clinicians spend less time on software and more time with patients."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "See the platform", href: "/platform" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <CompanyValues />
        <Stats />
        <CTASection
          title="Join us in rebuilding healthcare's foundation"
          subtitle="Partner with H.E.O.S or bring the platform to your organization."
        />
        <Footer />
      </div>
    </main>
  );
}
