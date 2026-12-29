"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionOrnaments, WeddingDivider } from "../SectionOrnaments";

export default function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-gradient-to-b from-[#eef1eb] via-[#f9f5ef] to-[#f7f0e8] px-6 py-16 text-center"
    >
      {/* Subtle watercolor garden mist behind quote */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)",
        }}
      >
        <img
          src="/images/wisteria-garden.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Moving trees, bottom flowers, gliding birds, petals & butterfly */}
      <SectionOrnaments
        showTrees={true}
        showBottomFlowers={true}
        showBirds={true}
        showPetals={true}
        butterflyPos="top-right"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-sm"
      >
        <div className="rounded-3xl border border-white/85 bg-cream-50/90 px-5 py-6 shadow-sm backdrop-blur-sm">
          <div className="mx-auto w-full max-w-[270px]">
            <img
              src="/images/arrum-calligraphy.png"
              alt="Bismillahirrahmanirrahim dan QS. Ar-Rum Ayat 21"
              className="mx-auto w-full object-contain mix-blend-multiply"
            />
          </div>

          <WeddingDivider />

          <p className="font-serif text-[15px] italic leading-relaxed text-[#473D37]">
            {WEDDING_DATA.quote.translation}
          </p>
          <p className="mt-2 font-serif text-xs font-semibold uppercase tracking-[0.22em] text-sage-700">
            — {WEDDING_DATA.quote.surah} —
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, delay: 0.15 }}
          className="relative mx-auto mt-6 w-60"
        >
          <img
            src="/images/couple-red-roses.png"
            alt="Ilustrasi Mempelai"
            className="animate-float-slow mx-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(84,74,68,0.16)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
