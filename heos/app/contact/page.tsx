import type { Metadata } from "next";
import { HeroSection } from "@/components/ui/3d-hero-section-boxes";
import { SectionHeading } from "@/components/sections";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a demo of H.E.O.S — the Healthcare Operating System. See the platform on your own clinical and revenue-cycle workflows.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col min-h-dvh">
      <HeroSection
        eyebrow="LET'S TALK"
        titleTop="Request a"
        titleBottom="demo"
        description="See H.E.O.S on your own workflows. Tell us a little about your organization and our team will reach out."
        primary={{ label: "Jump to the form", href: "/contact#form" }}
        secondary={{ label: "Explore the platform", href: "/platform" }}
      />
      <div className="bg-black relative z-10" style={{ marginTop: "-10vh" }}>
        <section id="form" className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="Contact"
            title="Book your walkthrough"
            subtitle="A member of our clinical and revenue-cycle team will get in touch to schedule a personalized demo."
          />
          <ContactForm />
        </section>
        <Footer />
      </div>
    </main>
  );
}
