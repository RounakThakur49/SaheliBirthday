"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { motion } from "motion/react";
import { ArrowDown, CalendarHeart, Sparkles } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { Meteors, SparklesText } from "@/components/ui/MotionPrimitives";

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

      {/* Top editorial bar */}
      <header className="hero-stagger relative z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-[0.22em] text-rose-100 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>Saheli · XXIII</span>
        </div>

        <div className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.18em] text-emerald-200/90 uppercase">
          <CalendarHeart className="h-3.5 w-3.5 text-rose-300" />
          <span>29 · 11 · 2003 — 29 · 11 · 2026</span>
        </div>
      </header>

      {/* Center hero stage */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-6">
        {/* Left kinetic typography */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.26em] text-rose-200">
            <span>Happy 23rd Birthday</span>
          </div>

          <h1
            className="mt-5 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl"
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
            &ldquo;Twenty-three years of lighting up the world, and over six
            unforgettable years of lighting up mine.&rdquo;
          </p>

          {/* Live countdown or Birthday Day status */}
          <div className="hero-stagger mt-7 w-full max-w-lg">
            {countdown.isToday ? (
              <div className="glass-panel rounded-2xl border-rose-300/40 bg-rose-500/15 px-5 py-4 text-center lg:text-left">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
                  29 November 2026
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  Today Is All About You, Saheli! 🎂✨
                </p>
              </div>
            ) : !countdown.passed ? (
              <div className="glass-panel rounded-2xl px-4 py-3.5">
                <p className="mb-2 text-[11px] uppercase tracking-[0.26em] text-rose-200/80">
                  Countdown to Midnight · 29 Nov 2026
                </p>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: "Days", val: countdown.days },
                    { label: "Hours", val: countdown.hours },
                    { label: "Mins", val: countdown.mins },
                    { label: "Secs", val: countdown.secs },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-white/[0.04] px-2 py-2 border border-white/10"
                    >
                      <div className="font-display text-xl font-bold text-amber-100 sm:text-2xl">
                        {String(item.val).padStart(2, "0")}
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/55">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-panel rounded-2xl px-5 py-4">
                <p className="font-display text-lg font-bold text-amber-100">
                  Celebrating Chapter 23 of Saheli Paul ✨
                </p>
              </div>
            )}
          </div>

          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#pinned-story"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-200 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_10px_35px_rgba(244,168,184,0.35)] transition hover:scale-105"
            >
              <span>Begin Her Story</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </a>

            <a
              href="#make-a-wish"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-100 transition hover:bg-white/10"
            >
              <span>Blow Out 23 Candles 🎂</span>
            </a>
          </div>
        </div>

        {/* Right 3D R3F Halo + Floating Cake Cutout */}
        <div className="order-1 relative flex h-[380px] items-center justify-center sm:h-[470px] lg:order-2 lg:col-span-5 lg:h-[560px]">
          <HeroOrbScene />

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
              className="cutout-glow max-h-[340px] w-auto object-contain sm:max-h-[430px] lg:max-h-[500px]"
            />
          </motion.div>

          {/* Floating holographic sticker badges */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel pointer-events-none absolute left-2 top-8 z-20 rounded-2xl px-3.5 py-2 text-xs font-medium text-amber-100 shadow-lg sm:left-4"
          >
            ✨ Turning 23
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel pointer-events-none absolute bottom-10 right-2 z-20 rounded-2xl px-3.5 py-2 text-xs font-medium text-emerald-200 shadow-lg sm:right-4"
          >
            ♥ Since 20 · 08 · 2020
          </motion.div>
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
