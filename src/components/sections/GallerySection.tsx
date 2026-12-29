"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

export default function GallerySection() {
  const [selected, setSelected] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#f8f3eb] via-[#fdfbf7] to-[#f4eef2] px-5 py-14 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-sm"
      >
        <p className="font-serif text-[11px] uppercase tracking-[0.3em] text-mauve-700">
          OUR MOMENTS
        </p>
        <h2 className="mt-1 font-script text-5xl text-taupe-800">
          Galeri Cinta
        </h2>
        <p className="mt-2 text-xs text-taupe-600">
          Untaian ilustrasi penuh makna menyongsong hari suci kami.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {WEDDING_DATA.gallery.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.07 }}
              whileHover={{ y: -3 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-cream-300/80 bg-cream-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-mauve-500"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-taupe-800/75 via-taupe-800/20 to-transparent p-2.5 text-left opacity-0 transition duration-300 group-hover:opacity-100">
                <p className="font-serif text-[11px] leading-tight text-white">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-md overflow-hidden rounded-3xl bg-cream-50 p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup gambar"
                className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
              <p className="py-2.5 text-center font-serif text-sm text-taupe-700">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
