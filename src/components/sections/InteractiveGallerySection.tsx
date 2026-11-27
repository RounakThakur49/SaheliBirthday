"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { Sparkles, Wand2 } from "lucide-react";
import { SAHELI_CHAPTERS } from "@/data/saheli";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { birthdayAudio } from "@/lib/audioSynth";

const ShaderPhotoPortal = dynamic(
  () =>
    import("@/components/three/ShaderPhotoPortal").then(
      (m) => m.ShaderPhotoPortal
    ),
  { ssr: false }
);

export function InteractiveGallerySection() {
  const [selectedIdx, setSelectedIdx] = useState(3); // Start on Saree Chin portrait
  const active = SAHELI_CHAPTERS[selectedIdx];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    birthdayAudio.playSparkleChime(0.95 + idx * 0.08);
  };

  return (
    <section
      id="shader-gallery"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mb-12 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-200">
          <Wand2 className="h-3.5 w-3.5" />
          <span>Interactive WebGL GLSL Portal</span>
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
          Touch the <span className="text-gradient-jewel">Liquid Light</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
          Hover or drag across the canvas to ripple space around Saheli&apos;s
          portraits in real-time WebGL shaders, or pick a moment below.
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Live GLSL Shader Stage */}
        <div className="lg:col-span-7">
          <SpotlightCard
            className="relative p-4 sm:p-6"
            spotlightColor={`${active.accentHex}33`}
            tiltStrength={4}
          >
            <BorderBeam
              duration={7}
              colorFrom={active.accentHex}
              colorTo={active.secondaryHex}
            />
            <ShaderPhotoPortal
              imageUrl={active.image}
              accentHex={active.accentHex}
            />
          </SpotlightCard>
        </div>

        {/* Right: Draggable Motion Info & Photo Switcher */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <motion.div
            key={active.id}
            drag
            dragConstraints={{ left: -14, right: 14, top: -14, bottom: 14 }}
            dragElastic={0.22}
            whileDrag={{ scale: 1.03, cursor: "grabbing" }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="glass-panel cursor-grab rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-200">
                {active.moodEmoji} Frame {active.index}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                Drag me
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-1 font-serif text-xl italic text-rose-200">
              {active.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {active.caption}
            </p>
          </motion.div>

          {/* Thumbnail Selector Grid */}
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7 lg:grid-cols-4">
            {SAHELI_CHAPTERS.map((chap, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <motion.button
                  key={chap.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  className={`relative flex h-20 items-center justify-center overflow-hidden rounded-2xl border p-1.5 transition ${
                    isSelected
                      ? "border-rose-300 bg-rose-400/15 shadow-[0_0_24px_rgba(244,168,184,0.35)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <img
                    src={chap.image}
                    alt={chap.title}
                    className="h-full w-auto object-contain"
                  />
                  {isSelected && (
                    <Sparkles className="absolute right-1.5 top-1.5 h-3 w-3 text-amber-200" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
