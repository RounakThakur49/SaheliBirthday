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
                Eight Frames of Saheli
              </span>
              <span className="h-[1px] flex-1 bg-white/15" />
              <span className="font-clock text-sm font-bold text-amber-200">
                {current.index} / {String(SAHELI_CHAPTERS.length).padStart(2, "0")}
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
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em]"
                  style={{ color: current.accentHex }}
                >
                  <span>{current.moodEmoji}</span>
                  <span>{current.tag}</span>
                </span>

                <h2 className="mt-4 font-display text-5xl font-extrabold leading-tight text-white lg:text-6xl">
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
            <div className="relative flex h-[520px] w-full items-center justify-center">
              {/* Rotating holographic geometric ring + orbital node */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                className="absolute h-[390px] w-[390px] rounded-full border border-dashed border-pink-300/25"
              >
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_14px_#ffd166]" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute h-[310px] w-[310px] rounded-full border border-amber-200/20"
              >
                <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300 shadow-[0_0_12px_#ff75a0]" />
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.86, rotate: -4, y: 26 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, rotate: 4, y: -26 }}
                  transition={{ type: "spring", stiffness: 210, damping: 20 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className={`cutout-glow max-h-[450px] w-auto object-contain ${
                      current.image.endsWith(".jpg") ? "rounded-[2rem]" : ""
                    }`}
                  />
                  <motion.span
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="mt-3 font-clock text-xs font-semibold uppercase tracking-[0.24em] text-amber-200/90 drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]"
                  >
                    {current.stickerText}
                  </motion.span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Stacked Experience (Open, boxless) */}
      <div className="mx-auto max-w-2xl px-5 md:hidden">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-200/80">
            Eight Frames of Saheli
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
            Every Mood Is Magic
          </h2>
        </div>

        <div className="space-y-14">
          {SAHELI_CHAPTERS.map((chap, idx) => (
            <motion.div
              key={chap.id}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.05 * (idx % 2) }}
              className="relative flex flex-col items-center text-center"
            >
              <div
                className="pointer-events-none absolute top-10 -z-10 h-52 w-52 rounded-full opacity-40 blur-3xl"
                style={{ backgroundColor: chap.accentHex }}
              />
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/65">
                <span>
                  {chap.moodEmoji} {chap.tag}
                </span>
                <span className="text-white/30">·</span>
                <span className="font-clock text-amber-200">{chap.index}</span>
              </div>

              <div className="my-5 flex justify-center">
                <img
                  src={chap.image}
                  alt={chap.title}
                  className={`cutout-glow max-h-[300px] w-auto object-contain ${
                    chap.image.endsWith(".jpg") ? "rounded-[1.75rem]" : ""
                  }`}
                />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                {chap.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-rose-200/90">
                {chap.subtitle}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
                {chap.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
