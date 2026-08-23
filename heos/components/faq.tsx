"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export default function Faq() {
  const accordionItems = [
    {
      title: "Is H.E.O.S HIPAA compliant?",
      content: (
        <div className="text-muted-foreground">
          Yes. H.E.O.S is built for regulated healthcare environments with
          encryption in transit and at rest, granular audit logging, role-based
          access control, and a signed Business Associate Agreement (BAA) for
          every customer.
        </div>
      ),
    },
    {
      title: "Does it integrate with our existing EHR?",
      content: (
        <div className="text-muted-foreground">
          H.E.O.S connects to major EHRs and clearinghouses over HL7 and FHIR,
          including Epic, Oracle Health, athenahealth, and MEDITECH, so it works
          alongside the systems you already run.
        </div>
      ),
    },
    {
      title: "What does the AI actually automate?",
      content: (
        <div className="text-muted-foreground">
          Autonomous agents handle the repetitive work around care — eligibility
          checks, prior-authorization drafting, coding suggestions, claim
          scrubbing, and care-coordination follow-ups — always with a clinician
          or biller in the loop for review.
        </div>
      ),
    },
    {
      title: "How long does implementation take?",
      content: (
        <div className="text-muted-foreground">
          A single-site clinic is typically live in a few weeks. Multi-site
          health systems run a phased rollout with a dedicated implementation
          team and success manager.
        </div>
      ),
    },
  ];

  return (
    <motion.section
      initial={{ y: 20, opacity: 0 }}
      whileInView={{
        y: 0,
        opacity: 1,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.5, type: "spring", bounce: 0 }}
      className="relative w-full max-w-(--breakpoint-xl) mx-auto px-4 py-28 gap-5 md:px-8 flex flex-col justify-center items-center"
    >
      <div className="flex flex-col gap-3 justify-center items-center">
        <h4 className="text-2xl font-bold sm:text-3xl bg-linear-to-b from-foreground to-muted-foreground text-transparent bg-clip-text">
          FAQ
        </h4>
        <p className="max-w-xl text-muted-foreground text-center">
          Here are some of our frequently asked questions.
        </p>
      </div>
      <div className="flex w-full max-w-lg">
        <Accordion type="multiple" className="w-full">
          {accordionItems.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="text-muted-foreground"
            >
              <AccordionTrigger className="text-left">
                {item.title}
              </AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
}
