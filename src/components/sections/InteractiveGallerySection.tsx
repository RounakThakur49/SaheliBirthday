"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { Sparkles, Wand2 } from "lucide-react";
import { SAHELI_CHAPTERS } from "@/data/saheli";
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
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-200/90">
          <Wand2 className="h-3.5 w-3.5" />
          <span>Interactive WebGL GLSL Portal</span>
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
          Touch the <span className="text-gradient-jewel">Liquid Light</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
          Hover or drag across the canvas to ripple space around Saheli&apos;s
          portraits in real-time WebGL shaders, or pick a moment below.
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Boxless Live GLSL Shader Stage */}
        <div className="relative lg:col-span-7">
          <div
            className="pointer-events-none absolute inset-10 -z-10 rounded-full opacity-35 blur-3xl transition-colors duration-700"
            style={{ backgroundColor: active.accentHex }}
          />
          <ShaderPhotoPortal
            imageUrl={active.image}
            accentHex={active.accentHex}
          />
        </div>

        {/* Right: Open Editorial Info & Boxless Photo Switcher */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <motion.div
            key={active.id}
            drag
            dragConstraints={{ left: -14, right: 14, top: -14, bottom: 14 }}
            dragElastic={0.22}
            whileDrag={{ scale: 1.03, cursor: "grabbing" }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="cursor-grab py-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-clock text-xs font-bold uppercase tracking-[0.25em] text-amber-200">
                {active.moodEmoji} Frame {active.index}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                Drag text
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              {active.title}
            </h3>
            <p className="mt-1 font-serif text-xl italic text-rose-200">
              {active.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {active.caption}
            </p>
          </motion.div>

          {/* Clean Borderless Thumbnail Selector Grid (8 photos) */}
          <div className="grid grid-cols-4 gap-3">
            {SAHELI_CHAPTERS.map((chap, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <motion.button
                  key={chap.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  whileHover={{ y: -4, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className={`relative flex h-20 items-center justify-center overflow-hidden rounded-2xl p-1.5 transition ${
                    isSelected
                      ? "bg-rose-400/20 shadow-[0_0_28px_rgba(244,168,184,0.38)]"
                      : "bg-white/[0.04] opacity-75 hover:bg-white/[0.09] hover:opacity-100"
                  }`}
                >
                  <img
                    src={chap.image}
                    alt={chap.title}
                    className={`h-full w-auto object-contain ${
                      chap.image.endsWith(".jpg") ? "rounded-xl" : ""
                    }`}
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
