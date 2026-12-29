"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface CurtainCoverProps {
  isOpened: boolean;
  guestName: string;
  onOpen: () => void;
}

export default function CurtainCover({
  isOpened,
  guestName,
  onOpen,
}: CurtainCoverProps) {
  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          key="curtain-cover"
          className="absolute inset-0 z-40 flex flex-col items-center justify-between overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: "easeInOut" }}
        >
          {/* Left Curtain Panel */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-cream-200/40 shadow-2xl"
            initial={{ x: 0 }}
            exit={{ x: "-105%" }}
            transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
          >
            <img
              src="/images/wisteria-garden.jpg"
              alt=""
              aria-hidden="true"
              className="h-full w-[200%] max-w-none object-cover object-left"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>

          {/* Right Curtain Panel */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-cream-200/40 shadow-2xl"
            initial={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
          >
            <img
              src="/images/wisteria-garden.jpg"
              alt=""
              aria-hidden="true"
              className="ml-[-100%] h-full w-[200%] max-w-none object-cover object-right"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>

          {/* Top overhanging floral accent */}
          <motion.div
            className="pointer-events-none relative z-10 flex w-full justify-between"
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/images/tree-left.png"
              alt=""
              className="-ml-4 -mt-3 w-36 opacity-85"
            />
            <img
              src="/images/tree-right.png"
              alt=""
              className="-mr-4 -mt-3 w-36 opacity-85"
            />
          </motion.div>

          {/* Center Invitation Card Box (contrasting against vivid garden curtain) */}
          <motion.div
            className="relative z-10 mx-auto flex w-[88%] max-w-[335px] flex-col items-center rounded-[2rem] border border-cream-200 bg-[#FDFBF7]/90 px-6 py-6 text-center shadow-2xl backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.34em] text-[#544A44]">
              THE WEDDING OF
            </p>

            {/* Couple Framed Emblem */}
            <div className="relative my-3.5 h-40 w-32 overflow-hidden rounded-full border-2 border-sage-400/60 bg-cream-50 p-1 shadow-md">
              <img
                src="/images/couple-oval-floral.jpg"
                alt={WEDDING_DATA.displayTitle}
                className="h-full w-full rounded-full object-cover object-center"
              />
            </div>

            <h2 className="font-script text-[2.75rem] leading-tight text-[#2F2722]">
              {WEDDING_DATA.displayTitle}
            </h2>
            <p className="mt-0.5 font-serif text-xs font-semibold tracking-[0.26em] text-[#544A44]">
              {WEDDING_DATA.events.dayDate}
            </p>

            {/* Guest Name Box */}
            <div className="mt-4 w-full rounded-2xl border border-cream-300 bg-cream-100/90 px-4 py-3.5 shadow-sm">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#544A44]">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-[#2F2722]">
                {guestName || "Tamu Undangan"}
              </p>
            </div>

            {/* Open Invitation CTA */}
            <motion.button
              type="button"
              onClick={onOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sage-600 to-mauve-700 px-7 py-3 text-sm font-medium tracking-wide text-white shadow-lg shadow-taupe-800/20 transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-sage-400 focus:ring-offset-2"
            >
              <MailOpen className="h-4 w-4" />
              <span>Buka Undangan</span>
            </motion.button>
          </motion.div>

          {/* Bottom spacer + subtle hint */}
          <motion.div
            className="relative z-10 px-5 pb-5 text-center"
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="inline-block rounded-full bg-[#FDFBF7]/90 px-4 py-1.5 font-serif text-[11px] italic text-[#473D37] shadow-sm backdrop-blur-sm">
              Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
