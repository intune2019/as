"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mx-auto mb-12 flex max-w-2xl flex-col gap-3 text-center sm:mb-16 ${className}`}
    >
      {eyebrow && (
        <span className="mx-auto w-fit rounded-full border border-border bg-card px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto max-w-xl text-muted-foreground text-balance">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureGrid({
  eyebrow,
  title,
  subtitle,
  features,
  columns = 3,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3;
}) {
  const cols = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 md:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className={`grid gap-4 sm:gap-6 ${cols}`}>
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group rounded-2xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function TrustedBy() {
  const partners = [
    "Epic",
    "Oracle Health",
    "athenahealth",
    "MEDITECH",
    "Cerner",
    "Availity",
  ];
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <p className="mb-8 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Interoperable with the systems you already run
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        {partners.map((name) => (
          <span
            key={name}
            className="text-lg font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}

export function CTASection({
  title = "See H.E.O.S in your environment",
  subtitle = "Book a walkthrough with our clinical and revenue-cycle team and see the platform on your own workflows.",
  primary = { label: "Request a demo", href: "/contact" },
  secondary,
}: {
  title?: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card/60 px-6 py-14 text-center sm:px-12"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-[90px]" />
        <h2 className="relative mx-auto max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
          {subtitle}
        </p>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={primary.href}>{primary.label}</Link>
          </Button>
          {secondary && (
            <Button asChild size="lg" variant="outline">
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
