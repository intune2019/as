"use client";

import {
  Stethoscope,
  Wallet,
  HeartPulse,
  Bot,
  Plug,
  ShieldCheck,
  Building2,
  Users,
  Activity,
  LineChart,
  Network,
  Lock,
  CalendarCheck,
  MessageSquare,
  Boxes,
  FileText,
  Gauge,
  Landmark,
} from "lucide-react";
import { FeatureGrid, type Feature } from "@/components/sections";

const homeFeatures: Feature[] = [
  {
    icon: Stethoscope,
    title: "Clinical workflows",
    description:
      "Documentation, orders, and care plans in one place — designed with clinicians to fit the way care actually happens.",
  },
  {
    icon: Wallet,
    title: "Revenue cycle",
    description:
      "Eligibility, coding, claims, and collections automated end to end so revenue stops leaking between systems.",
  },
  {
    icon: HeartPulse,
    title: "Patient experience",
    description:
      "Scheduling, intake, messaging, and follow-up in a portal patients actually want to use.",
  },
  {
    icon: Bot,
    title: "Autonomous AI agents",
    description:
      "Agents handle the busywork around care — always with a clinician or biller in the loop to review and approve.",
  },
  {
    icon: Plug,
    title: "Interoperability",
    description:
      "HL7 and FHIR connections to your EHR and clearinghouse — H.E.O.S works with what you already run.",
  },
  {
    icon: ShieldCheck,
    title: "Security & compliance",
    description:
      "HIPAA-ready by design with a signed BAA, granular access control, and full audit logging on every action.",
  },
];

export function HomeFeatures() {
  return (
    <FeatureGrid
      eyebrow="One platform"
      title="The operating system for care"
      subtitle="Clinical, financial, and patient experience unified on a single intelligent platform."
      features={homeFeatures}
    />
  );
}

const platformFeatures: Feature[] = [
  {
    icon: FileText,
    title: "Clinical documentation",
    description:
      "Ambient and AI-assisted notes, orders, and structured care plans that write back to your EHR.",
  },
  {
    icon: CalendarCheck,
    title: "Scheduling & access",
    description:
      "Smart scheduling, waitlists, and intake that keep clinicians full and patients seen sooner.",
  },
  {
    icon: Wallet,
    title: "Revenue-cycle automation",
    description:
      "Automated eligibility, prior auth, coding, and claim scrubbing to cut denials and days in AR.",
  },
  {
    icon: Network,
    title: "Care coordination",
    description:
      "One intelligent worklist across teams, sites, and settings — no more spreadsheets and sticky notes.",
  },
  {
    icon: LineChart,
    title: "Analytics & reporting",
    description:
      "Clinical, financial, and operational metrics in real time, from the bedside to the boardroom.",
  },
  {
    icon: Bot,
    title: "AI agents & automations",
    description:
      "Build autonomous workflows on top of your data with humans always in control of the outcome.",
  },
];

export function PlatformFeatures() {
  return (
    <FeatureGrid
      eyebrow="Platform"
      title="Every function, one system"
      subtitle="Modular by design — turn on what you need and add the rest as you grow."
      features={platformFeatures}
    />
  );
}

const platformSecurity: Feature[] = [
  {
    icon: ShieldCheck,
    title: "HIPAA & BAA",
    description:
      "Built for regulated environments with a Business Associate Agreement for every customer.",
  },
  {
    icon: Lock,
    title: "Encryption & access control",
    description:
      "Encryption in transit and at rest, SSO, and role-based access down to the field level.",
  },
  {
    icon: Gauge,
    title: "Audit & observability",
    description:
      "Immutable audit trails and real-time monitoring on every record and every agent action.",
  },
];

export function PlatformSecurity() {
  return (
    <FeatureGrid
      eyebrow="Trust"
      title="Security is the foundation"
      subtitle="Compliance and privacy engineered into the platform, not bolted on."
      features={platformSecurity}
      columns={3}
    />
  );
}

const solutionsFeatures: Feature[] = [
  {
    icon: Building2,
    title: "Hospitals & health systems",
    description:
      "Unify clinical and financial operations across every site on one platform and one source of truth.",
  },
  {
    icon: Stethoscope,
    title: "Ambulatory & clinics",
    description:
      "Run a busy practice with less admin — scheduling, documentation, and billing in one flow.",
  },
  {
    icon: Landmark,
    title: "Payers",
    description:
      "Streamline authorizations, claims, and member experience with shared, real-time data.",
  },
  {
    icon: Activity,
    title: "Specialty groups",
    description:
      "Configurable workflows and templates tuned to the way your specialty delivers care.",
  },
  {
    icon: MessageSquare,
    title: "Telehealth",
    description:
      "Virtual visits, messaging, and remote monitoring built into the same patient record.",
  },
  {
    icon: Users,
    title: "Population health",
    description:
      "Risk stratification and outreach that turn population health into a daily practice.",
  },
];

export function SolutionsFeatures() {
  return (
    <FeatureGrid
      eyebrow="Solutions"
      title="Built for every care setting"
      subtitle="One operating system, configured for how your organization delivers care."
      features={solutionsFeatures}
    />
  );
}

const companyValues: Feature[] = [
  {
    icon: HeartPulse,
    title: "Patient-first",
    description:
      "Every decision starts with a better experience and better outcomes for patients.",
  },
  {
    icon: Stethoscope,
    title: "Clinician-led",
    description:
      "Built with the people who deliver care, so the software gives time back instead of taking it.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & privacy",
    description:
      "We hold health data to the highest standard of security, transparency, and stewardship.",
  },
  {
    icon: Boxes,
    title: "Built to last",
    description:
      "An open, interoperable foundation designed to evolve with healthcare for decades.",
  },
];

export function CompanyValues() {
  return (
    <FeatureGrid
      eyebrow="Our values"
      title="Why we build H.E.O.S"
      subtitle="A healthcare operating system shaped by the people who use it."
      features={companyValues}
      columns={2}
    />
  );
}
