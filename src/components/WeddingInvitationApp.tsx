"use client";

import React, { useRef, useState } from "react";
import DesktopLeftPanel from "./DesktopLeftPanel";
import CurtainCover from "./CurtainCover";
import HeroScene from "./HeroScene";
import QuoteSection from "./sections/QuoteSection";
import CoupleSection from "./sections/CoupleSection";
import EventCountdownSection from "./sections/EventCountdownSection";
import GallerySection from "./sections/GallerySection";
import GiftAndRsvpSection from "./sections/GiftAndRsvpSection";
import FamilyAndClosingSection from "./sections/FamilyAndClosingSection";
import AudioPlayer from "./AudioPlayer";
import BottomNav from "./BottomNav";

interface WeddingInvitationAppProps {
  guestName: string;
}

export default function WeddingInvitationApp({
  guestName,
}: WeddingInvitationAppProps) {
  const [isOpened, setIsOpened] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => {
    setIsOpened(true);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="flex h-[100dvh] w-full overflow-hidden bg-[#f4efe7]">
      {/* Desktop Left Panel — Fixed non-scrolling showcase */}
      <DesktopLeftPanel isOpened={isOpened} />

      {/* Right Column — Mobile Viewport on Desktop, Fullscreen on Mobile */}
      <div className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#f8f3eb] shadow-[-12px_0_35px_rgba(61,53,48,0.12)] lg:w-[420px] xl:w-[440px]">
        {/* Scrollable Invitation Content */}
        <div
          ref={scrollContainerRef}
          className={`h-full w-full overflow-x-hidden invitation-scroll ${
            isOpened ? "overflow-y-auto" : "overflow-y-hidden"
          }`}
        >
          <HeroScene isOpened={isOpened} />
          <QuoteSection />
          <CoupleSection />
          <EventCountdownSection />
          <GallerySection />
          <GiftAndRsvpSection guestName={guestName} />
          <FamilyAndClosingSection />
        </div>

        {/* Floating Music Toggle & Quick Navigation */}
        <AudioPlayer isOpened={isOpened} />
        <BottomNav isOpened={isOpened} onNavigate={handleNavigate} />

        {/* Opening Curtain Cover */}
        <CurtainCover
          isOpened={isOpened}
          guestName={guestName}
          onOpen={handleOpen}
        />
      </div>
    </main>
  );
}
