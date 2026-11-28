"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import {
  Flame,
  MailOpen,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Wind,
} from "lucide-react";
import { LOVE_LETTER_PARAGRAPHS, SAHELI_PROFILE } from "@/data/saheli";
import { birthdayAudio } from "@/lib/audioSynth";

export function WishCakeSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showLottieBurst, setShowLottieBurst] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [breathLevel, setBreathLevel] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const blowHoldFramesRef = useRef(0);

  const stopMic = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    blowHoldFramesRef.current = 0;
    setMicActive(false);
    setBreathLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  const blowCandles = useCallback(() => {
    stopMic();
    setCandlesLit((prev) => {
      if (!prev) return prev;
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
      return false;
    });
  }, [stopMic]);

  const startMicBlowDetection = async () => {
    setMicError(null);
    if (micActive) {
      stopMic();
      return;
    }
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setMicError("Microphone not supported here — tap the cake to blow!");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.45;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const monitor = () => {
        analyser.getByteFrequencyData(data);
        // Blowing air creates broad low-to-mid frequency turbulence
        let sum = 0;
        const bins = Math.min(data.length, 36);
        for (let i = 0; i < bins; i++) {
          sum += data[i];
        }
        const normalized = Math.min(1, sum / (bins * 165));
        setBreathLevel(normalized);

        if (normalized > 0.34) {
          blowHoldFramesRef.current += 1;
        } else {
          blowHoldFramesRef.current = Math.max(0, blowHoldFramesRef.current - 1);
        }

        if (blowHoldFramesRef.current >= 10 || normalized > 0.62) {
          blowCandles();
          return;
        }

        rafRef.current = requestAnimationFrame(monitor);
      };

      rafRef.current = requestAnimationFrame(monitor);
    } catch {
      setMicError("Mic permission blocked — tap the cake or button to blow!");
      stopMic();
    }
  };

  const relight = () => {
    setCandlesLit(true);
    birthdayAudio.playSparkleChime(1.1);
  };

  return (
    <section
      id="make-a-wish"
      className="relative z-10 mx-auto max-w-5xl px-5 py-24 sm:px-10 sm:py-28"
    >
      <div className="relative flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-200/90">
          <Flame className="h-3.5 w-3.5 text-amber-300" />
          <span>The 23rd Birthday Ritual</span>
        </span>

        <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
          {candlesLit
            ? "Make a Secret Wish, Saheli"
            : "Your Wish Is Sent to the Stars ✨"}
        </h2>

        <p className="mt-2 max-w-lg text-sm text-white/65 sm:text-base">
          {candlesLit
            ? "Close your eyes, make your biggest 23rd birthday wish, and blow into your microphone (or tap the cake) to blow out the candles."
            : "The candles are out, the song is playing, and your birthday letter is unlocked below."}
        </p>

        {/* Interactive SVG Cake Stage with Celestial Orbit Halo */}
        <div className="relative my-10 flex h-72 w-full max-w-md items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-pink-300/25 sm:h-72 sm:w-72"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_12px_#ffd166]" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-52 w-52 rounded-full border border-amber-200/20 sm:h-56 sm:w-56"
          />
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
              aria-label={
                candlesLit ? "Blow out birthday candles" : "Relight candles"
              }
              className="group relative flex flex-col items-center focus:outline-none"
            >
              {/* Glowing 2 & 3 Candles */}
              <div className="relative z-10 -mb-3 flex items-end gap-8">
                {["2", "3"].map((digit, i) => (
                  <div key={digit} className="flex flex-col items-center">
                    <div className="relative flex h-9 w-6 items-end justify-center">
                      <AnimatePresence>
                        {candlesLit ? (
                          <motion.div
                            key="flame"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scaleX: [1, 1.12 - breathLevel * 0.35, 0.95, 1],
                              scaleY: Math.max(0.45, 1 - breathLevel * 0.55),
                              rotate:
                                breathLevel > 0.08
                                  ? 18 * breathLevel + (i === 0 ? 4 : -4)
                                  : [-3, 4, -2, 3, 0],
                              opacity: Math.max(0.45, 1 - breathLevel * 0.4),
                            }}
                            exit={{
                              scale: [1.3, 0],
                              y: -18,
                              opacity: 0,
                              transition: { duration: 0.35 },
                            }}
                            transition={{
                              duration: micActive ? 0.12 : 0.9 + i * 0.2,
                              repeat: micActive ? 0 : Infinity,
                              ease: "easeInOut",
                            }}
                            className="h-7 w-4 origin-bottom rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-white shadow-[0_0_24px_#fbbf24]"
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
                <ellipse
                  cx="140"
                  cy="134"
                  rx="122"
                  ry="12"
                  fill="#f7dfb9"
                  opacity="0.9"
                />
                <rect
                  x="44"
                  y="76"
                  width="192"
                  height="54"
                  rx="16"
                  fill="url(#cakeTier2)"
                />
                <path
                  d="M44 86 Q62 102 80 86 Q98 104 116 86 Q134 102 152 86 Q170 104 188 86 Q206 102 224 86 L236 86 L236 76 L44 76 Z"
                  fill="#fdf2f8"
                  opacity="0.92"
                />
                <rect
                  x="74"
                  y="34"
                  width="132"
                  height="44"
                  rx="14"
                  fill="url(#cakeTier1)"
                />
                <path
                  d="M74 44 Q88 58 102 44 Q116 58 130 44 Q144 58 158 44 Q172 58 186 44 Q198 54 206 44 L206 34 L74 34 Z"
                  fill="#fff1f2"
                />
                {[66, 96, 126, 156, 186, 214].map((cx) => (
                  <circle key={cx} cx={cx} cy="112" r="4" fill="#f7dfb9" />
                ))}
              </svg>
            </motion.button>
          </div>

          {/* Breath Level Meter when Mic is listening */}
          {candlesLit && micActive && (
            <div className="mb-5 w-full max-w-xs">
              <div className="mb-1.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-emerald-200">
                <span>Blow into your mic!</span>
                <span>{Math.round(breathLevel * 100)}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-amber-200 to-rose-400"
                  animate={{ width: `${Math.min(100, breathLevel * 140)}%` }}
                  transition={{ duration: 0.08 }}
                />
              </div>
            </div>
          )}

          {micError && (
            <p className="mb-4 text-xs text-rose-200/80">{micError}</p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {candlesLit ? (
              <>
                <motion.button
                  type="button"
                  onClick={startMicBlowDetection}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-md transition ${
                    micActive
                      ? "bg-emerald-400/25 text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.35)]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {micActive ? (
                    <>
                      <MicOff className="h-4 w-4 text-emerald-300" />
                      <span>Listening... (Stop)</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 text-amber-200" />
                      <span>Blow With Mic</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  onClick={blowCandles}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-200 via-rose-300 to-pink-400 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_10px_35px_rgba(247,223,185,0.35)]"
                >
                  <Wind className="h-4 w-4" />
                  <span>Tap to Blow Candles</span>
                </motion.button>
              </>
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
                <div className="rounded-3xl bg-gradient-to-br from-[#2a0838]/75 via-[#3d0d42]/70 to-[#220731]/75 p-6 shadow-[0_24px_70px_rgba(10,2,18,0.65)] backdrop-blur-2xl sm:p-10">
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
    </section>
  );
}
