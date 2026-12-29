"use client";

import React from "react";
import { motion } from "framer-motion";

interface FloatingPetalsProps {
  active?: boolean;
  count?: number;
}

const PETALS = [
  { left: "10%", delay: 0.2, duration: 9.5, size: 10, color: "#F2C6D2", drift: 26 },
  { left: "24%", delay: 1.4, duration: 11.2, size: 8, color: "#D9C7E3", drift: -22 },
  { left: "38%", delay: 0.7, duration: 10.4, size: 11, color: "#F5D7DE", drift: 30 },
  { left: "54%", delay: 2.1, duration: 9.8, size: 9, color: "#E7D5EC", drift: -28 },
  { left: "69%", delay: 0.4, duration: 11.8, size: 10, color: "#F2C6D2", drift: 22 },
  { left: "82%", delay: 1.8, duration: 10.0, size: 8, color: "#E8DDD0", drift: -20 },
  { left: "92%", delay: 2.8, duration: 12.0, size: 9, color: "#F5D7DE", drift: -24 },
];

const SPARKLES = [
  { left: "18%", top: "22%", delay: 0.3, size: 7 },
  { left: "78%", top: "26%", delay: 1.1, size: 8 },
  { left: "30%", top: "48%", delay: 1.8, size: 6 },
  { left: "72%", top: "58%", delay: 0.7, size: 7 },
  { left: "50%", top: "18%", delay: 2.3, size: 6 },
];

export default function FloatingPetals({
  active = true,
  count = 7,
}: FloatingPetalsProps) {
  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {PETALS.slice(0, count).map((p, idx) => (
        <motion.div
          key={`petal-${idx}`}
          className="absolute -top-6 rounded-tl-full rounded-br-full"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.75,
            backgroundColor: p.color,
            boxShadow: "0 0 6px rgba(255,255,255,0.6)",
          }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "98vh"],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            rotate: [0, 140, 290, 420],
            opacity: [0, 0.85, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {SPARKLES.map((s, idx) => (
        <motion.svg
          key={`sparkle-${idx}`}
          className="absolute"
          style={{ left: s.left, top: s.top }}
          width={s.size * 2}
          height={s.size * 2}
          viewBox="0 0 16 16"
          fill="none"
          initial={{ scale: 0.4, opacity: 0.2 }}
          animate={{ scale: [0.4, 1.15, 0.4], opacity: [0.15, 0.9, 0.15] }}
          transition={{
            duration: 3.2,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path
            d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
            fill="#FFF8EC"
          />
        </motion.svg>
      ))}
    </div>
  );
}
