"use client";

import React, { useEffect, useRef } from "react";
import Spline from "@splinetool/react-spline";
import Link from "next/link";

const DEFAULT_SCENE = "https://prod.spline.design/dJqTIQ-tE3ULUPMi/scene.splinecode";

function HeroSplineBackground({ scene }: { scene: string }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        pointerEvents: "auto",
        overflow: "hidden",
      }}
    >
      <Spline
        style={{
          width: "100%",
          height: "100vh",
          pointerEvents: "auto",
        }}
        scene={scene}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          background: `
            linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent 30%, transparent 70%, rgba(0, 0, 0, 0.8)),
            linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.9))
          `,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export interface HeroCta {
  label: string;
  href: string;
}

export interface HeroSectionProps {
  /** Spline scene URL. Defaults to the "boxes" scene. */
  scene?: string;
  /** Small tag line rendered above the title, e.g. "CLINICAL \ FINANCIAL \ EXPERIENCE". */
  eyebrow?: string;
  /** First line of the headline. */
  titleTop?: string;
  /** Second line of the headline (rendered bold on its own line). */
  titleBottom?: string;
  /** Supporting paragraph shown in the right column. */
  description?: string;
  /** Primary (outline) call to action. */
  primary?: HeroCta;
  /** Secondary (solid) call to action. */
  secondary?: HeroCta;
}

function HeroContent({
  eyebrow = "CLINICAL \\ FINANCIAL \\ PATIENT EXPERIENCE",
  titleTop = "The Healthcare",
  titleBottom = "Operating System",
  description = "H.E.O.S unifies clinical, financial, and patient experience into one intelligent, autonomous platform.",
  primary = { label: "Request a demo", href: "/contact" },
  secondary = { label: "Explore the platform", href: "/platform" },
}: HeroSectionProps) {
  return (
    <div className="text-white px-4 max-w-screen-xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start lg:items-center py-16">
      <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight tracking-wide">
          {titleTop}
          <br />
          {titleBottom}
        </h1>
        <div className="text-sm text-gray-300 opacity-90 mt-4">{eyebrow}</div>
      </div>
      <div className="w-full lg:w-1/2 pl-0 lg:pl-8 flex flex-col items-start">
        <p className="text-base sm:text-lg opacity-80 mb-6 max-w-md">{description}</p>
        <div className="flex pointer-events-auto flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-3">
          <Link
            href={primary.href}
            className="border border-white text-white font-semibold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-2xl transition duration-300 w-full sm:w-auto hover:bg-white hover:text-black text-center"
          >
            {primary.label}
          </Link>
          <Link
            href={secondary.href}
            className="pointer-events-auto bg-white text-black font-semibold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-2xl transition duration-300 hover:scale-105 flex items-center justify-center w-full sm:w-auto"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-cyan-400"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 4C11.4477 4 11 4.44772 11 5V11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H11V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V13H19C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11H13V5C13 4.44772 12.5523 4 12 4Z"
                fill="currentColor"
              />
            </svg>
            {secondary.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-screen 3D hero with a Spline background and an overlaid, scroll-fading
 * content block. Global navigation lives in the app layout, so this component
 * intentionally omits its own navbar. Pass props to customize per page.
 */
export function HeroSection(props: HeroSectionProps) {
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroContentRef.current) {
        requestAnimationFrame(() => {
          const scrollPosition = window.pageYOffset;
          const maxScroll = 400;
          const opacity = 1 - Math.min(scrollPosition / maxScroll, 1);
          if (heroContentRef.current) {
            heroContentRef.current.style.opacity = opacity.toString();
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      <div className="relative min-h-screen">
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <HeroSplineBackground scene={props.scene ?? DEFAULT_SCENE} />
        </div>
        <div
          ref={heroContentRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <HeroContent {...props} />
        </div>
      </div>
    </div>
  );
}

export { HeroSplineBackground };
