"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Music, Pause, Play, Sparkles } from "lucide-react";
import { birthdayAudio } from "@/lib/audioSynth";
import { RiveStyleHeartMascot } from "@/components/ui/MotionPrimitives";

export function AmbientAudioPlayer({
  externalPlaying,
  onSyncPlaying,
}: {
  externalPlaying: boolean;
  onSyncPlaying: (val: boolean) => void;
}) {
  const [melodyBurst, setMelodyBurst] = useState(false);

  const toggle = () => {
    const next = birthdayAudio.toggleAmbient();
    onSyncPlaying(next);
  };

  const playSong = () => {
    birthdayAudio.playHappyBirthdayMelody();
    setMelodyBurst(true);
    window.setTimeout(() => setMelodyBurst(false), 1800);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      <div className="glass-panel flex items-center gap-2 rounded-full px-3 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
        <button
          type="button"
          onClick={toggle}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-amber-200 text-obsidian transition-transform hover:scale-105 active:scale-95"
          aria-label={externalPlaying ? "Pause ambient music" : "Play ambient music"}
        >
          {externalPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" />
          )}
        </button>

        <div className="hidden flex-col pr-1 sm:flex">
          <span className="text-[10px] uppercase tracking-[0.2em] text-rose-200/75">
            Saheli&apos;s Mix
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-white">
              {externalPlaying ? "Dreamscape Playing" : "Sound Off"}
            </span>
            {/* Equalizer bars */}
            <div className="flex h-3 items-end gap-[2px]">
              {[0.5, 0.9, 0.65, 1].map((h, idx) => (
                <motion.span
                  key={idx}
                  className="w-[2px] rounded-full bg-emerald-300"
                  animate={
                    externalPlaying
                      ? { height: ["3px", `${h * 12}px`, "4px"] }
                      : { height: "3px" }
                  }
                  transition={{
                    duration: 0.65 + idx * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={playSong}
          className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-amber-100 transition hover:bg-white/15"
          title="Play Happy Birthday chime melody"
        >
          {melodyBurst ? (
            <Sparkles className="h-3.5 w-3.5 text-rose-300" />
          ) : (
            <Music className="h-3.5 w-3.5 text-amber-200" />
          )}
          <span className="hidden sm:inline">Chime</span>
        </button>
      </div>

      <RiveStyleHeartMascot />
    </div>
  );
}
