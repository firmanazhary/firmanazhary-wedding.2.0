"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedBirdsProps {
  active: boolean;
  variant?: "hero" | "desktop" | "section";
}

function FlappingBird({
  size = 26,
  color = "#6E5D55",
  flapDuration = 0.55,
}: {
  size?: number;
  color?: string;
  flapDuration?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 40 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ scaleY: [1, 0.45, 1], rotate: [-2, 3, -2] }}
      transition={{
        duration: flapDuration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ transformOrigin: "center" }}
    >
      <path
        d="M20 15C16.5 8.5 9.5 4.5 2 6.5C7.5 9 13 12.5 18 18C19 19 21 19 22 18C27 12.5 32.5 9 38 6.5C30.5 4.5 23.5 8.5 20 15Z"
        fill={color}
        fillOpacity="0.82"
      />
      <ellipse cx="20" cy="17.5" rx="2.2" ry="1.3" fill={color} fillOpacity="0.9" />
    </motion.svg>
  );
}

const HERO_FLOCK = [
  {
    id: "bird-1",
    size: 28,
    color: "#6E5D55",
    initialX: -90,
    initialY: 165,
    midX: 110,
    midY: 95,
    endX: 330,
    endY: 55,
    delay: 0.45,
    duration: 5.8,
    flap: 0.48,
  },
  {
    id: "bird-2",
    size: 22,
    color: "#85746C",
    initialX: -120,
    initialY: 195,
    midX: 90,
    midY: 130,
    endX: 310,
    endY: 95,
    delay: 0.65,
    duration: 6.4,
    flap: 0.54,
  },
  {
    id: "bird-3",
    size: 18,
    color: "#9A878F",
    initialX: 360,
    initialY: 120,
    midX: 190,
    midY: 75,
    endX: -70,
    endY: 40,
    delay: 0.9,
    duration: 6.8,
    flap: 0.5,
  },
  {
    id: "bird-4",
    size: 16,
    color: "#7C6E67",
    initialX: -70,
    initialY: 250,
    midX: 150,
    midY: 175,
    endX: 390,
    endY: 135,
    delay: 2.2,
    duration: 7.4,
    flap: 0.6,
  },
];

const SECTION_FLOCK = [
  {
    id: "sec-bird-1",
    size: 20,
    color: "#8A7670",
    initialX: -50,
    initialY: 64,
    midX: 165,
    midY: 28,
    endX: 430,
    endY: 48,
    delay: 0.4,
    duration: 7.5,
    flap: 0.52,
  },
  {
    id: "sec-bird-2",
    size: 16,
    color: "#A38A95",
    initialX: -85,
    initialY: 84,
    midX: 140,
    midY: 48,
    endX: 410,
    endY: 66,
    delay: 0.85,
    duration: 8.2,
    flap: 0.58,
  },
];

export default function AnimatedBirds({
  active,
  variant = "hero",
}: AnimatedBirdsProps) {
  if (!active) return null;

  const birds =
    variant === "desktop"
      ? HERO_FLOCK.slice(0, 3)
      : variant === "section"
        ? SECTION_FLOCK
        : HERO_FLOCK;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {birds.map((b) => (
        <motion.div
          key={b.id}
          className="absolute"
          initial={{ x: b.initialX, y: b.initialY, opacity: 0, scale: 0.65 }}
          animate={{
            x: [b.initialX, b.midX, b.endX],
            y: [b.initialY, b.midY, b.endY],
            opacity:
              variant === "section" ? [0, 0.72, 0.65, 0] : [0, 0.95, 0.9, 0],
            scale: [0.65, 1, 0.85],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            repeatDelay: variant === "desktop" ? 6 : variant === "section" ? 4.5 : 3.5,
            ease: "easeInOut",
          }}
        >
          <FlappingBird
            size={variant === "desktop" ? b.size * 1.15 : b.size}
            color={b.color}
            flapDuration={b.flap}
          />
        </motion.div>
      ))}
    </div>
  );
}
