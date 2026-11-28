"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import confetti from "canvas-confetti";
import { Lock, Sparkles } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { birthdayAudio } from "@/lib/audioSynth";
import { Meteors, SparklesText } from "@/components/ui/MotionPrimitives";
import { ModernCountdown } from "@/components/ui/ModernCountdown";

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

const FLOATING_SPARKS = [
  { id: 0, left: "10%", top: "24%", size: 16, delay: 0.2, duration: 5.2, color: "#ffd166", front: true },
  { id: 1, left: "86%", top: "22%", size: 20, delay: 1.1, duration: 6.0, color: "#ff75a0", front: true },
  { id: 2, left: "18%", top: "54%", size: 13, delay: 2.0, duration: 4.8, color: "#c77dff", front: false },
  { id: 3, left: "80%", top: "48%", size: 15, delay: 0.6, duration: 5.5, color: "#72efdd", front: true },
  { id: 4, left: "26%", top: "14%", size: 12, delay: 1.5, duration: 6.4, color: "#f7dfb9", front: false },
  { id: 5, left: "72%", top: "15%", size: 18, delay: 2.4, duration: 5.7, color: "#ff5d8f", front: false },
  { id: 6, left: "6%", top: "40%", size: 14, delay: 0.9, duration: 6.1, color: "#ffd166", front: true },
  { id: 7, left: "92%", top: "38%", size: 14, delay: 1.8, duration: 5.0, color: "#f4a8b8", front: false },
];

const FLOATING_PETALS = [
  { id: 0, left: "14%", delay: 0, duration: 9.5, drift: 45, size: 12, color: "from-pink-300/80 to-rose-400/40" },
  { id: 1, left: "28%", delay: 2.2, duration: 11, drift: -38, size: 10, color: "from-amber-200/75 to-pink-300/35" },
  { id: 2, left: "44%", delay: 4.1, duration: 10, drift: 32, size: 11, color: "from-fuchsia-300/75 to-purple-400/30" },
  { id: 3, left: "62%", delay: 1.3, duration: 10.5, drift: -46, size: 13, color: "from-rose-300/80 to-amber-200/35" },
  { id: 4, left: "78%", delay: 3.4, duration: 9.2, drift: 40, size: 11, color: "from-pink-200/80 to-fuchsia-400/35" },
  { id: 5, left: "88%", delay: 5.0, duration: 11.5, drift: -30, size: 10, color: "from-amber-200/75 to-rose-300/35" },
];

export function IntroCurtain({ onEnter }: { onEnter: () => void }) {
  const [visible, setVisible] = useState(true);
  const [ageCount, setAgeCount] = useState(0);
  const [countdown, setCountdown] = useState<CountdownState>(
    getCountdownToBirthday
  );

  // Multi-depth pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 });

  const bgX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const cutoutX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const cutoutY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const cutoutTiltY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const cutoutTiltX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const fgX = useTransform(smoothX, [-0.5, 0.5], [-34, 34]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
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
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(18px)",
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-br from-[#1d0527] via-[#310838] to-[#13041e] text-center"
        >
          {/* Layer 0: Shooting Meteors & Breathing Aurora Blobs */}
          <Meteors count={14} />

          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.65, 0.95, 0.65],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,77,141,0.34)_0%,transparent_46%),radial-gradient(circle_at_24%_22%,rgba(255,209,102,0.22)_0%,transparent_44%),radial-gradient(circle_at_78%_35%,rgba(199,125,255,0.28)_0%,transparent_48%)]"
          />

          {/* Layer 1: Behind-Cutout Celestial Rings, Spotlight & Giant Editorial Watermark */}
          <motion.div
            style={{ x: bgX, y: bgY }}
            className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center overflow-hidden lg:translate-x-[16vw]"
          >
            {/* Giant translucent watermark behind Saheli */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[9vh] select-none font-display text-[19vw] font-extrabold uppercase leading-none tracking-[0.06em] text-white/[0.04] sm:top-[6vh] sm:text-[14vw]"
            >
              XXIII
            </motion.div>

            {/* Warm radiant halo directly behind her portrait */}
            <motion.div
              animate={{
                scale: [0.95, 1.08, 0.95],
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[8vh] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,117,160,0.42)_0%,rgba(255,209,102,0.22)_38%,rgba(199,125,255,0.1)_65%,transparent_75%)] blur-2xl sm:top-[6vh] sm:h-[540px] sm:w-[540px] lg:h-[640px] lg:w-[640px]"
            />

            {/* Outer rotating dashed celestial ring with orbiting gems */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute top-[9vh] h-[330px] w-[330px] rounded-full border border-dashed border-pink-300/35 sm:top-[7vh] sm:h-[500px] sm:w-[500px] lg:h-[600px] lg:w-[600px]"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_16px_#ffd166]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-pink-300 shadow-[0_0_14px_#ff75a0]" />
            </motion.div>

            {/* Inner counter-rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[12.5vh] h-[270px] w-[270px] rounded-full border border-amber-200/25 sm:top-[11vh] sm:h-[420px] sm:w-[420px] lg:h-[510px] lg:w-[510px]"
            >
              <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_12px_#72efdd]" />
            </motion.div>

            {/* Back-depth starlight sparkles */}
            {FLOATING_SPARKS.filter((s) => !s.front).map((sp) => (
              <motion.svg
                key={`bg-sp-${sp.id}`}
                viewBox="0 0 24 24"
                width={sp.size}
                height={sp.size}
                style={{ left: sp.left, top: sp.top }}
                className="absolute opacity-80"
                animate={{
                  scale: [0.5, 1.25, 0.5],
                  rotate: [0, 90, 180],
                  opacity: [0.2, 0.85, 0.2],
                }}
                transition={{
                  duration: sp.duration,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
                  fill={sp.color}
                />
              </motion.svg>
            ))}
          </motion.div>

          {/* Layer 2: Fullscreen Animated Portrait Cutout (100% visible, unmasked) */}
          <motion.div
            style={{
              x: cutoutX,
              y: cutoutY,
              rotateY: cutoutTiltY,
              rotateX: cutoutTiltX,
              transformPerspective: 1200,
            }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex items-end justify-center lg:justify-end lg:pr-[6vw] xl:pr-[10vw]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.12, y: 50, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-end justify-center"
            >
              {/* Soft breathing levitation */}
              <motion.div
                animate={{ y: [0, -10, 0], scale: [1, 1.016, 1] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* Pulsing silhouette backlight glow */}
                <motion.div
                  animate={{ opacity: [0.45, 0.8, 0.45] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-10 top-[18%] bottom-[12%] -z-10 rounded-full bg-gradient-to-b from-pink-400/35 via-amber-300/20 to-purple-500/30 blur-3xl"
                />

                <img
                  src="/photos/flower-closeup.png"
                  alt="Saheli Paul"
                  draggable={false}
                  className="h-[82vh] w-auto max-w-none select-none object-contain object-bottom drop-shadow-[0_0_40px_rgba(255,93,143,0.45)] sm:h-[90vh] lg:h-[95vh] xl:h-[98vh]"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Layer 3: Gentle Bottom Edge Readability Tint (mobile only) + Foreground Petals & Sparkles */}
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[15] h-[26vh] bg-gradient-to-t from-[#13041e]/80 via-[#13041e]/30 to-transparent lg:hidden" />

          <motion.div
            style={{ x: fgX, y: fgY }}
            className="pointer-events-none fixed inset-0 z-[16] overflow-hidden"
          >
            {FLOATING_SPARKS.filter((s) => s.front).map((sp) => (
              <motion.svg
                key={`fg-sp-${sp.id}`}
                viewBox="0 0 24 24"
                width={sp.size}
                height={sp.size}
                style={{ left: sp.left, top: sp.top }}
                className="absolute drop-shadow-[0_0_8px_rgba(255,209,102,0.6)]"
                animate={{
                  scale: [0.45, 1.35, 0.45],
                  rotate: [0, -90, -180],
                  opacity: [0.25, 1, 0.25],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: sp.duration,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
                  fill={sp.color}
                />
              </motion.svg>
            ))}

            {FLOATING_PETALS.map((petal) => (
              <motion.div
                key={`petal-${petal.id}`}
                style={{
                  left: petal.left,
                  width: petal.size,
                  height: petal.size * 1.45,
                }}
                initial={{ y: "105vh", opacity: 0, rotate: 0 }}
                animate={{
                  y: ["105vh", "-12vh"],
                  x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
                  rotate: [0, 140, 290, 420],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className={`absolute rounded-[70%_30%_70%_30%/60%_40%_60%_40%] bg-gradient-to-br ${petal.color} blur-[0.4px] shadow-[0_0_12px_rgba(255,117,160,0.45)]`}
              />
            ))}
          </motion.div>

          {/* Layer 4: Interactive Foreground Typography & Boxless Countdown */}
          <div className="relative z-20 flex h-full w-full flex-col items-center overflow-y-auto px-5 pb-5 pt-16 sm:px-8 sm:pb-8 lg:items-start lg:justify-center lg:pl-[7vw] lg:pr-10 xl:pl-[10vw]">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-auto flex w-full max-w-xl flex-col items-center text-center lg:my-auto lg:items-start lg:text-left"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.36em] text-rose-200/90 drop-shadow-[0_2px_12px_rgba(15,3,24,0.95)] sm:text-xs">
                {SAHELI_PROFILE.birthDateDisplay} — Chapter{" "}
                {ageCount.toString().padStart(2, "0")}
              </p>

              <h1 className="mt-2 font-serif text-4xl font-semibold italic tracking-tight text-white drop-shadow-[0_6px_28px_rgba(15,3,24,0.95)] sm:text-6xl xl:text-7xl">
                <SparklesText>
                  For <span className="text-gradient-love">Saheli Paul</span>
                </SparklesText>
              </h1>

              <p className="mt-2 max-w-md text-xs text-white/80 drop-shadow-[0_2px_14px_rgba(12,2,20,0.95)] sm:text-sm">
                {canEnter
                  ? "The countdown hit zero! Your 23rd birthday universe is officially unlocked."
                  : "Something magical is waiting for you. Come back when the midnight countdown reaches zero."}
              </p>

              {/* Boxless Modern Rolling Countdown */}
              <ModernCountdown
                days={countdown.days}
                hours={countdown.hours}
                mins={countdown.mins}
                secs={countdown.secs}
                unlocked={canEnter}
                className="mt-4 lg:mt-6 lg:items-start"
              />

              {/* Enter / Lock Status (clean, minimal, no heavy outlines) */}
              {canEnter ? (
                <motion.button
                  type="button"
                  onClick={handleUnlock}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative mt-5 inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-rose-400/40 via-amber-200/30 to-emerald-400/40 px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_45px_rgba(244,168,184,0.42)] backdrop-blur-xl transition sm:text-sm"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  <Sparkles className="h-4 w-4 text-amber-200" />
                  <span>Enter Her Universe</span>
                </motion.button>
              ) : (
                <div className="mt-4 flex flex-wrap items-center justify-center lg:mt-5 lg:justify-start">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200/75 drop-shadow-[0_2px_10px_rgba(12,2,20,0.95)]">
                    <Lock className="h-3.5 w-3.5 text-rose-300" />
                    <span>Unlocks at 00:00:00 · 29 Nov 2026</span>
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
