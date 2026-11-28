"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { ArrowRight, Grid, Heart, Layers, PartyPopper } from "lucide-react";
import { SAHELI_PROFILE, TWENTY_THREE_REASONS } from "@/data/saheli";
import { birthdayAudio } from "@/lib/audioSynth";

export function ReasonsAndFinaleSection() {
  const [cardIndex, setCardIndex] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const nextReason = () => {
    setCardIndex((prev) => (prev + 1) % TWENTY_THREE_REASONS.length);
    birthdayAudio.playSparkleChime(1.0 + (cardIndex % 5) * 0.07);
  };

  const launchFireworks = () => {
    birthdayAudio.playSparkleChime(1.25);
    const colors = ["#f4a8b8", "#f7dfb9", "#34d399", "#fb7185", "#c084fc"];
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.7 }, colors });
    window.setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 75,
        origin: { x: 0.15, y: 0.75 },
        colors,
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 75,
        origin: { x: 0.85, y: 0.75 },
        colors,
      });
    }, 260);
  };

  return (
    <section
      id="reasons-finale"
      className="relative z-10 mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-10"
    >
      {/* 23 Reasons Interactive Deck */}
      <div className="mb-24">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-rose-200/80">
              One for Every Year
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-5xl">
              23 Reasons I Adore You
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100 backdrop-blur-md transition hover:bg-white/20"
          >
            {viewAll ? (
              <>
                <Layers className="h-4 w-4" />
                <span>Card Deck Mode</span>
              </>
            ) : (
              <>
                <Grid className="h-4 w-4" />
                <span>View All 23</span>
              </>
            )}
          </button>
        </div>

        {!viewAll ? (
          <div className="mx-auto max-w-2xl py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={cardIndex}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex items-center gap-3">
                  <span className="font-clock text-sm font-bold uppercase tracking-[0.26em] text-amber-200">
                    Reason #{String(cardIndex + 1).padStart(2, "0")} / 23
                  </span>
                  <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
                </div>

                <p className="my-8 font-serif text-3xl italic leading-relaxed text-white sm:text-4xl">
                  &ldquo;{TWENTY_THREE_REASONS[cardIndex]}&rdquo;
                </p>

                <button
                  type="button"
                  onClick={nextReason}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-purple-400 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-[0_8px_28px_rgba(255,93,143,0.35)] transition hover:scale-105 active:scale-95"
                >
                  <span>Next Reason</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TWENTY_THREE_REASONS.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.025 }}
                className="relative pt-4"
              >
                <div className="absolute left-0 right-0 top-0 h-[1px] bg-gradient-to-r from-pink-400/40 via-amber-200/20 to-transparent" />
                <span className="font-clock text-xs font-bold uppercase tracking-[0.22em] text-rose-300">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-serif text-lg leading-relaxed text-white/90">
                  {reason}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Grand Couple Finale (Boxless Celestial Stage) */}
      <div className="relative py-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="relative flex justify-center md:col-span-5">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-dashed border-pink-300/30 sm:h-[360px] sm:w-[360px]"
            >
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_12px_#ffd166]" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute top-1/2 h-[240px] w-[240px] -translate-y-1/2 rounded-full border border-amber-200/20 sm:h-[290px] sm:w-[290px]"
            />

            <motion.img
              src="/photos/couple.png"
              alt="Saheli and me together"
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="cutout-glow relative z-10 max-h-[340px] w-auto object-contain sm:max-h-[390px]"
            />
          </div>

          <div className="text-center md:col-span-7 md:text-left">
            <span className="inline-flex items-center gap-2 font-clock text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/90">
              <span>20 · 08 · 2022 → Forever</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Happy 23rd Birthday,{" "}
              <span className="text-gradient-love">Saheli</span>
            </h2>

            <p className="mt-4 font-serif text-xl italic leading-relaxed text-white/85">
              &ldquo;Here&apos;s to every laugh we&apos;ve shared since August 20,
              2022, and to a thousand more birthdays celebrating you right by my
              side.&rdquo;
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <motion.button
                type="button"
                onClick={launchFireworks}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-cyan-300 px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_12px_40px_rgba(255,93,143,0.4)]"
              >
                <PartyPopper className="h-4 w-4" />
                <span>Launch Birthday Fireworks</span>
              </motion.button>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.26em] text-white/45">
              Crafted with endless love for {SAHELI_PROFILE.fullName} ·{" "}
              {SAHELI_PROFILE.birthDateDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
