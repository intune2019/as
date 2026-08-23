"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const visibleCount = isMobile ? 2 : 6;
  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "CMO, Bay Valley Health",
      avatar: "https://i.pravatar.cc/150?img=1",
      content:
        "H.E.O.S gave our clinicians their time back. Charting and coordination that used to eat evenings now happens in the flow of care, with the AI drafting and our team approving.",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "VP Revenue Cycle, Northgate Clinics",
      avatar: "https://i.pravatar.cc/150?img=3",
      content:
        "Denials dropped and days-in-AR shrank within a quarter. The revenue-cycle agents scrub claims before they ever go out the door.",
      rating: 5,
    },
    {
      name: "Dr. Emma Thompson",
      role: "CMIO, Lakeside Medical Group",
      avatar: "https://i.pravatar.cc/150?img=5",
      content:
        "Security and compliance were our first questions. The BAA, audit trails, and access controls checked every box our privacy office had.",
      rating: 5,
    },
    {
      name: "Robert Taylor",
      role: "CFO, Meridian Health System",
      avatar: "https://i.pravatar.cc/150?img=15",
      content:
        "For the first time, clinical and financial data live in one place. Our leadership finally sees the whole picture in real time.",
      rating: 5,
    },
    {
      name: "Maria Garcia",
      role: "Director of Operations, StreamlineCare",
      avatar: "https://i.pravatar.cc/150?img=17",
      content:
        "Implementation was faster than anything we've done. The team had us live across three sites without disrupting patient care.",
      rating: 5,
    },
    {
      name: "Dr. Kevin Lee",
      role: "Founder, NextGen Primary Care",
      avatar: "https://i.pravatar.cc/150?img=19",
      content:
        "The patient experience layer is what sold our board — scheduling, messaging, and follow-ups that patients actually use.",
      rating: 5,
    },
    {
      name: "Sophie Anderson",
      role: "Chief Nursing Officer, InnovateHealth",
      avatar: "https://i.pravatar.cc/150?img=21",
      content:
        "Care coordination used to live in spreadsheets and sticky notes. Now it's one intelligent worklist the whole team trusts.",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "Director of IT, TechBridge Hospitals",
      avatar: "https://i.pravatar.cc/150?img=23",
      content:
        "It connected to our Epic instance over FHIR without a rip-and-replace. That alone made the decision easy.",
      rating: 5,
    },
    {
      name: "Dr. Elena Petrov",
      role: "CEO, GrowthMetrics Health",
      avatar: "https://i.pravatar.cc/150?img=25",
      content:
        "H.E.O.S scaled with us from a single clinic to a regional network without ever slowing down.",
      rating: 5,
    },
    {
      name: "Michael Chang",
      role: "Head of Population Health, DataDriven Care",
      avatar: "https://i.pravatar.cc/150?img=27",
      content:
        "Real-time analytics across every site turned population health from a quarterly report into a daily practice.",
      rating: 5,
    },
  ];

  const StarIcon = () => (
    <svg
      className="h-3.5 w-3.5 text-yellow-500 sm:h-4 sm:w-4"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);

    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);

    return () => {
      mediaQuery.removeEventListener("change", updateIsMobile);
    };
  }, []);

  return (
    <section id="testimonials" className="px-3 py-16 sm:px-4 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 flex flex-col gap-3 text-center sm:mb-20"
        >
          <h2 className="text-xl font-semibold sm:text-2xl bg-linear-to-b from-foreground to-muted-foreground text-transparent bg-clip-text">
            Trusted by care teams
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground text-center">
            Clinical, financial, and operations leaders run on H.E.O.S.
          </p>
        </motion.div>

        <div className="relative">
          <div className="columns-2 gap-3 space-y-3 sm:gap-8 sm:space-y-8 md:columns-2 lg:columns-3">
            {(showAll ? testimonials : testimonials.slice(0, visibleCount)).map(
              (testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                  className="mb-3 break-inside-avoid sm:mb-8"
                >
                  <div className="rounded-lg border border-border bg-card p-3 transition-colors duration-300 sm:rounded-xl sm:p-6">
                    <div className="mb-2 flex sm:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} />
                      ))}
                    </div>

                    <p className="mb-4 text-xs leading-snug text-muted-foreground sm:mb-6 sm:text-sm sm:leading-relaxed">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-linear-to-br from-primary/20 to-primary/10 text-xs font-medium sm:h-10 sm:w-10 sm:text-sm">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <h4 className="truncate text-xs font-semibold sm:text-sm">
                          {testimonial.name}
                        </h4>
                        <p className="truncate text-[10px] leading-tight text-muted-foreground sm:text-xs">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ),
            )}
          </div>

          {!showAll && testimonials.length > visibleCount && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background via-background/90 to-transparent" />
          )}
        </div>

        {!showAll && testimonials.length > visibleCount && (
          <div className="mt-4 flex justify-center">
            <Button variant="ghost" onClick={() => setShowAll(true)}>
              Show more
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
