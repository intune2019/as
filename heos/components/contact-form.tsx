"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircledIcon } from "@radix-ui/react-icons";

const inputClass =
  "w-full rounded-lg border border-border bg-card/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-card/60 p-10 text-center">
        <CheckCircledIcon className="h-10 w-10 text-primary" />
        <h3 className="text-lg font-semibold">Thanks — we&apos;ll be in touch</h3>
        <p className="text-sm text-muted-foreground">
          A member of our team will reach out to schedule your H.E.O.S
          walkthrough. This is a demo form and does not send data anywhere.
        </p>
      </div>
    );
  }

  return (
    <motion.form
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="mx-auto grid max-w-2xl gap-4 rounded-2xl border border-border bg-card/40 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <input id="name" name="name" required className={inputClass} placeholder="Jane Doe" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="jane@healthsystem.org"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="org" className="text-sm font-medium">
            Organization
          </label>
          <input id="org" name="org" className={inputClass} placeholder="Meridian Health" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="role" className="text-sm font-medium">
            Role
          </label>
          <input id="role" name="role" className={inputClass} placeholder="CMIO" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          What are you hoping to solve?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="Tell us about your clinical, financial, or patient-experience goals…"
        />
      </div>
      <Button type="submit" size="lg" className="w-full sm:w-fit">
        Request a demo
      </Button>
    </motion.form>
  );
}
