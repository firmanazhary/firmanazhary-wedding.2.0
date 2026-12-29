"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";
import {
  AnimatedButterfly,
  SectionOrnaments,
  WeddingDivider,
} from "../SectionOrnaments";

function OvalPortrait({
  src,
  alt,
  delay = 0,
}: {
  src: string;
  alt: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay }}
      className="animate-float-slow relative mx-auto aspect-[542/765] w-[236px]"
    >
      {/* Inner clipped portrait aligned tightly to the cropped oval-frame inner window */}
      <div
        className="absolute bottom-[14.5%] left-[14.5%] right-[14.5%] top-[18.5%] overflow-hidden rounded-[50%] bg-gradient-to-b from-cream-50 to-sage-100/70"
        style={{
          boxShadow: "inset 0 2px 10px rgba(70,60,54,0.12)",
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full scale-[1.05] object-cover object-top"
        />
      </div>

      {/* Vintage olive oval frame overlay */}
      <img
        src="/images/oval-frame.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-md"
      />
    </motion.div>
  );
}

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-gradient-to-b from-[#f7f0e8] via-[#fdfbf7] to-[#f4efe7] px-6 py-16 text-center"
    >
      {/* Soft pastel wisteria garden veil so background feels lush */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
        }}
      >
        <img
          src="/images/wisteria-garden.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <SectionOrnaments
        showTrees={true}
        showBottomFlowers={true}
        showBirds={true}
        showPetals={true}
        butterflyPos="mid-left"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-sm rounded-3xl border border-white/80 bg-cream-50/85 px-5 py-4 shadow-sm backdrop-blur-sm"
      >
        <p className="font-serif text-base font-semibold italic text-sage-700">
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>
        <WeddingDivider />
        <p className="text-xs leading-relaxed text-[#473D37]">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang
          Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami:
        </p>
      </motion.div>

      {/* Groom */}
      <div className="relative z-10 mt-6">
        <OvalPortrait
          src={WEDDING_DATA.groom.image}
          alt={WEDDING_DATA.groom.fullName}
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="-mt-2 mx-auto max-w-[300px] rounded-2xl border border-white/80 bg-cream-50/85 px-4 py-3 shadow-sm backdrop-blur-sm"
        >
          <h3 className="font-script text-4xl text-[#2F2722]">
            {WEDDING_DATA.groom.fullName}
          </h3>
          <p className="mt-1 font-serif text-sm leading-snug text-[#4E443E]">
            {WEDDING_DATA.groom.parents}
          </p>
        </motion.div>
      </div>

      {/* Ornamental "&" with fluttering butterfly */}
      <div className="relative z-10 my-5 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-sage-400/50" />
        <span className="font-script text-4xl text-mauve-700">&amp;</span>
        <span className="h-px w-12 bg-sage-400/50" />
        <AnimatedButterfly className="right-14 top-0" color="#D89BB0" delay={0.3} />
      </div>

      {/* Bride */}
      <div className="relative z-10">
        <OvalPortrait
          src={WEDDING_DATA.bride.image}
          alt={WEDDING_DATA.bride.fullName}
          delay={0.1}
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="-mt-2 mx-auto max-w-[300px] rounded-2xl border border-white/80 bg-cream-50/85 px-4 py-3 shadow-sm backdrop-blur-sm"
        >
          <h3 className="font-script text-4xl text-[#2F2722]">
            {WEDDING_DATA.bride.fullName}
          </h3>
          <p className="mt-1 font-serif text-sm leading-snug text-[#4E443E]">
            {WEDDING_DATA.bride.parents}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
