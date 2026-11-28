"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { birthdayAudio } from "@/lib/audioSynth";

/**
 * Magic UI-style animated BorderBeam tracing a glowing gradient along card edges.
 */
export function BorderBeam({
  className,
  duration = 8,
  colorFrom = "#f4a8b8",
  colorTo = "#10b981",
}: {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        className
      )}
    >
      <motion.div
        className="absolute aspect-square w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-[1px]"
        style={{
          background: `radial-gradient(circle, ${colorFrom} 0%, ${colorTo} 45%, transparent 75%)`,
          offsetPath: "rect(0 auto auto 0 round 24px)",
        }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

/**
 * Aceternity UI-inspired 3D Tilt Spotlight Card with pointer radial illumination.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(244, 168, 184, 0.22)",
  tiltStrength = 9,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltStrength?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [tiltStrength, -tiltStrength]),
    { stiffness: 220, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-tiltStrength, tiltStrength]),
    { stiffness: 220, damping: 24 }
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={cn(
        "relative overflow-hidden rounded-3xl glass-panel transition-colors duration-300",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 75%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

/**
 * Magic UI-style falling meteor streaks.
 */
export function Meteors({ count = 14 }: { count?: number }) {
  const [items, setItems] = useState<
    Array<{ left: string; delay: string; duration: string; top: string }>
  >([]);

  useEffect(() => {
    const generated = Array.from({ length: count }).map((_, idx) => ({
      left: `${Math.round(((idx * 73) % 95) + 2)}%`,
      top: `${Math.round((idx * 29) % 35)}%`,
      delay: `${((idx * 0.7) % 5).toFixed(2)}s`,
      duration: `${(3.2 + ((idx * 1.1) % 3.5)).toFixed(2)}s`,
    }));
    setItems(generated);
  }, [count]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((m, i) => (
        <span
          key={i}
          style={{
            left: m.left,
            top: m.top,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
          className="animate-meteor absolute h-0.5 w-0.5 rounded-full bg-rose-200 shadow-[0_0_0_1px_#ffffff20] before:absolute before:top-1/2 before:h-[1px] before:w-[64px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-rose-200 before:to-transparent before:content-['']"
        />
      ))}
    </div>
  );
}

/**
 * Magic UI-inspired SparklesText with twinkling starlight glyphs.
 */
export function SparklesText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const sparkles = [
    { top: "-12%", left: "6%", delay: 0, color: "#f7dfb9", size: 16 },
    { top: "8%", left: "94%", delay: 0.6, color: "#f4a8b8", size: 18 },
    { top: "78%", left: "12%", delay: 1.1, color: "#34d399", size: 14 },
    { top: "82%", left: "88%", delay: 1.6, color: "#f7dfb9", size: 15 },
  ];

  return (
    <span className={cn("relative inline-block", className)}>
      {sparkles.map((sp, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          width={sp.size}
          height={sp.size}
          style={{ top: sp.top, left: sp.left }}
          className="pointer-events-none absolute z-10"
          animate={{
            scale: [0.4, 1.25, 0.4],
            rotate: [0, 90, 180],
            opacity: [0.25, 1, 0.25],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            delay: sp.delay,
            ease: "easeInOut",
          }}
        >
          <path
            d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
            fill={sp.color}
          />
        </motion.svg>
      ))}
      {children}
    </span>
  );
}

/**
 * Rive-style interactive state-machine mascot: tracks cursor, blushes on hover,
 * and bursts hearts on click at 60-120fps.
 */
export function RiveStyleHeartMascot() {
  const boxRef = useRef<HTMLButtonElement>(null);
  const [machineState, setMachineState] = useState<"idle" | "hover" | "love">(
    "idle"
  );
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!boxRef.current) return;
      const rect = boxRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 240));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 240));
      setPupilOffset({ x: dx * 3.5, y: dy * 3.0 });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const handleClick = () => {
    setMachineState("love");
    setTapCount((c) => c + 1);
    birthdayAudio.playSparkleChime(1 + (tapCount % 4) * 0.12);
    window.setTimeout(() => setMachineState("hover"), 750);
  };

  return (
    <motion.button
      ref={boxRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={() => setMachineState("hover")}
      onPointerLeave={() => setMachineState("idle")}
      whileTap={{ scale: 0.88 }}
      animate={
        machineState === "love"
          ? { scale: [1, 1.24, 0.96, 1.08, 1], rotate: [0, -8, 8, 0] }
          : machineState === "hover"
            ? { scale: 1.08, y: -3 }
            : { scale: 1, y: 0 }
      }
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      aria-label="Send Saheli a heart"
      title="Boop me for love sparkles!"
      className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-pink-300/50 bg-[#2b0938]/75 shadow-[0_0_28px_rgba(255,93,143,0.45)] backdrop-blur-xl"
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10 overflow-visible">
        <defs>
          <linearGradient id="mascotHeart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#f4a8b8" />
            <stop offset="100%" stopColor="#f7dfb9" />
          </linearGradient>
        </defs>
        <path
          d="M32 54C32 54 10 39.5 10 23.5C10 16.6 15.4 11 22.1 11C26.2 11 29.9 13.1 32 16.3C34.1 13.1 37.8 11 41.9 11C48.6 11 54 16.6 54 23.5C54 39.5 32 54 32 54Z"
          fill="url(#mascotHeart)"
        />
        {/* Interactive cursor-tracking eyes */}
        <circle cx="24" cy="27" r="3.4" fill="#1a0b16" />
        <circle cx="40" cy="27" r="3.4" fill="#1a0b16" />
        <circle
          cx={24 + pupilOffset.x * 0.45}
          cy={26 + pupilOffset.y * 0.45}
          r="1.3"
          fill="#ffffff"
        />
        <circle
          cx={40 + pupilOffset.x * 0.45}
          cy={26 + pupilOffset.y * 0.45}
          r="1.3"
          fill="#ffffff"
        />
        {/* Cheeks react to hover/love state */}
        <circle
          cx="18.5"
          cy="32"
          r="3"
          fill="#e11d48"
          opacity={machineState === "idle" ? 0.35 : 0.78}
        />
        <circle
          cx="45.5"
          cy="32"
          r="3"
          fill="#e11d48"
          opacity={machineState === "idle" ? 0.35 : 0.78}
        />
        {/* Smile morphs by state */}
        <path
          d={
            machineState === "love"
              ? "M26 34 Q32 42 38 34"
              : machineState === "hover"
                ? "M27 34 Q32 39 37 34"
                : "M28 34 Q32 37 36 34"
          }
          stroke="#1a0b16"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {tapCount > 0 && (
        <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
          +{tapCount}
        </span>
      )}
    </motion.button>
  );
}
