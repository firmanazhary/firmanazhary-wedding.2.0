"use client";

import React from "react";
import {
  CalendarHeart,
  Heart,
  Home,
  ImageIcon,
  MessageSquareHeart,
} from "lucide-react";

interface BottomNavProps {
  isOpened: boolean;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "hero", label: "Depan", icon: Home },
  { id: "couple", label: "Mempelai", icon: Heart },
  { id: "event", label: "Acara", icon: CalendarHeart },
  { id: "gallery", label: "Galeri", icon: ImageIcon },
  { id: "rsvp", label: "Ucapan", icon: MessageSquareHeart },
];

export default function BottomNav({ isOpened, onNavigate }: BottomNavProps) {
  if (!isOpened) return null;

  return (
    <nav
      aria-label="Navigasi Undangan"
      className="absolute bottom-3 left-1/2 z-30 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/75 bg-cream-50/90 px-2 py-1.5 shadow-lg backdrop-blur-md"
    >
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onNavigate(id)}
          className="flex flex-col items-center rounded-full px-3 py-1 text-[10px] font-medium text-taupe-700 transition hover:bg-sage-100/80 hover:text-sage-700"
        >
          <Icon className="h-3.5 w-3.5" />
          <span className="mt-0.5">{label}</span>
        </button>
      ))}
    </nav>
  );
}
