"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface AudioPlayerProps {
  isOpened: boolean;
}

export default function AudioPlayer({ isOpened }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(WEDDING_DATA.audioSrc);
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isOpened) return;

    let fadeInterval: ReturnType<typeof setInterval> | null = null;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        let vol = 0;
        fadeInterval = setInterval(() => {
          vol = Math.min(vol + 0.06, 0.55);
          if (audioRef.current) {
            audioRef.current.volume = vol;
          }
          if (vol >= 0.55 && fadeInterval) {
            clearInterval(fadeInterval);
          }
        }, 100);
      })
      .catch(() => {
        setIsPlaying(false);
      });

    return () => {
      if (fadeInterval) clearInterval(fadeInterval);
    };
  }, [isOpened]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  if (!isOpened) return null;

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      title={isPlaying ? "Jeda musik" : "Putar musik"}
      className="absolute bottom-20 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-taupe-800/45 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-taupe-800/65"
    >
      {isPlaying ? (
        <Pause className="h-4 w-4" />
      ) : (
        <Play className="ml-0.5 h-4 w-4" />
      )}
    </button>
  );
}
