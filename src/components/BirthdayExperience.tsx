"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring } from "motion/react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { IntroCurtain } from "@/components/IntroCurtain";
import { AmbientAudioPlayer } from "@/components/AmbientAudioPlayer";
import { HeroSection } from "@/components/sections/HeroSection";
import { LoveTimelineCounter } from "@/components/sections/LoveTimelineCounter";
import { PinnedStorySection } from "@/components/sections/PinnedStorySection";
import { OrbitRingSection } from "@/components/sections/OrbitRingSection";
import { InteractiveGallerySection } from "@/components/sections/InteractiveGallerySection";
import { WishCakeSection } from "@/components/sections/WishCakeSection";
import { ScratchVouchersSection } from "@/components/sections/ScratchVouchersSection";
import { CatchHeartsGameSection } from "@/components/sections/CatchHeartsGameSection";
import { ReasonsAndFinaleSection } from "@/components/sections/ReasonsAndFinaleSection";

const CosmicBackdrop = dynamic(
  () =>
    import("@/components/three/CosmicBackdrop").then((m) => m.CosmicBackdrop),
  { ssr: false }
);

const NAV_CHAPTERS = [
  { href: "#hero", label: "Intro" },
  { href: "#timeline", label: "2022" },
  { href: "#pinned-story", label: "Frames" },
  { href: "#orbit-ring", label: "3D Ring" },
  { href: "#shader-gallery", label: "Shader" },
  { href: "#make-a-wish", label: "Wish" },
  { href: "#scratch-vouchers", label: "Gifts" },
  { href: "#catch-hearts", label: "Game" },
  { href: "#reasons-finale", label: "23" },
];

export function BirthdayExperience() {
  const [entered, setEntered] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const handleEnter = () => {
    setEntered(true);
    setAudioPlaying(true);
  };

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        {/* Global WebGL Aurora & Constellation Shader Canvas */}
        <CosmicBackdrop />

        {/* Top Scroll Progress Beam */}
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-pink-400 via-amber-300 to-cyan-300"
        />

        {/* Desktop Floating Chapter Navigation Pill */}
        <nav
          aria-label="Birthday story chapters"
          className="fixed left-1/2 top-4 z-30 hidden -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full bg-[#1a0525]/60 px-2.5 py-1.5 shadow-[0_12px_36px_rgba(12,2,20,0.55)] backdrop-blur-xl lg:flex"
        >
          {NAV_CHAPTERS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Custom Magnetic Cursor (desktop pointer only) */}
        <CustomCursor />

        {/* Entrance Ceremony Overlay */}
        <IntroCurtain onEnter={handleEnter} />

        {/* Main Scroll Choreography */}
        <main className="relative z-10">
          <HeroSection entered={entered} />
          <LoveTimelineCounter />
          <PinnedStorySection />
          <OrbitRingSection />
          <InteractiveGallerySection />
          <WishCakeSection />
          <ScratchVouchersSection />
          <CatchHeartsGameSection />
          <ReasonsAndFinaleSection />
        </main>

        {/* Floating Web Audio Player + Rive-style Reactive Mascot */}
        <AmbientAudioPlayer
          externalPlaying={audioPlaying}
          onSyncPlaying={setAudioPlaying}
        />
      </div>
    </SmoothScrollProvider>
  );
}
