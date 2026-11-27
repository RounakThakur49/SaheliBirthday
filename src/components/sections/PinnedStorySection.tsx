"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { SAHELI_CHAPTERS } from "@/data/saheli";

gsap.registerPlugin(ScrollTrigger);

export function PinnedStorySection() {
  const triggerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const st = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: `+=${SAHELI_CHAPTERS.length * 420}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const idx = Math.min(
            SAHELI_CHAPTERS.length - 1,
            Math.floor(self.progress * SAHELI_CHAPTERS.length)
          );
          setActiveIndex(idx);
        },
      });

      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  const current = SAHELI_CHAPTERS[activeIndex];

  return (
    <section
      ref={triggerRef}
      id="pinned-story"
      className="relative z-10 w-full py-16 md:py-0"
    >
      {/* Desktop Pinned Experience */}
      <div className="hidden md:flex md:min-h-screen md:w-full md:items-center md:justify-center md:px-10 lg:px-16">
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-10">
          {/* Dynamic glow halo */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
            style={{
              background: `radial-gradient(circle, ${current.accentHex}45 0%, ${current.secondaryHex}25 50%, transparent 75%)`,
            }}
          />

          {/* Left Text Choreographed Stage */}
          <div className="col-span-6 flex flex-col">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-white/50">
                Seven Frames of Saheli
              </span>
              <span className="h-[1px] flex-1 bg-white/15" />
              <span className="font-display text-sm font-bold text-amber-200">
                {current.index} / 07
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em]"
                  style={{
                    borderColor: `${current.accentHex}66`,
                    backgroundColor: `${current.accentHex}18`,
                    color: current.accentHex,
                  }}
                >
                  <span>{current.moodEmoji}</span>
                  <span>{current.tag}</span>
                </span>

                <h2 className="mt-5 font-display text-5xl font-extrabold leading-tight text-white lg:text-6xl">
                  {current.title}
                </h2>
                <p className="mt-2 font-serif text-2xl italic text-rose-200/90">
                  {current.subtitle}
                </p>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Chapter Selector Dots */}
            <div className="mt-10 flex items-center gap-2.5">
              {SAHELI_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${chap.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-10 bg-gradient-to-r from-rose-300 to-amber-200"
                      : "w-2.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Cutout Showcase Stage */}
          <div className="col-span-6 flex items-center justify-center">
            <div className="relative flex h-[500px] w-full items-center justify-center">
              {/* Rotating holographic geometric ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="absolute h-[360px] w-[360px] rounded-full border border-dashed border-white/15"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute h-[290px] w-[290px] rounded-full border border-rose-200/20"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.82, rotate: -6, y: 30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.86, rotate: 6, y: -30 }}
                  transition={{ type: "spring", stiffness: 210, damping: 20 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="cutout-glow max-h-[430px] w-auto object-contain"
                  />
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="glass-panel -mt-4 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider text-white shadow-xl"
                  >
                    {current.stickerText}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Stacked Experience */}
      <div className="mx-auto max-w-2xl px-5 md:hidden">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-200/80">
            Seven Frames of Saheli
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
            Every Mood Is Magic
          </h2>
        </div>

        <div className="space-y-8">
          {SAHELI_CHAPTERS.map((chap, idx) => (
            <motion.div
              key={chap.id}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.05 * (idx % 2) }}
              className="glass-panel relative overflow-hidden rounded-3xl p-6"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl opacity-40"
                style={{ backgroundColor: chap.accentHex }}
              />
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
                <span>
                  {chap.moodEmoji} {chap.tag}
                </span>
                <span>{chap.index}</span>
              </div>

              <div className="my-5 flex justify-center">
                <img
                  src={chap.image}
                  alt={chap.title}
                  className="cutout-glow max-h-[260px] w-auto object-contain"
                />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                {chap.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-rose-200/90">
                {chap.subtitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {chap.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
