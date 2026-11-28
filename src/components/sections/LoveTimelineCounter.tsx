"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Heart, Sparkles, Stars } from "lucide-react";
import { SAHELI_PROFILE } from "@/data/saheli";
import { ColonSeparator, RollingDigit } from "@/components/ui/ModernCountdown";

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

function RollingSegment({
  value,
  label,
  accent = false,
}: {
  value: number;
  label: string;
  accent?: boolean;
}) {
  const str = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-start">
      <span className="pl-0.5 font-clock text-[9px] font-medium lowercase tracking-[0.22em] text-rose-100/60 sm:text-[10px]">
        {label}
      </span>
      <div className="mt-0.5 flex items-center">
        <RollingDigit digit={str[0]} accent={accent} compact />
        <RollingDigit digit={str[1]} accent={accent} compact />
      </div>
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
      date: "20 · 08 · 2022",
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
      <div className="pointer-events-none mb-16 space-y-3 overflow-hidden opacity-55 select-none">
        <div className="ribbon-track-left flex whitespace-nowrap font-display text-3xl font-extrabold uppercase tracking-[0.2em] text-gradient-love sm:text-5xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mr-8">
              SAHELI PAUL ✦ 29.11.2003 ✦ TURNING 23 ✦ SINCE 20.08.2022 ✦
            </span>
          ))}
        </div>
        <div className="ribbon-track-right -translate-x-1/4 flex whitespace-nowrap font-serif text-2xl italic tracking-[0.18em] text-amber-200 sm:text-4xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mr-8">
              forever my favorite person • {elapsed.totalDays.toLocaleString()} days together • always &amp; beyond •
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        {/* Boxless Live Relationship Cosmos Counter */}
        <div className="relative flex flex-col items-center py-6 text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-rose-200/90">
            <Heart className="h-3.5 w-3.5 fill-rose-300 text-rose-300" />
            <span>Together Since 20 August 2022</span>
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

          <div className="mt-9 flex flex-wrap items-end justify-center gap-x-2 gap-y-5 drop-shadow-[0_8px_28px_rgba(12,2,20,0.85)] sm:gap-x-3">
            <RollingSegment value={elapsed.years} label="years" />
            <ColonSeparator compact />
            <RollingSegment value={elapsed.months} label="months" />
            <ColonSeparator compact />
            <RollingSegment value={elapsed.days} label="days" />
            <span className="hidden sm:inline-flex">
              <ColonSeparator compact />
            </span>
            <RollingSegment value={elapsed.hours} label="hours" />
            <ColonSeparator compact />
            <RollingSegment value={elapsed.minutes} label="mins" />
            <ColonSeparator pulse compact />
            <RollingSegment value={elapsed.seconds} label="secs" accent />
          </div>
        </div>

        {/* Open Editorial Milestone Strip (no heavy card boxes) */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.date}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="relative pt-5"
              >
                <div className="absolute left-0 right-0 top-0 h-[1px] bg-gradient-to-r from-pink-400/50 via-amber-200/35 to-transparent" />
                <div className="flex items-center justify-between">
                  <span className="font-clock text-xs font-semibold uppercase tracking-[0.24em] text-amber-200/90">
                    {m.date}
                  </span>
                  <Icon className="h-4 w-4 text-rose-200/85" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {m.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
