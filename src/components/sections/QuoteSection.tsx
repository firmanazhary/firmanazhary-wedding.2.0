"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

export default function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-gradient-to-b from-[#eef1eb] via-[#f9f5ef] to-[#f7f0e8] px-6 py-14 text-center"
    >
      {/* Subtle decorative floral corner */}
      <img
        src="/images/flower-cluster.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-6 w-36 rotate-12 opacity-30"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-sm"
      >
        <div className="mx-auto w-full max-w-[290px]">
          <img
            src="/images/arrum-calligraphy.png"
            alt="Bismillahirrahmanirrahim dan QS. Ar-Rum Ayat 21"
            className="mx-auto w-full object-contain mix-blend-multiply"
          />
        </div>

        <p className="mt-4 font-serif text-[15px] italic leading-relaxed text-taupe-700">
          {WEDDING_DATA.quote.translation}
        </p>
        <p className="mt-2 font-serif text-xs font-semibold uppercase tracking-[0.22em] text-sage-700">
          — {WEDDING_DATA.quote.surah} —
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto mt-6 w-60"
        >
          <img
            src="/images/couple-red-roses.png"
            alt="Ilustrasi Mempelai"
            className="mx-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(84,74,68,0.14)]"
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
