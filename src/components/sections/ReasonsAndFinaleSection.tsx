"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { ArrowRight, Grid, Heart, Layers, PartyPopper } from "lucide-react";
import { SAHELI_PROFILE, TWENTY_THREE_REASONS } from "@/data/saheli";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";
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
            className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100 transition hover:bg-white/10"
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
          <div className="mx-auto max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={cardIndex}
                initial={{ opacity: 0, rotate: -4, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, rotate: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 4, y: -24, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 250, damping: 22 }}
              >
                <SpotlightCard
                  className="p-8 sm:p-10"
                  spotlightColor="rgba(244, 168, 184, 0.28)"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold uppercase tracking-[0.25em] text-amber-200">
                      Reason #{String(cardIndex + 1).padStart(2, "0")} / 23
                    </span>
                    <Heart className="h-5 w-5 fill-rose-400 text-rose-400" />
                  </div>

                  <p className="my-8 font-serif text-2xl italic leading-relaxed text-white sm:text-3xl">
                    &ldquo;{TWENTY_THREE_REASONS[cardIndex]}&rdquo;
                  </p>

                  <button
                    type="button"
                    onClick={nextReason}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-200 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-obsidian transition hover:scale-105 active:scale-95"
                  >
                    <span>Next Reason</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TWENTY_THREE_REASONS.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.025 }}
              >
                <SpotlightCard className="h-full p-5">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-rose-300">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 font-serif text-lg leading-relaxed text-white/90">
                    {reason}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Grand Couple Finale */}
      <SpotlightCard
        className="relative overflow-hidden p-7 sm:p-12"
        spotlightColor="rgba(16, 185, 129, 0.24)"
        tiltStrength={4}
      >
        <BorderBeam duration={8} colorFrom="#34d399" colorTo="#f4a8b8" />

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5 flex justify-center">
            <motion.img
              src="/photos/couple.png"
              alt="Saheli and me together"
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="cutout-glow max-h-[320px] w-auto object-contain sm:max-h-[360px]"
            />
          </div>

          <div className="md:col-span-7 text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-200">
              <span>20 · 08 · 2020 → Forever</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Happy 23rd Birthday,{" "}
              <span className="text-gradient-love">Saheli</span>
            </h2>

            <p className="mt-4 font-serif text-xl italic leading-relaxed text-white/85">
              &ldquo;Here&apos;s to every laugh we&apos;ve shared since August 20,
              2020, and to a thousand more birthdays celebrating you right by my
              side.&rdquo;
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <motion.button
                type="button"
                onClick={launchFireworks}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-300 via-amber-200 to-rose-300 px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_12px_40px_rgba(52,211,153,0.3)]"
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
      </SpotlightCard>
    </section>
  );
}
