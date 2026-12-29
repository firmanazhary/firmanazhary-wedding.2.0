"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";
import FloatingPetals from "./FloatingPetals";
import AnimatedBirds from "./AnimatedBirds";

interface DesktopLeftPanelProps {
  isOpened: boolean;
}

export default function DesktopLeftPanel({ isOpened }: DesktopLeftPanelProps) {
  return (
    <aside className="relative hidden h-screen flex-1 overflow-hidden bg-[#dce7ee] lg:block">
      {/* Soft full-bleed ambient watercolor extension behind main illustration */}
      <img
        src="/images/couple-garden.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-xl"
      />

      {/* Pastel atmospheric wash matching watercolor sky & meadow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(212,230,242,0.55) 0%, rgba(238,243,238,0.28) 52%, rgba(219,227,204,0.65) 100%)",
        }}
      />

      {/* Centered crisp couple watercolor artwork with soft feathered edges */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ scale: 1.04, opacity: 0.92 }}
        animate={
          isOpened
            ? { scale: 1, opacity: 1 }
            : { scale: 1.03, opacity: 0.95 }
        }
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative h-full w-full max-w-[920px]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 84% 94% at 50% 50%, #000 66%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 84% 94% at 50% 50%, #000 66%, transparent 100%)",
          }}
        >
          <img
            src="/images/couple-garden.jpg"
            alt={`Ilustrasi ${WEDDING_DATA.displayTitle}`}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </motion.div>

      {/* Top-corner soft botanical accent matching overhanging wisteria aesthetic */}
      <motion.img
        src="/images/tree-left.png"
        alt=""
        aria-hidden="true"
        className="animate-wind-sway pointer-events-none absolute -left-8 -top-6 z-10 w-64 opacity-75 mix-blend-multiply"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.72 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />

      <FloatingPetals active={true} count={6} />
      <AnimatedBirds active={isOpened} variant="desktop" />

      {/* Bottom warm veil for crisp typography readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-80"
        style={{
          background:
            "linear-gradient(to top, rgba(42,34,30,0.70) 0%, rgba(56,46,40,0.38) 54%, transparent 100%)",
        }}
      />

      {/* Centered-lower Couple Typography mirroring reference photo */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-8 text-center text-white"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2 }}
      >
        <p className="font-serif text-xs uppercase tracking-[0.38em] text-cream-50/95 drop-shadow">
          THE WEDDING OF
        </p>
        <h1 className="mt-2 font-script text-6xl leading-tight text-white drop-shadow-[0_3px_14px_rgba(38,30,26,0.45)] xl:text-7xl">
          {WEDDING_DATA.displayTitle}
        </h1>
        <p className="mt-2 font-serif text-base tracking-[0.32em] text-cream-50/95 drop-shadow">
          {WEDDING_DATA.shortDate}
        </p>
      </motion.div>
    </aside>
  );
}
