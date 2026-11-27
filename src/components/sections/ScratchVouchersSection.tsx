"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Gift, RotateCcw, Sparkles } from "lucide-react";
import { BIRTHDAY_VOUCHERS, type BirthdayVoucher } from "@/data/saheli";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { birthdayAudio } from "@/lib/audioSynth";

function ScratchCard({
  voucher,
  resetSeed,
}: {
  voucher: BirthdayVoucher;
  resetSeed: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const initFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(260, Math.round(rect.width || 320));
    const height = Math.max(160, Math.round(rect.height || 190));
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#f4a8b8");
    grad.addColorStop(0.45, "#f7dfb9");
    grad.addColorStop(0.75, "#e2b4bd");
    grad.addColorStop(1, "#34d399");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal metallic shimmer stripes
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 8;
    for (let x = -height; x < width + height; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    // Center prompt
    ctx.fillStyle = "rgba(18, 10, 31, 0.85)";
    ctx.font = "700 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SCRATCH TO REVEAL ✨", width / 2, height / 2 - 8);
    ctx.font = "600 11px monospace";
    ctx.fillStyle = "rgba(18, 10, 31, 0.65)";
    ctx.fillText(voucher.code, width / 2, height / 2 + 14);

    strokeCountRef.current = 0;
    setRevealed(false);
  }, [voucher.code]);

  useEffect(() => {
    initFoil();
  }, [initFoil, resetSeed]);

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const totalPixels = imgData.length / 4;
    // Sample every 8th pixel for speed
    for (let i = 3; i < imgData.length; i += 32) {
      if (imgData[i] < 40) transparent += 1;
    }
    const sampledTotal = totalPixels / 8;
    if (transparent / sampledTotal > 0.42) {
      setRevealed(true);
      birthdayAudio.playSparkleChime(1.18);
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.7 },
        colors: [voucher.accent, "#f7dfb9", "#ffffff"],
      });
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    } else {
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPosRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkRevealProgress();
    }
  };

  return (
    <SpotlightCard
      className="relative overflow-hidden p-1"
      spotlightColor={`${voucher.accent}28`}
      tiltStrength={5}
    >
      <div className="relative flex min-h-[190px] flex-col justify-between rounded-[22px] bg-[#0e0817]/90 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-2xl">{voucher.emoji}</span>
          <span
            className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{
              borderColor: `${voucher.accent}60`,
              color: voucher.accent,
            }}
          >
            {revealed ? "Unlocked ♥" : voucher.code}
          </span>
        </div>

        <div className="my-2">
          <h3 className="font-display text-xl font-bold text-white">
            {voucher.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/75">
            {voucher.description}
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-amber-200/80">
          <span>Valid: Forever</span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>

        {/* Scratchable Foil Overlay */}
        <motion.canvas
          ref={canvasRef}
          animate={{ opacity: revealed ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          onPointerDown={(e) => {
            drawingRef.current = true;
            lastPosRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastPosRef.current = null;
            checkRevealProgress();
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastPosRef.current = null;
          }}
          className={`absolute inset-0 h-full w-full touch-none rounded-[22px] ${
            revealed ? "pointer-events-none" : "cursor-crosshair"
          }`}
        />
      </div>
    </SpotlightCard>
  );
}

export function ScratchVouchersSection() {
  const [resetSeed, setResetSeed] = useState(0);

  return (
    <section
      id="scratch-vouchers"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-300/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-100">
            <Gift className="h-3.5 w-3.5 text-rose-300" />
            <span>Interactive Foil Coupons</span>
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Scratch Your <span className="text-gradient-love">Birthday Gifts</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/65 sm:text-base">
            Rub the holographic foil with your finger or mouse to unlock four
            real-world promises from me.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setResetSeed((s) => s + 1)}
          className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-100 transition hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Foil</span>
        </button>
      </div>

      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2">
        <BorderBeam duration={14} colorFrom="#f7dfb9" colorTo="#10b981" />
        {BIRTHDAY_VOUCHERS.map((voucher) => (
          <ScratchCard
            key={voucher.id}
            voucher={voucher}
            resetSeed={resetSeed}
          />
        ))}
      </div>
    </section>
  );
}
