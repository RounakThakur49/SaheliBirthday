"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { Eye, Lock, Sparkles } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { birthdayAudio } from "@/lib/audioSynth";
import { Meteors } from "@/components/ui/MotionPrimitives";

interface CountdownState {
  unlocked: boolean;
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function getCountdownToBirthday(): CountdownState {
  const target = new Date(SAHELI_PROFILE.nextBirthdayISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { unlocked: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  return {
    unlocked: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/[0.04] px-2.5 py-2.5 shadow-inner backdrop-blur-md sm:px-4 sm:py-3.5">
      <div className="relative h-8 overflow-hidden sm:h-11">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="block font-display text-2xl font-extrabold text-gradient-love sm:text-3xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-white/55">
        {label}
      </span>
    </div>
  );
}

export function IntroCurtain({ onEnter }: { onEnter: () => void }) {
  const [visible, setVisible] = useState(true);
  const [ageCount, setAgeCount] = useState(0);
  const [countdown, setCountdown] = useState<CountdownState>(
    getCountdownToBirthday
  );
  const [hasPreviewParam, setHasPreviewParam] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") {
      setHasPreviewParam(true);
    }

    const tick = window.setInterval(() => {
      setCountdown(getCountdownToBirthday());
    }, 1000);

    let current = 0;
    const ageTimer = window.setInterval(() => {
      current += 1;
      setAgeCount(current);
      if (current >= SAHELI_PROFILE.milestoneAge) {
        window.clearInterval(ageTimer);
      }
    }, 45);

    return () => {
      window.clearInterval(tick);
      window.clearInterval(ageTimer);
    };
  }, []);

  const canEnter = countdown.unlocked;

  const handleUnlock = () => {
    birthdayAudio.startAmbient();
    birthdayAudio.playSparkleChime(1.2);
    confetti({
      particleCount: 105,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#f4a8b8", "#f7dfb9", "#34d399", "#fb7185", "#ffffff"],
    });
    setVisible(false);
    onEnter();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(18px)",
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[#07050c] px-5 py-6 text-center"
        >
          <Meteors count={10} />

          {/* Ambient radial glow */}
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(244,168,184,0.18)_0%,rgba(16,185,129,0.08)_38%,transparent_70%)]" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 my-auto flex w-full max-w-xl flex-col items-center"
          >
            {/* Saheli's Glowing Portrait Halo */}
            <div className="relative mb-3 flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-rose-300/45"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-emerald-300/35"
              />
              <div className="relative flex h-24 w-24 items-end justify-center overflow-hidden rounded-full border border-rose-200/40 bg-gradient-to-b from-rose-400/20 via-purple-900/25 to-emerald-500/20 shadow-[0_0_35px_rgba(244,168,184,0.35)] sm:h-32 sm:w-32">
                <img
                  src="/photos/flower-closeup.png"
                  alt="Saheli Paul"
                  className="h-full w-full object-cover object-top scale-110"
                />
              </div>
              <motion.span
                animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute -right-1 top-3 text-lg"
              >
                ✨
              </motion.span>
            </div>

            <p className="text-[11px] uppercase tracking-[0.36em] text-rose-200/85">
              {SAHELI_PROFILE.birthDateDisplay} — Chapter{" "}
              {ageCount.toString().padStart(2, "0")}
            </p>

            <h1 className="mt-2 font-serif text-4xl font-semibold italic tracking-tight text-white sm:text-5xl">
              For <span className="text-gradient-love">Saheli Paul</span>
            </h1>

            <p className="mt-2 max-w-md text-xs text-white/65 sm:text-sm">
              {canEnter
                ? "The countdown hit zero! Your 23rd birthday universe is officially unlocked."
                : "Something magical is waiting for you. Come back when the midnight countdown reaches zero."}
            </p>

            {/* Live Gate Countdown */}
            <div className="mt-5 w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-xl sm:p-5">
              <div className="mb-3 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-200/90">
                {canEnter ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                    <span>29 November 2026 · Unlocked ✨</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5 text-rose-300" />
                    <span>Unlocks at Midnight · 29 Nov 2026</span>
                  </>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                <CountdownBox value={countdown.days} label="Days" />
                <CountdownBox value={countdown.hours} label="Hours" />
                <CountdownBox value={countdown.mins} label="Mins" />
                <CountdownBox value={countdown.secs} label="Secs" />
              </div>
            </div>

            {/* Enter Button: Unlocked at zero, locked beforehand */}
            {canEnter ? (
              <motion.button
                type="button"
                onClick={handleUnlock}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full border border-rose-200/45 bg-gradient-to-r from-rose-400/30 via-amber-200/25 to-emerald-400/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_45px_rgba(244,168,184,0.38)] backdrop-blur-xl transition"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <Sparkles className="h-4 w-4 text-amber-200" />
                <span>Enter Her Universe</span>
              </motion.button>
            ) : (
              <div className="mt-5 flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/45 backdrop-blur-xl"
                >
                  <Lock className="h-3.5 w-3.5 text-rose-300/70" />
                  <span>Locked Until 00:00:00</span>
                </button>

                {(SAHELI_PROFILE.showCreatorPreviewButton || hasPreviewParam) && (
                  <button
                    type="button"
                    onClick={handleUnlock}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/50 transition hover:bg-white/5 hover:text-rose-200"
                  >
                    <Eye className="h-3 w-3" />
                    <span>Creator Preview</span>
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
