"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles, Stars } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

interface ElapsedTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

function computeElapsedSince(startISO: string): ElapsedTime {
  const start = new Date(startISO);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor(
    (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  return { years, months, days, hours, minutes, seconds, totalDays };
}

function RollingDigit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 backdrop-blur-md">
      <div className="relative h-10 overflow-hidden sm:h-12">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="block font-display text-3xl font-extrabold text-gradient-love sm:text-4xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/55">
        {label}
      </span>
    </div>
  );
}

export function LoveTimelineCounter() {
  const containerRef = useRef<HTMLElement>(null);
  const [elapsed, setElapsed] = useState<ElapsedTime>(() =>
    computeElapsedSince(SAHELI_PROFILE.relationshipStartISO)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(computeElapsedSince(SAHELI_PROFILE.relationshipStartISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".ribbon-track-left", {
        xPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to(".ribbon-track-right", {
        xPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const milestones = [
    {
      date: "29 · 11 · 2003",
      title: "A Star Was Born",
      desc: "The day Saheli Paul arrived and made the world infinitely softer, brighter, and funnier.",
      icon: Stars,
      color: "rgba(247, 223, 185, 0.25)",
    },
    {
      date: "20 · 08 · 2020",
      title: "The Day 'Us' Began",
      desc: `${elapsed.totalDays.toLocaleString()} sunrises later, every single second with you is still my favorite memory.`,
      icon: Heart,
      color: "rgba(244, 168, 184, 0.28)",
    },
    {
      date: "29 · 11 · 2026",
      title: "Chapter XXIII",
      desc: "Twenty-three years radiant. Still stealing glances, still laughing over inside jokes, forever to go.",
      icon: Sparkles,
      color: "rgba(52, 211, 153, 0.24)",
    },
  ];

  return (
    <section
      ref={containerRef}
      id="timeline"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Scrubbed Kinetic Marquee Ribbons */}
      <div className="pointer-events-none mb-16 space-y-3 overflow-hidden opacity-35 select-none">
        <div className="ribbon-track-left flex whitespace-nowrap font-display text-3xl font-extrabold uppercase tracking-[0.2em] text-rose-200 sm:text-5xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mr-8">
              SAHELI PAUL ✦ 29.11.2003 ✦ TURNING 23 ✦ SINCE 20.08.2020 ✦
            </span>
          ))}
        </div>
        <div className="ribbon-track-right -translate-x-1/4 flex whitespace-nowrap font-serif text-2xl italic tracking-[0.18em] text-emerald-200 sm:text-4xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mr-8">
              forever my favorite person • {elapsed.totalDays.toLocaleString()} days together • always &amp; beyond •
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        {/* Live Relationship Cosmos Counter */}
        <SpotlightCard
          className="relative p-6 sm:p-10"
          spotlightColor="rgba(244, 168, 184, 0.2)"
          tiltStrength={5}
        >
          <BorderBeam duration={10} colorFrom="#f4a8b8" colorTo="#34d399" />

          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-500/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200">
              <Heart className="h-3.5 w-3.5 fill-rose-300 text-rose-300" />
              <span>Together Since 20 August 2020</span>
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold italic text-white sm:text-5xl">
              Every Second Counting With You
            </h2>
            <p className="mt-2 text-sm text-white/65 sm:text-base">
              That&apos;s{" "}
              <span className="font-semibold text-amber-200">
                {elapsed.totalDays.toLocaleString()} days
              </span>{" "}
              of choosing each other — and still counting live.
            </p>

            <div className="mt-8 grid w-full grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
              <RollingDigit value={elapsed.years} label="Years" />
              <RollingDigit value={elapsed.months} label="Months" />
              <RollingDigit value={elapsed.days} label="Days" />
              <RollingDigit value={elapsed.hours} label="Hours" />
              <RollingDigit value={elapsed.minutes} label="Mins" />
              <RollingDigit value={elapsed.seconds} label="Secs" />
            </div>
          </div>
        </SpotlightCard>

        {/* Three Date Milestone Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.date}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
              >
                <SpotlightCard
                  className="h-full p-6 sm:p-7"
                  spotlightColor={m.color}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200/90">
                      {m.date}
                    </span>
                    <Icon className="h-5 w-5 text-rose-200" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {m.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
