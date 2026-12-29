"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionOrnaments, WeddingDivider } from "../SectionOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function EventCountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTimeLeft(getTimeLeft(WEDDING_DATA.isoDateTime));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(WEDDING_DATA.isoDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Pernikahan ${WEDDING_DATA.displayTitle}`
  )}&dates=20270403T010000Z/20270403T080000Z&details=${encodeURIComponent(
    `Akad Nikah & Resepsi ${WEDDING_DATA.groom.fullName} & ${WEDDING_DATA.bride.fullName}`
  )}&location=${encodeURIComponent(
    `${WEDDING_DATA.events.venueName}, ${WEDDING_DATA.events.address}`
  )}`;

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      id="event"
      className="relative overflow-hidden bg-gradient-to-b from-[#f4efe7] via-[#edf2ec] to-[#f8f3eb] px-5 py-16 text-center"
    >
      {/* Gazebo subtle watercolor background at top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden opacity-35"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)",
        }}
      >
        <img
          src="/images/gazebo.jpg"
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
        butterflyPos="bottom-right"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-sm"
      >
        <div className="inline-block rounded-2xl bg-white/75 px-5 py-2.5 shadow-sm backdrop-blur-sm">
          <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.3em] text-sage-700">
            SAVE THE DATE
          </p>
          <h2 className="mt-1 font-script text-5xl text-[#2F2722]">
            Menuju Hari Bahagia
          </h2>
        </div>
        <WeddingDivider />

        {/* Countdown grid */}
        <div className="mt-5 grid grid-cols-4 gap-2.5">
          {units.map((u, idx) => (
            <motion.div
              key={u.label}
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/90 bg-white/80 px-2 py-3 shadow-sm backdrop-blur-sm"
            >
              <div className="font-serif text-2xl font-bold text-taupe-800">
                {String(u.value).padStart(2, "0")}
              </div>
              <div className="mt-0.5 text-[10px] uppercase tracking-widest text-taupe-600">
                {u.label}
              </div>
            </motion.div>
          ))}
        </div>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-sage-400/50 bg-white/90 px-5 py-2 text-xs font-medium text-sage-700 shadow-sm transition hover:bg-sage-100"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Simpan ke Google Calendar</span>
        </a>

        {/* Akad & Resepsi Cards with floral accents */}
        <div className="mt-8 space-y-4">
          {[WEDDING_DATA.events.akad, WEDDING_DATA.events.resepsi].map(
            (item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="relative overflow-hidden rounded-3xl border border-cream-300/80 bg-cream-50/95 p-6 shadow-md backdrop-blur-sm"
              >
                {/* Delicate floral accents inside event card */}
                <img
                  src="/images/flower-cluster.png"
                  alt=""
                  aria-hidden="true"
                  className="animate-flower-sway pointer-events-none absolute -bottom-8 -right-6 w-28 -rotate-12 opacity-20"
                />
                <img
                  src="/images/flower-cluster.png"
                  alt=""
                  aria-hidden="true"
                  className="animate-flower-sway pointer-events-none absolute -left-8 -top-8 w-24 -scale-x-100 rotate-12 opacity-15"
                />

                <h3 className="relative z-10 font-script text-4xl text-mauve-700">
                  {item.title}
                </h3>
                <div className="relative z-10 mt-3 flex flex-col items-center gap-1.5 text-sm text-taupe-700">
                  <div className="inline-flex items-center gap-1.5 font-serif text-base font-semibold">
                    <Calendar className="h-4 w-4 text-sage-600" />
                    <span>{WEDDING_DATA.events.dayDate}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe-600">
                    <Clock className="h-3.5 w-3.5 text-sage-600" />
                    <span>{item.time}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe-600">
                    <MapPin className="h-3.5 w-3.5 text-sage-600" />
                    <span>{WEDDING_DATA.events.venueName}</span>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </div>

        {/* Venue Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="relative mt-5 overflow-hidden rounded-3xl border border-sage-200 bg-white/90 p-6 shadow-md backdrop-blur-sm"
        >
          <img
            src="/images/flower-cluster.png"
            alt=""
            aria-hidden="true"
            className="animate-flower-sway pointer-events-none absolute -bottom-10 -left-6 w-28 -scale-x-100 rotate-12 opacity-20"
          />
          <div className="relative z-10">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-sage-700">
              <MapPin className="h-5 w-5" />
            </div>
            <h4 className="mt-3 font-serif text-lg font-semibold text-taupe-800">
              {WEDDING_DATA.events.venueName}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-taupe-600">
              {WEDDING_DATA.events.address}
            </p>
            <a
              href={WEDDING_DATA.events.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sage-600 to-mauve-700 px-5 py-2.5 text-xs font-medium text-white shadow transition hover:opacity-95"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Buka Google Maps</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
