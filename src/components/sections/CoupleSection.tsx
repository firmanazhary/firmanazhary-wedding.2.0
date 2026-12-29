"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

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
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay }}
      className="relative mx-auto aspect-[542/765] w-[236px]"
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
      className="relative overflow-hidden bg-gradient-to-b from-[#f7f0e8] via-[#fdfbf7] to-[#f4efe7] px-6 py-14 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-sm"
      >
        <p className="font-serif text-base italic text-sage-700">
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-taupe-600">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang
          Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami:
        </p>
      </motion.div>

      {/* Bride */}
      <div className="mt-6">
        <OvalPortrait
          src={WEDDING_DATA.bride.image}
          alt={WEDDING_DATA.bride.fullName}
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="-mt-3 px-2"
        >
          <h3 className="font-script text-4xl text-taupe-800">
            {WEDDING_DATA.bride.fullName}
          </h3>
          <p className="mt-1.5 font-serif text-sm leading-snug text-taupe-600">
            {WEDDING_DATA.bride.parents}
          </p>
        </motion.div>
      </div>

      {/* Ornamental "&" */}
      <div className="my-5 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-sage-400/45" />
        <span className="font-script text-4xl text-mauve-700">&amp;</span>
        <span className="h-px w-12 bg-sage-400/45" />
      </div>

      {/* Groom */}
      <div>
        <OvalPortrait
          src={WEDDING_DATA.groom.image}
          alt={WEDDING_DATA.groom.fullName}
          delay={0.1}
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="-mt-3 px-2"
        >
          <h3 className="font-script text-4xl text-taupe-800">
            {WEDDING_DATA.groom.fullName}
          </h3>
          <p className="mt-1.5 font-serif text-sm leading-snug text-taupe-600">
            {WEDDING_DATA.groom.parents}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
