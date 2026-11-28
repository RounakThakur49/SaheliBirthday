"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ModernCountdownProps {
  days: number;
  hours: number;
  mins: number;
  secs: number;
  unlocked?: boolean;
  compact?: boolean;
  align?: "center" | "left";
  className?: string;
}

export function RollingDigit({
  digit,
  accent = false,
  compact = false,
}: {
  digit: string;
  accent?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden font-clock font-bold tabular-nums leading-none",
        "[mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]",
        compact
          ? "h-10 w-[0.62em] text-3xl sm:h-12 sm:text-4xl"
          : "h-12 w-[0.62em] text-[2.6rem] sm:h-16 sm:text-6xl lg:h-[4.75rem] lg:text-[4.25rem]"
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: "108%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-108%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "inline-block select-none bg-clip-text text-transparent",
            accent
              ? "bg-gradient-to-b from-[#fff7fb] via-[#ff85b3] to-[#ffd166]"
              : "bg-gradient-to-b from-white via-rose-100 to-amber-200/95"
          )}
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ColonSeparator({
  pulse,
  compact,
}: {
  pulse?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex flex-col items-center justify-center self-end",
        compact ? "mb-2.5 gap-1.5 px-0.5 sm:mb-3 sm:px-1" : "mb-3 gap-2 px-1 sm:mb-4 sm:gap-2.5 sm:px-2"
      )}
    >
      <motion.span
        animate={pulse ? { opacity: [0.3, 1, 0.3] } : undefined}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "rounded-[1px] bg-gradient-to-br from-amber-200 to-pink-400 shadow-[0_0_12px_rgba(255,117,160,0.85)]",
          compact ? "h-1 w-1 sm:h-1.5 sm:w-1.5" : "h-1.5 w-1.5 sm:h-2 sm:w-2"
        )}
      />
      <motion.span
        animate={pulse ? { opacity: [0.3, 1, 0.3] } : undefined}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.15,
        }}
        className={cn(
          "rounded-[1px] bg-gradient-to-br from-amber-200 to-pink-400 shadow-[0_0_12px_rgba(255,117,160,0.85)]",
          compact ? "h-1 w-1 sm:h-1.5 sm:w-1.5" : "h-1.5 w-1.5 sm:h-2 sm:w-2"
        )}
      />
    </div>
  );
}

export function ModernCountdown({
  days,
  hours,
  mins,
  secs,
  unlocked = false,
  compact = false,
  align = "center",
  className,
}: ModernCountdownProps) {
  const segments = [
    { key: "days", label: "days", value: days, accent: false },
    { key: "hours", label: "hours", value: hours, accent: false },
    { key: "mins", label: "mins", value: mins, accent: false },
    { key: "secs", label: "secs", value: secs, accent: true },
  ];

  return (
    <div
      className={cn(
        "inline-flex flex-col drop-shadow-[0_8px_28px_rgba(12,2,20,0.9)]",
        align === "left" ? "items-start" : "items-center",
        className
      )}
    >
      <div className="flex items-end gap-0.5 sm:gap-1.5">
        {segments.map((seg, idx) => {
          const str = String(seg.value).padStart(2, "0");
          const tens = str[0];
          const ones = str[1];

          return (
            <React.Fragment key={seg.key}>
              <div className="flex flex-col items-start">
                <span className="pl-0.5 font-clock text-[9px] font-medium lowercase tracking-[0.22em] text-rose-100/60 sm:text-[10px]">
                  {seg.label}
                </span>
                <div className="mt-0.5 flex items-center">
                  <RollingDigit
                    digit={tens}
                    accent={seg.accent}
                    compact={compact}
                  />
                  <RollingDigit
                    digit={ones}
                    accent={seg.accent}
                    compact={compact}
                  />
                </div>
              </div>

              {idx < segments.length - 1 && (
                <ColonSeparator
                  pulse={idx === 2 && !unlocked}
                  compact={compact}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
