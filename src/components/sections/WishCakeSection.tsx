"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { Flame, MailOpen, RotateCcw, Sparkles, Wind } from "lucide-react";
import { LOVE_LETTER_PARAGRAPHS, SAHELI_PROFILE } from "@/data/saheli";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { birthdayAudio } from "@/lib/audioSynth";

export function WishCakeSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showLottieBurst, setShowLottieBurst] = useState(false);

  const blowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowLottieBurst(true);
    birthdayAudio.playHappyBirthdayMelody();

    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.62 },
      colors: ["#f4a8b8", "#f7dfb9", "#34d399", "#fb7185", "#c084fc"],
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 65,
        origin: { x: 0.1, y: 0.7 },
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 65,
        origin: { x: 0.9, y: 0.7 },
      });
    }, 350);

    window.setTimeout(() => setShowLottieBurst(false), 1800);
  };

  const relight = () => {
    setCandlesLit(true);
    birthdayAudio.playSparkleChime(1.1);
  };

  return (
    <section
      id="make-a-wish"
      className="relative z-10 mx-auto max-w-5xl px-5 py-24 sm:px-10 sm:py-32"
    >
      <SpotlightCard
        className="relative overflow-hidden p-6 sm:p-12"
        spotlightColor="rgba(247, 223, 185, 0.2)"
        tiltStrength={4}
      >
        <BorderBeam duration={9} colorFrom="#f7dfb9" colorTo="#fb7185" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-300/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-100">
            <Flame className="h-3.5 w-3.5 text-amber-300" />
            <span>The 23rd Birthday Ritual</span>
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {candlesLit
              ? "Make a Secret Wish, Saheli"
              : "Your Wish Is Sent to the Stars ✨"}
          </h2>

          <p className="mt-2 max-w-lg text-sm text-white/65 sm:text-base">
            {candlesLit
              ? "Close your eyes, make your biggest 23rd birthday wish, and tap the cake or button below to blow out the candles."
              : "The candles are out, the song is playing, and your birthday letter is unlocked below."}
          </p>

          {/* Interactive SVG + Lottie Cake Stage */}
          <div className="relative my-8 flex h-64 w-full max-w-sm items-center justify-center">
            {showLottieBurst && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * 130,
                        y: Math.sin(angle) * 130,
                        scale: [0.5, 1.3, 0],
                        opacity: [1, 1, 0],
                      }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className="absolute text-xl"
                    >
                      {i % 3 === 0 ? "✨" : i % 3 === 1 ? "💖" : "🌸"}
                    </motion.span>
                  );
                })}
              </div>
            )}

            <motion.button
              type="button"
              onClick={candlesLit ? blowCandles : relight}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label={candlesLit ? "Blow out birthday candles" : "Relight candles"}
              className="group relative flex flex-col items-center focus:outline-none"
            >
              {/* Glowing 2 & 3 Candles */}
              <div className="relative z-10 -mb-3 flex items-end gap-8">
                {["2", "3"].map((digit, i) => (
                  <div key={digit} className="flex flex-col items-center">
                    {/* Flame or smoke */}
                    <div className="relative h-9 w-6 flex items-end justify-center">
                      <AnimatePresence>
                        {candlesLit ? (
                          <motion.div
                            key="flame"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: [1, 1.15, 0.96, 1.1, 1],
                              rotate: [-3, 4, -2, 3, 0],
                              opacity: 1,
                            }}
                            exit={{
                              scale: [1.3, 0],
                              y: -18,
                              opacity: 0,
                              transition: { duration: 0.35 },
                            }}
                            transition={{
                              duration: 0.9 + i * 0.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="h-7 w-4 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-white shadow-[0_0_24px_#fbbf24]"
                          />
                        ) : (
                          <motion.div
                            key="smoke"
                            initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
                            animate={{ opacity: 0, y: -32, scale: 1.6 }}
                            transition={{ duration: 1.3 }}
                            className="h-5 w-3 rounded-full bg-white/40 blur-[3px]"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                    {/* Number Candle */}
                    <span className="font-display text-4xl font-extrabold text-gradient-love drop-shadow-[0_4px_10px_rgba(244,168,184,0.5)]">
                      {digit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Multi-tier Designer Birthday Cake SVG */}
              <svg
                viewBox="0 0 280 150"
                className="h-44 w-64 drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)] sm:h-48 sm:w-72"
              >
                <defs>
                  <linearGradient id="cakeTier1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fbcfe8" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                  <linearGradient id="cakeTier2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4c1d3d" />
                    <stop offset="100%" stopColor="#881337" />
                  </linearGradient>
                </defs>
                {/* Plate */}
                <ellipse cx="140" cy="134" rx="122" ry="12" fill="#f7dfb9" opacity="0.9" />
                {/* Bottom Tier */}
                <rect x="44" y="76" width="192" height="54" rx="16" fill="url(#cakeTier2)" />
                {/* Frosting drip bottom */}
                <path
                  d="M44 86 Q62 102 80 86 Q98 104 116 86 Q134 102 152 86 Q170 104 188 86 Q206 102 224 86 L236 86 L236 76 L44 76 Z"
                  fill="#fdf2f8"
                  opacity="0.92"
                />
                {/* Top Tier */}
                <rect x="74" y="34" width="132" height="44" rx="14" fill="url(#cakeTier1)" />
                <path
                  d="M74 44 Q88 58 102 44 Q116 58 130 44 Q144 58 158 44 Q172 58 186 44 Q198 54 206 44 L206 34 L74 34 Z"
                  fill="#fff1f2"
                />
                {/* Decorative pearls */}
                {[66, 96, 126, 156, 186, 214].map((cx) => (
                  <circle key={cx} cx={cx} cy="112" r="4" fill="#f7dfb9" />
                ))}
              </svg>
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {candlesLit ? (
              <motion.button
                type="button"
                onClick={blowCandles}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-200 via-rose-300 to-pink-400 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_10px_35px_rgba(247,223,185,0.35)]"
              >
                <Wind className="h-4 w-4" />
                <span>Blow Out 23 Candles</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={relight}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Relight Candles</span>
              </motion.button>
            )}
          </div>

          {/* Unlocked Love Letter Reveal */}
          <AnimatePresence>
            {!candlesLit && (
              <motion.div
                initial={{ opacity: 0, y: 28, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -16, height: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 w-full max-w-2xl overflow-hidden text-left"
              >
                <div className="rounded-3xl border border-rose-200/25 bg-black/45 p-6 shadow-2xl backdrop-blur-xl sm:p-9">
                  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-200">
                      <MailOpen className="h-4 w-4 text-amber-200" />
                      <span>A Birthday Letter for Saheli</span>
                    </div>
                    <Sparkles className="h-4 w-4 text-emerald-300" />
                  </div>

                  <div className="space-y-4 font-serif text-lg leading-relaxed text-white/90 sm:text-xl">
                    {LOVE_LETTER_PARAGRAPHS.map((para, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.14 }}
                        className={i === 0 ? "text-2xl italic text-rose-200" : ""}
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <p className="mt-6 text-right font-serif text-xl italic text-amber-200">
                    — {SAHELI_PROFILE.signOff}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SpotlightCard>
    </section>
  );
}
