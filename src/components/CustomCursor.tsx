"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 360, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 360, damping: 28 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, [role='button'], [data-interactive]")) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: hoveringInteractive ? 46 : 26,
          height: hoveringInteractive ? 46 : 26,
          borderColor: hoveringInteractive
            ? "rgba(247, 223, 185, 0.9)"
            : "rgba(244, 168, 184, 0.55)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-rose-200 shadow-[0_0_12px_#f4a8b8]" />
      </motion.div>
    </motion.div>
  );
}
