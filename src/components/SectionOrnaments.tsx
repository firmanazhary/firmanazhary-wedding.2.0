"use client";

import React from "react";
import { motion } from "framer-motion";
import AnimatedBirds from "./AnimatedBirds";
import FloatingPetals from "./FloatingPetals";

export function WeddingDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`my-3 flex items-center justify-center gap-2.5 ${className}`}
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-sage-400/60" />
      <svg
        width="26"
        height="18"
        viewBox="0 0 26 18"
        fill="none"
        className="text-mauve-500"
        aria-hidden="true"
      >
        <path
          d="M13 15.5C13 15.5 6.5 11.4 6.5 6.8C6.5 4.7 8.1 3.2 10 3.2C11.3 3.2 12.4 3.9 13 5C13.6 3.9 14.7 3.2 16 3.2C17.9 3.2 19.5 4.7 19.5 6.8C19.5 11.4 13 15.5 13 15.5Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M2 9C4.2 7.5 6 7.8 7 9C5.5 10.2 3.8 10.2 2 9Z"
          fill="#8FA382"
          fillOpacity="0.7"
        />
        <path
          d="M24 9C21.8 7.5 20 7.8 19 9C20.5 10.2 22.2 10.2 24 9Z"
          fill="#8FA382"
          fillOpacity="0.7"
        />
      </svg>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-sage-400/60" />
    </motion.div>
  );
}

export function AnimatedButterfly({
  className = "",
  color = "#D89BB0",
  delay = 0,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute z-20 ${className}`}
      animate={{
        y: [0, -7, 2, -5, 0],
        x: [0, 5, -3, 4, 0],
        rotate: [-6, 6, -4, 4, -6],
      }}
      transition={{
        duration: 6.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <motion.svg
        width="24"
        height="20"
        viewBox="0 0 28 24"
        fill="none"
        animate={{ scaleX: [1, 0.35, 1] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "center" }}
        aria-hidden="true"
      >
        <path
          d="M14 12C10.5 4 3 3 2.5 8.5C2 12.5 7 13.5 11.5 13C7.5 15 5 18.5 7.5 21C10 23 13 18.5 14 14.5C15 18.5 18 23 20.5 21C23 18.5 20.5 15 16.5 13C21 13.5 26 12.5 25.5 8.5C25 3 17.5 4 14 12Z"
          fill={color}
          fillOpacity="0.72"
        />
        <rect
          x="13.3"
          y="7"
          width="1.4"
          height="10"
          rx="0.7"
          fill="#6E5D55"
          fillOpacity="0.7"
        />
      </motion.svg>
    </motion.div>
  );
}

interface SectionOrnamentsProps {
  showTrees?: boolean;
  showBottomFlowers?: boolean;
  showBirds?: boolean;
  showPetals?: boolean;
  butterflyPos?: "top-right" | "mid-left" | "bottom-right" | "none";
}

export function SectionOrnaments({
  showTrees = true,
  showBottomFlowers = true,
  showBirds = true,
  showPetals = true,
  butterflyPos = "top-right",
}: SectionOrnamentsProps) {
  return (
    <>
      {showTrees && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-8 -top-4 z-[2] w-40 opacity-65"
            initial={{ x: -24, y: -16, scale: 1.12, opacity: 0 }}
            whileInView={{ x: 0, y: 0, scale: 1, opacity: 0.65 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <img
              src="/images/tree-left.png"
              alt=""
              aria-hidden="true"
              className="animate-wind-sway w-full object-contain"
            />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute -right-8 -top-4 z-[2] w-40 opacity-65"
            initial={{ x: 24, y: -16, scale: 1.12, opacity: 0 }}
            whileInView={{ x: 0, y: 0, scale: 1, opacity: 0.65 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <img
              src="/images/tree-right.png"
              alt=""
              aria-hidden="true"
              className="animate-wind-sway-reverse w-full object-contain"
            />
          </motion.div>
        </>
      )}

      {showBottomFlowers && (
        <>
          <motion.div
            className="pointer-events-none absolute -bottom-10 -left-10 z-[2] w-44 opacity-55"
            initial={{ y: 30, scale: 0.9, opacity: 0 }}
            whileInView={{ y: 0, scale: 1, opacity: 0.55 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            <img
              src="/images/flower-cluster.png"
              alt=""
              aria-hidden="true"
              className="animate-flower-sway w-full -scale-x-100 rotate-12 object-contain"
            />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute -bottom-10 -right-10 z-[2] w-44 opacity-55"
            initial={{ y: 30, scale: 0.9, opacity: 0 }}
            whileInView={{ y: 0, scale: 1, opacity: 0.55 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            <img
              src="/images/flower-cluster.png"
              alt=""
              aria-hidden="true"
              className="animate-flower-sway w-full -rotate-12 object-contain"
            />
          </motion.div>
        </>
      )}

      {showBirds && <AnimatedBirds active={true} variant="section" />}
      {showPetals && <FloatingPetals active={true} count={4} />}

      {butterflyPos === "top-right" && (
        <AnimatedButterfly className="right-7 top-16" delay={0.4} />
      )}
      {butterflyPos === "mid-left" && (
        <AnimatedButterfly
          className="left-6 top-1/2"
          color="#C9A8D8"
          delay={0.9}
        />
      )}
      {butterflyPos === "bottom-right" && (
        <AnimatedButterfly
          className="bottom-16 right-8"
          color="#E5A9BC"
          delay={0.6}
        />
      )}
    </>
  );
}
