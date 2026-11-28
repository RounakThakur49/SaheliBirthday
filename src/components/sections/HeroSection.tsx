"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { motion } from "motion/react";
import { ArrowDown, CalendarHeart, Sparkles } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { Meteors, SparklesText } from "@/components/ui/MotionPrimitives";
import { ModernCountdown } from "@/components/ui/ModernCountdown";

const HeroOrbScene = dynamic(
  () => import("@/components/three/HeroOrbScene").then((m) => m.HeroOrbScene),
  { ssr: false }
);

function getBirthdayCountdown() {
  const now = new Date();
  // Target: 29 Nov 2026 00:00:00 local time
  const target = new Date(2026, 10, 29, 0, 0, 0);
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    const endOfDay = new Date(2026, 10, 30, 0, 0, 0);
    if (now.getTime() < endOfDay.getTime()) {
      return { isToday: true, days: 0, hours: 0, mins: 0, secs: 0 };
    }
    return { isToday: false, passed: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { isToday: false, passed: false, days, hours, mins, secs };
}

export function HeroSection({ entered }: { entered: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleCharsRef = useRef<HTMLSpanElement[]>([]);
  const [countdown, setCountdown] = useState(getBirthdayCountdown);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getBirthdayCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleCharsRef.current,
        {
          y: 90,
          opacity: 0,
          rotateX: -75,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.05,
          stagger: 0.04,
          ease: "power4.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".hero-stagger",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.45,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [entered]);

  const nameLetters = SAHELI_PROFILE.fullName.toUpperCase().split("");
  titleCharsRef.current = [];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pb-10 pt-8 sm:px-10 lg:px-16 lg:pt-20"
    >
      <Meteors count={14} />

      {/* Top editorial bar (clean, boxless) */}
      <header className="hero-stagger relative z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.26em] text-rose-100/90">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>Saheli · XXIII</span>
        </div>

        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-emerald-200/85">
          <CalendarHeart className="h-3.5 w-3.5 text-rose-300" />
          <span>29 · 11 · 2003 — 29 · 11 · 2026</span>
        </div>
      </header>

      {/* Center hero stage */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-6">
        {/* Left kinetic typography */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <p className="hero-stagger text-xs font-semibold uppercase tracking-[0.34em] text-rose-200/90">
            Happy 23rd Birthday
          </p>

          <h1
            className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl"
            style={{ perspective: "900px" }}
          >
            <SparklesText>
              <span className="inline-flex flex-wrap justify-center lg:justify-start">
                {nameLetters.map((char, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      if (el) titleCharsRef.current.push(el);
                    }}
                    className={`inline-block ${
                      char === " " ? "w-4 sm:w-6" : "text-gradient-love"
                    }`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
            </SparklesText>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-white/85 sm:text-2xl">
            &ldquo;Twenty-three years of lighting up the world, and over four
            unforgettable years of lighting up mine.&rdquo;
          </p>

          {/* Live countdown or Birthday Day status (boxless) */}
          <div className="hero-stagger mt-7 w-full max-w-lg">
            {countdown.isToday ? (
              <div className="text-center lg:text-left">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
                  29 November 2026
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-gradient-love sm:text-3xl">
                  Today Is All About You, Saheli! 🎂✨
                </p>
              </div>
            ) : !countdown.passed ? (
              <div className="flex flex-col items-center lg:items-start">
                <p className="mb-1.5 text-[11px] uppercase tracking-[0.26em] text-rose-200/80">
                  Countdown to Midnight · 29 Nov 2026
                </p>
                <ModernCountdown
                  days={countdown.days}
                  hours={countdown.hours}
                  mins={countdown.mins}
                  secs={countdown.secs}
                  compact
                />
              </div>
            ) : (
              <p className="font-display text-xl font-bold text-gradient-love">
                Celebrating Chapter 23 of Saheli Paul ✨
              </p>
            )}
          </div>

          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#pinned-story"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-purple-400 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_10px_38px_rgba(255,93,143,0.45)] transition hover:scale-105"
            >
              <span>Begin Her Story</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </a>

            <a
              href="#make-a-wish"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-100 backdrop-blur-md transition hover:bg-white/20"
            >
              <span>Blow Out 23 Candles 🎂</span>
            </a>
          </div>
        </div>

        {/* Right 3D R3F Halo + Celestial Rings + Full Floating Cake Cutout */}
        <div className="order-1 relative flex h-[400px] items-center justify-center sm:h-[490px] lg:order-2 lg:col-span-5 lg:h-[580px]">
          <HeroOrbScene />

          {/* Matching IntroCurtain celestial rings & XXIII watermark behind cutout */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="select-none font-display text-[110px] font-extrabold tracking-widest text-white/[0.04] sm:text-[150px]">
              XXIII
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-pink-300/35 sm:h-[380px] sm:w-[380px]"
            >
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_14px_#ffd166]" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 19, repeat: Infinity, ease: "linear" }}
              className="absolute h-[230px] w-[230px] rounded-full border border-amber-200/25 sm:h-[310px] sm:w-[310px]"
            >
              <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_12px_#72efdd]" />
            </motion.div>
          </div>

          {/* Floating cutout photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={
              entered
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.85 }
            }
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center"
          >
            <motion.img
              src="/photos/cake.png"
              alt="Saheli holding her birthday cake"
              animate={{ y: [0, -14, 0], rotate: [-1, 1.5, -1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="cutout-glow max-h-[360px] w-auto object-contain sm:max-h-[450px] lg:max-h-[520px]"
            />
          </motion.div>

          {/* Boxless floating captions */}
          <motion.span
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-2 top-8 z-20 font-clock text-xs font-semibold uppercase tracking-[0.2em] text-amber-200 drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:left-4"
          >
            ✨ Turning 23
          </motion.span>

          <motion.span
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-10 right-2 z-20 font-clock text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:right-4"
          >
            ♥ Since 20 · 08 · 2022
          </motion.span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-stagger relative z-20 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.28em] text-white/50">
        <span className="h-[1px] w-10 bg-white/25" />
        <span>Scroll smoothly</span>
        <span className="h-[1px] w-10 bg-white/25" />
      </div>
    </section>
  );
}
