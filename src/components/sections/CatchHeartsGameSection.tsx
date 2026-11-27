"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { Gamepad2, Heart, Play, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { BorderBeam, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { birthdayAudio } from "@/lib/audioSynth";

interface FallingItem {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage 0..100
  speed: number; // % per second
  kind: "heart" | "star";
}

const TARGET_SCORE = 23;

export function CatchHeartsGameSection() {
  const [gameState, setGameState] = useState<"idle" | "playing" | "won">(
    "idle"
  );
  const [score, setScore] = useState(0);
  const [pouting, setPouting] = useState(false);
  const [playerX, setPlayerX] = useState(50);
  const [items, setItems] = useState<FallingItem[]>([]);

  const arenaRef = useRef<HTMLDivElement>(null);
  const playerXRef = useRef(50);
  const itemsRef = useRef<FallingItem[]>([]);
  const scoreRef = useRef(0);
  const nextIdRef = useRef(1);
  const lastTimeRef = useRef<number | null>(null);
  const spawnAccumRef = useRef(0);
  const poutTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopLoop();
      if (poutTimerRef.current) window.clearTimeout(poutTimerRef.current);
    };
  }, [stopLoop]);

  const triggerPout = useCallback(() => {
    setPouting(true);
    if (poutTimerRef.current) window.clearTimeout(poutTimerRef.current);
    poutTimerRef.current = window.setTimeout(() => setPouting(false), 700);
  }, []);

  const winGame = useCallback(() => {
    stopLoop();
    setGameState("won");
    birthdayAudio.playHappyBirthdayMelody();
    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.65 },
      colors: ["#f4a8b8", "#f7dfb9", "#34d399", "#fb7185"],
    });
  }, [stopLoop]);

  const startGame = () => {
    stopLoop();
    scoreRef.current = 0;
    itemsRef.current = [];
    spawnAccumRef.current = 0.5;
    lastTimeRef.current = null;
    setScore(0);
    setPouting(false);
    setItems([]);
    setGameState("playing");

    const loop = (now: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      spawnAccumRef.current += dt;
      if (spawnAccumRef.current >= 0.58) {
        spawnAccumRef.current = 0;
        itemsRef.current.push({
          id: nextIdRef.current++,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: 32 + Math.random() * 20,
          kind: Math.random() > 0.78 ? "star" : "heart",
        });
      }

      const surviving: FallingItem[] = [];
      let scoreChanged = false;
      let missedAny = false;

      for (const item of itemsRef.current) {
        const nextY = item.y + item.speed * dt;
        const nearCatchY = nextY >= 74 && nextY <= 90;
        const nearCatchX = Math.abs(item.x - playerXRef.current) < 11.5;

        if (nearCatchY && nearCatchX) {
          const pts = item.kind === "star" ? 2 : 1;
          scoreRef.current = Math.min(TARGET_SCORE, scoreRef.current + pts);
          scoreChanged = true;
          birthdayAudio.playSparkleChime(item.kind === "star" ? 1.35 : 1.05);
        } else if (nextY > 98) {
          missedAny = true;
        } else {
          surviving.push({ ...item, y: nextY });
        }
      }

      itemsRef.current = surviving;
      setItems([...surviving]);

      if (missedAny) triggerPout();
      if (scoreChanged) {
        setScore(scoreRef.current);
        if (scoreRef.current >= TARGET_SCORE) {
          winGame();
          return;
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
  };

  const movePlayerFromClientX = (clientX: number) => {
    if (!arenaRef.current || gameState !== "playing") return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(10, Math.min(90, pct));
    playerXRef.current = clamped;
    setPlayerX(clamped);
  };

  return (
    <section
      id="catch-hearts"
      className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200">
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>Birthday Arcade Mini-Game</span>
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
          Catch <span className="text-gradient-love">23 Hearts</span> for Saheli
        </h2>
        <p className="mt-2 max-w-xl text-sm text-white/65 sm:text-base">
          Move your mouse or slide your finger to catch 23 falling hearts and
          golden stars — unlock a secret bonus note when you hit 23!
        </p>
      </div>

      <SpotlightCard
        className="relative overflow-hidden p-4 sm:p-6"
        spotlightColor="rgba(244, 168, 184, 0.2)"
        tiltStrength={2}
      >
        <BorderBeam duration={10} colorFrom="#fb7185" colorTo="#f7dfb9" />

        {/* Score HUD */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 fill-rose-400 text-rose-400" />
            <span className="font-display text-lg font-bold text-white">
              {score} <span className="text-white/45">/ {TARGET_SCORE}</span>
            </span>
          </div>

          <div className="h-2.5 flex-1 max-w-xs overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-200 to-emerald-400"
              animate={{ width: `${(score / TARGET_SCORE) * 100}%` }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
            />
          </div>

          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/20"
          >
            {gameState === "idle" ? (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Start</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </>
            )}
          </button>
        </div>

        {/* Play Arena */}
        <div
          ref={arenaRef}
          onPointerMove={(e) => movePlayerFromClientX(e.clientX)}
          onPointerDown={(e) => movePlayerFromClientX(e.clientX)}
          className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0c0716]/90 via-[#140a21]/85 to-[#1f0d24]/90 select-none touch-none sm:h-[430px]"
        >
          {/* Falling Hearts & Golden Stars */}
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-2xl sm:text-3xl drop-shadow-[0_0_12px_rgba(244,168,184,0.7)]"
            >
              {item.kind === "star" ? "🌟" : "💖"}
            </div>
          ))}

          {/* Saheli Cutout Catcher */}
          <div
            style={{ left: `${playerX}%` }}
            className="pointer-events-none absolute bottom-2 -translate-x-1/2 transition-[left] duration-75 ease-out"
          >
            <div className="relative flex flex-col items-center">
              <AnimatePresence>
                {pouting && gameState === "playing" && (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.8 }}
                    animate={{ opacity: 1, y: -4, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mb-1 rounded-full bg-amber-300/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-obsidian shadow"
                  >
                    Oops! 🥺
                  </motion.span>
                )}
              </AnimatePresence>

              <img
                src={
                  gameState === "won"
                    ? "/photos/cake.png"
                    : pouting
                      ? "/photos/pout.png"
                      : "/photos/heart-shirt.png"
                }
                alt="Saheli catcher avatar"
                className="cutout-glow h-24 w-auto object-contain sm:h-28"
              />
            </div>
          </div>

          {/* Idle / Start Overlay */}
          {gameState === "idle" && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/55 px-6 text-center backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-amber-200" />
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Ready, Birthday Girl?
              </h3>
              <p className="mt-2 max-w-sm text-sm text-white/75">
                Catch 23 hearts (stars count as +2!) using your mouse or finger.
              </p>
              <motion.button
                type="button"
                onClick={startGame}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-200 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_0_30px_rgba(244,168,184,0.45)]"
              >
                <Play className="h-4 w-4" />
                <span>Play Now</span>
              </motion.button>
            </div>
          )}

          {/* Victory Bonus Secret Overlay */}
          {gameState === "won" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 px-6 text-center backdrop-blur-md"
            >
              <Trophy className="h-10 w-10 text-amber-200" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
                23 / 23 Caught ✨
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
                Secret Unlocked!
              </h3>
              <p className="mt-3 max-w-md font-serif text-xl italic leading-relaxed text-rose-100">
                &ldquo;You caught all 23 hearts in seconds — just like you caught
                mine back on 20 August 2020 and never let go.&rdquo;
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Play Again</span>
              </button>
            </motion.div>
          )}
        </div>
      </SpotlightCard>
    </section>
  );
}
