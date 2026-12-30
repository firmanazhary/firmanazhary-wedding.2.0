"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Heart, MessageCircle } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionOrnaments, WeddingDivider } from "../SectionOrnaments";

export default function FamilyAndClosingSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f4efe7] via-[#f8f3eb] to-[#ede5da] px-5 pb-32 pt-12 text-center">
      {/* Soft swan pond & wisteria glow near footer */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 overflow-hidden opacity-30"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 48%, black 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 48%, black 100%)",
        }}
      >
        <img
          src="/images/waterfall-swans.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom"
        />
      </div>

      {/* Subtle architectural pillars framing lower finale */}
      <img
        src="/images/pillar.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 z-[1] h-80 opacity-30"
      />
      <img
        src="/images/pillar.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 z-[1] h-80 -scale-x-100 opacity-30"
      />

      <SectionOrnaments
        showTrees={true}
        showBottomFlowers={true}
        showBirds={true}
        showPetals={true}
        butterflyPos="mid-left"
      />

      {/* Hormat Kami & Turut Mengundang */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mx-auto max-w-sm rounded-3xl border border-cream-300/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm"
      >
        <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-sage-700">
          HORMAT KAMI
        </p>
        <WeddingDivider />

        <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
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
                className="flex items-center justify-between rounded-lg bg-cream-50/80 px-3 py-1.5"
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
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto mt-10 max-w-sm"
      >
        <img
          src="/images/taj-mahal-isolated.png"
          alt=""
          aria-hidden="true"
          className="animate-float-slow mx-auto w-56 opacity-85 drop-shadow-sm"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 74%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 74%, transparent 100%)",
          }}
        />

        <div className="mt-3 rounded-3xl border border-white/80 bg-cream-50/90 px-5 py-6 shadow-sm backdrop-blur-sm">
          <p className="text-xs leading-relaxed text-[#473D37]">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
            kedua mempelai.
          </p>
          <p className="mt-3 font-serif text-sm font-semibold italic text-sage-700">
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>

          <WeddingDivider />

          <p className="mt-2 font-script text-5xl text-[#2F2722]">
            {WEDDING_DATA.displayTitle}
          </p>
          <p className="mt-1 font-serif text-xs font-semibold tracking-[0.25em] text-[#544A44]">
            {WEDDING_DATA.events.dayDate}
          </p>
        </div>
      </motion.div>

      {/* Promotional Creator Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.1 }}
        className="relative z-10 mx-auto mt-8 max-w-sm rounded-2xl border border-cream-300/80 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-sm"
      >
        <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#544A44]">
          <span>Dibuat dengan</span>
          <Heart className="h-3 w-3 fill-mauve-500 text-mauve-500" />
          <span>oleh</span>
          <span className="font-semibold text-[#2F2722]">Azhary Wedding</span>
        </p>
        <p className="mt-1 text-[11px] text-taupe-600">
          Mau dibuatkan undangan digital seperti ini?
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <a
            href="https://firmanazhary.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-cream-50 px-3.5 py-1.5 text-[11px] font-medium text-[#3D3530] shadow-sm transition hover:bg-cream-100"
          >
            <Globe className="h-3.5 w-3.5 text-sage-600" />
            <span>firmanazhary.netlify.app</span>
          </a>

          <a
            href={`https://wa.me/6282246431454?text=${encodeURIComponent(
              `Halo Kak, saya tertarik ingin dibuatkan undangan digital seperti punya ${WEDDING_DATA.displayTitle}!`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sage-600 to-mauve-700 px-3.5 py-1.5 text-[11px] font-medium text-white shadow-sm transition hover:opacity-95"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp 0822-4643-1454</span>
          </a>
        </div>
      </motion.footer>
    </section>
  );
}
