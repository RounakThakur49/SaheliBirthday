"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Orbit, Pause, Play } from "lucide-react";
import { SAHELI_CHAPTERS } from "@/data/saheli";
import { birthdayAudio } from "@/lib/audioSynth";

const OrbitingPhotoRing = dynamic(
  () =>
    import("@/components/three/OrbitingPhotoRing").then(
      (m) => m.OrbitingPhotoRing
    ),
  { ssr: false }
);

export function OrbitRingSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);

  const current = SAHELI_CHAPTERS[selectedIdx];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setAutoSpin(false);
    birthdayAudio.playSparkleChime(0.95 + idx * 0.08);
  };

  const step = (dir: number) => {
    const next =
      (selectedIdx + dir + SAHELI_CHAPTERS.length) % SAHELI_CHAPTERS.length;
    handleSelect(next);
  };

  return (
    <section
      id="orbit-ring"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-rose-200/90">
          <Orbit className="h-3.5 w-3.5" />
          <span>3D Orbiting Memory Constellation</span>
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
          Spin Around <span className="text-gradient-love">My Universe</span>
        </h2>
        <p className="mt-2 max-w-xl text-sm text-white/65 sm:text-base">
          Drag horizontally to spin all {SAHELI_CHAPTERS.length} photos around
          the 3D crystal heart, or tap any portrait to bring that memory forward.
        </p>
      </div>

      {/* Boxless Open 3D Orbit Stage */}
      <div className="relative">
        <OrbitingPhotoRing
          selectedIdx={selectedIdx}
          onSelect={handleSelect}
          autoSpin={autoSpin}
        />

        {/* Clean Borderless Controls & Active Caption */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <span className="font-clock text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-200">
              {current.moodEmoji} {current.index} · {current.tag}
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-1 max-w-lg text-sm text-white/70">
              {current.caption}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo in 3D orbit"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-rose-100 backdrop-blur-md transition hover:bg-white/20"
            >
              {autoSpin ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Spin</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Auto Spin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo in 3D orbit"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
