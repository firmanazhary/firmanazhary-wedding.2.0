"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";
import AnimatedBirds from "./AnimatedBirds";
import FloatingPetals from "./FloatingPetals";

interface HeroSceneProps {
  isOpened: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroScene({ isOpened }: HeroSceneProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f6f1ea] via-[#f8f3eb] to-[#eef1eb]"
    >
      {/* Layer 1: Misty pastel atmosphere sky */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ scale: 1.18, opacity: 0 }}
        animate={
          isOpened ? { scale: 1, opacity: 1 } : { scale: 1.18, opacity: 0.25 }
        }
        transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,252,245,0.95) 0%, rgba(235,226,220,0.68) 60%, rgba(220,229,224,0.85) 100%)",
        }}
      />

      {/* Layer 2: Soft waterfall & white swans pond near lower horizon */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] overflow-hidden"
        initial={{ scale: 1.16, y: 40, opacity: 0 }}
        animate={
          isOpened
            ? { scale: 1, y: 0, opacity: 0.45 }
            : { scale: 1.16, y: 40, opacity: 0 }
        }
        transition={{ duration: 1.5, delay: 0.12, ease: EASE_OUT_EXPO }}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.95) 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.95) 100%)",
        }}
      >
        <img
          src="/images/waterfall-swans.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom"
        />
      </motion.div>

      {/* Layer 3: Taj Mahal watercolor palace silhouette zooming gently in */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-[14%] z-[4] flex justify-center"
        initial={{ scale: 0.72, y: 45, opacity: 0 }}
        animate={
          isOpened
            ? { scale: 1, y: 0, opacity: 0.84 }
            : { scale: 0.72, y: 45, opacity: 0 }
        }
        transition={{ duration: 1.45, delay: 0.18, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/taj-mahal-watercolor.png"
          alt="Palace Archway"
          className="w-[84%] max-w-[370px] object-contain opacity-95 drop-shadow-[0_8px_20px_rgba(120,104,96,0.18)]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 72%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Soft dream veil over upper arch so center text stays crystal clear */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "radial-gradient(ellipse 76% 44% at 50% 35%, rgba(253,250,245,0.92) 0%, rgba(253,250,245,0.52) 66%, transparent 100%)",
        }}
      />

      {/* Layer 4: Left & Right Classical Floral Stone Pillars framing outer archway */}
      <motion.div
        className="pointer-events-none absolute -left-[122px] bottom-[9%] z-[8] h-[68%]"
        initial={{ x: -75, scale: 1.24, opacity: 0 }}
        animate={
          isOpened
            ? { x: 0, scale: 1, opacity: 0.96 }
            : { x: -75, scale: 1.24, opacity: 0 }
        }
        transition={{ duration: 1.35, delay: 0.25, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/pillar.png"
          alt=""
          aria-hidden="true"
          className="h-full w-auto object-contain"
        />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -right-[122px] bottom-[9%] z-[8] h-[68%]"
        initial={{ x: 75, scale: 1.24, opacity: 0 }}
        animate={
          isOpened
            ? { x: 0, scale: 1, opacity: 0.96 }
            : { x: 75, scale: 1.24, opacity: 0 }
        }
        transition={{ duration: 1.35, delay: 0.25, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/pillar.png"
          alt=""
          aria-hidden="true"
          className="h-full w-auto -scale-x-100 object-contain"
        />
      </motion.div>

      {/* Layer 5: Overhanging Wisteria & Blossom Trees (Zoom-in from top corners + wind sway) */}
      <motion.div
        className="pointer-events-none absolute -left-6 -top-4 z-[12] w-[63%]"
        initial={{ scale: 1.35, x: -35, y: -45, opacity: 0 }}
        animate={
          isOpened
            ? { scale: 1, x: 0, y: 0, opacity: 1 }
            : { scale: 1.35, x: -35, y: -45, opacity: 0 }
        }
        transition={{ duration: 1.4, delay: 0.35, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/tree-left.png"
          alt=""
          aria-hidden="true"
          className="animate-wind-sway w-full object-contain drop-shadow-sm"
        />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute -right-6 -top-4 z-[12] w-[63%]"
        initial={{ scale: 1.35, x: 35, y: -45, opacity: 0 }}
        animate={
          isOpened
            ? { scale: 1, x: 0, y: 0, opacity: 1 }
            : { scale: 1.35, x: 35, y: -45, opacity: 0 }
        }
        transition={{ duration: 1.4, delay: 0.35, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/tree-right.png"
          alt=""
          aria-hidden="true"
          className="animate-wind-sway-reverse w-full object-contain drop-shadow-sm"
        />
      </motion.div>

      {/* Layer 6: Flying Birds & Drifting Petals/Sparkles */}
      <AnimatedBirds active={isOpened} variant="hero" />
      <FloatingPetals active={isOpened} count={7} />

      {/* Layer 7: Center Invitation Typography inside the Archway */}
      <motion.div
        className="relative z-[15] -mt-20 flex flex-col items-center px-12 text-center"
        initial={{ opacity: 0, scale: 0.86, y: 20 }}
        animate={
          isOpened
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.86, y: 20 }
        }
        transition={{ duration: 1.15, delay: 0.72, ease: EASE_OUT_EXPO }}
      >
        <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.34em] text-[#473D37]">
          THE WEDDING OF
        </p>

        <h1 className="mt-3 font-script text-[3.25rem] leading-[1.02] text-[#2F2722] drop-shadow-[0_2px_10px_rgba(255,255,255,0.98)]">
          {WEDDING_DATA.groom.nickname}
        </h1>
        <span className="my-0.5 font-script text-3xl text-[#544A44]">&amp;</span>
        <h1 className="font-script text-[3.25rem] leading-[1.02] text-[#2F2722] drop-shadow-[0_2px_10px_rgba(255,255,255,0.98)]">
          {WEDDING_DATA.bride.nickname}
        </h1>

        <p className="mt-3 font-serif text-sm font-semibold tracking-[0.3em] text-[#473D37]">
          {WEDDING_DATA.shortDate}
        </p>

        {/* Mouse Scroll Indicator matching reference photo */}
        <motion.a
          href="#quote"
          aria-label="Gulir ke bawah"
          className="mt-5 flex h-9 w-6 items-start justify-center rounded-full border-[1.5px] border-taupe-700/70 bg-white/55 p-1.5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={isOpened ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.35, duration: 0.6 }}
        >
          <motion.span
            className="h-2 w-1 rounded-full bg-taupe-700"
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.a>
      </motion.div>

      {/* Layer 8: Foreground Wildflowers Blooming Upward */}
      <motion.div
        className="pointer-events-none absolute -bottom-16 -left-10 z-[16] w-[58%]"
        initial={{ y: 80, scale: 0.85, opacity: 0 }}
        animate={
          isOpened
            ? { y: 0, scale: 1, opacity: 1 }
            : { y: 80, scale: 0.85, opacity: 0 }
        }
        transition={{ duration: 1.25, delay: 0.55, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/flower-cluster.png"
          alt=""
          aria-hidden="true"
          className="animate-flower-sway w-full -scale-x-100 rotate-12 object-contain drop-shadow-md"
        />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute -bottom-16 -right-10 z-[17] w-[58%]"
        initial={{ y: 90, scale: 0.85, opacity: 0 }}
        animate={
          isOpened
            ? { y: 0, scale: 1, opacity: 1 }
            : { y: 90, scale: 0.85, opacity: 0 }
        }
        transition={{ duration: 1.25, delay: 0.62, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/flower-cluster.png"
          alt=""
          aria-hidden="true"
          className="animate-flower-sway w-full -rotate-12 object-contain drop-shadow-md"
        />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute -bottom-24 left-1/2 z-[18] w-[42%] -translate-x-1/2"
        initial={{ y: 70, scale: 0.85, opacity: 0 }}
        animate={
          isOpened
            ? { y: 0, scale: 1, opacity: 0.95 }
            : { y: 70, scale: 0.85, opacity: 0 }
        }
        transition={{ duration: 1.25, delay: 0.68, ease: EASE_OUT_EXPO }}
      >
        <img
          src="/images/flower-cluster.png"
          alt=""
          aria-hidden="true"
          className="animate-flower-sway w-full rotate-45 object-contain drop-shadow-md"
        />
      </motion.div>
    </section>
  );
}
