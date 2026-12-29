"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

export default function FamilyAndClosingSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f4efe7] via-[#f8f3eb] to-[#ede5da] px-5 pb-24 pt-10 text-center">
      {/* Hormat Kami & Turut Mengundang */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-sm rounded-3xl border border-cream-300/80 bg-white/75 p-6 shadow-sm backdrop-blur-sm"
      >
        <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-sage-700">
          HORMAT KAMI
        </p>

        <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
          <div className="rounded-2xl bg-cream-50/90 p-3.5">
            <p className="font-serif font-semibold text-mauve-700">
              Keluarga Wanita
            </p>
            <div className="mt-1.5 space-y-0.5 text-taupe-700">
              {WEDDING_DATA.respects.brideFamily.map((person) => (
                <p key={person}>{person}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-cream-50/90 p-3.5">
            <p className="font-serif font-semibold text-sage-700">
              Keluarga Pria
            </p>
            <div className="mt-1.5 space-y-0.5 text-taupe-700">
              {WEDDING_DATA.respects.groomFamily.map((person) => (
                <p key={person}>{person}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Turut Mengundang */}
        <div className="mt-6 border-t border-cream-300/70 pt-5">
          <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-mauve-700">
            TURUT MENGUNDANG
          </p>
          <ul className="mt-3 space-y-1.5 text-left text-xs text-taupe-700">
            {WEDDING_DATA.turutMengundang.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between rounded-lg bg-cream-50/70 px-3 py-1.5"
              >
                <span>{item.name}</span>
                <span className="font-serif text-[11px] italic text-taupe-600">
                  ({item.role})
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-serif text-xs italic text-taupe-600">
            — {WEDDING_DATA.turutMengundangNote} —
          </p>
        </div>
      </motion.div>

      {/* Closing Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto mt-10 max-w-sm"
      >
        <img
          src="/images/taj-mahal-isolated.png"
          alt=""
          aria-hidden="true"
          className="mx-auto w-56 opacity-75 drop-shadow-sm"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 72%, transparent 100%)",
          }}
        />

        <p className="mt-3 text-xs leading-relaxed text-taupe-700">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
          kedua mempelai.
        </p>
        <p className="mt-3 font-serif text-sm italic text-sage-700">
          Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>

        <p className="mt-5 font-script text-5xl text-taupe-800">
          {WEDDING_DATA.displayTitle}
        </p>
        <p className="mt-1 font-serif text-xs tracking-[0.25em] text-taupe-600">
          {WEDDING_DATA.events.dayDate}
        </p>
      </motion.div>
    </section>
  );
}
