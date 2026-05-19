"use client";

import { useRef, useEffect, useState } from "react";
import { useMotionValue, useTransform, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import CanvasPlayer from "@/components/CanvasPlayer";

// Each sequence gets 1/3 of the total scroll
const S1_END = 0.33;
const S2_END = 0.66;
const FADE  = 0.02; // crossfade window (2% of total scroll)

export default function Home() {
  // ------------------------------------------------------------------
  // 1. Lenis scroll → raw motion value (0 → 1 over full page height)
  // ------------------------------------------------------------------
  const scrollProgress = useMotionValue(0);

  useLenis(({ progress }) => {
    scrollProgress.set(progress);
  });

  // ------------------------------------------------------------------
  // 2. Image preloading
  // ------------------------------------------------------------------
  const seq1 = useImagePreloader("/sequence1", 192);
  const seq2 = useImagePreloader("/sequence2", 184);
  const seq3 = useImagePreloader("/sequence3", 184);

  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    if (seq1.progress === 100) setIsLoaded(true);
  }, [seq1.progress]);

  // ------------------------------------------------------------------
  // 3. Frame progress per sequence — each starts at 0 and ends at 1
  //    within its own scroll window
  // ------------------------------------------------------------------
  const progress1 = useTransform(scrollProgress, [0, S1_END], [0, 1]);
  const progress2 = useTransform(scrollProgress, [S1_END, S2_END], [0, 1]);
  const progress3 = useTransform(scrollProgress, [S2_END, 1.0], [0, 1]);

  // ------------------------------------------------------------------
  // 4. Canvas layer opacity — crossfade at sequence boundaries
  // ------------------------------------------------------------------
  const opacity1 = useTransform(
    scrollProgress,
    [0, S1_END - FADE, S1_END + FADE],
    [1, 1, 0]
  );
  const opacity2 = useTransform(
    scrollProgress,
    [S1_END - FADE, S1_END + FADE, S2_END - FADE, S2_END + FADE],
    [0, 1, 1, 0]
  );
  const opacity3 = useTransform(
    scrollProgress,
    [S2_END - FADE, S2_END + FADE, 1],
    [0, 1, 1]
  );

  // ------------------------------------------------------------------
  // 5. Text overlay timing
  // ------------------------------------------------------------------
  const text1Opacity = useTransform(scrollProgress, [0, 0.03, 0.12, 0.17], [0, 1, 1, 0]);
  const text2Opacity = useTransform(scrollProgress, [0.37, 0.42, 0.56, 0.61], [0, 1, 1, 0]);
  const text3Opacity = useTransform(scrollProgress, [0.78, 0.83, 0.96, 1.0], [0, 1, 1, 1]);

  // ------------------------------------------------------------------
  // 6. Loading screen
  // ------------------------------------------------------------------
  if (!isLoaded) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] text-[#d4a24c]">
        <p className="uppercase tracking-[0.4em] text-xs font-semibold mb-6">
          INITIALIZING SEQUENCE
        </p>
        <div className="w-64 h-[2px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#d4a24c] to-[#ffcc70] transition-all duration-200 ease-out"
            style={{ width: `${seq1.progress}%` }}
          />
        </div>
        <p className="mt-4 text-[#555] text-xs tracking-widest">
          {seq1.progress}%
        </p>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // 7. Main Experience
  // ------------------------------------------------------------------
  return (
    <main className="relative bg-[#050505]">
      {/* ── Scroll spacer — gives us 1500vh of scroll distance ─────── */}
      <div className="h-[1500vh] w-full" />

      {/* ── Fixed fullscreen canvas stack ───────────────────────────── */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Sequence 1 */}
        <motion.div style={{ opacity: opacity1 }} className="absolute inset-0">
          <CanvasPlayer images={seq1.images} progress={progress1} />
        </motion.div>

        {/* Sequence 2 */}
        <motion.div style={{ opacity: opacity2 }} className="absolute inset-0">
          <CanvasPlayer images={seq2.images} progress={progress2} />
        </motion.div>

        {/* Sequence 3 */}
        <motion.div style={{ opacity: opacity3 }} className="absolute inset-0">
          <CanvasPlayer images={seq3.images} progress={progress3} />
        </motion.div>

        {/* Cinematic edge vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,5,0.7)_100%)] pointer-events-none" />
      </div>

      {/* ── Text overlays ───────────────────────────────────────────── */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        {/* AETHRON — start of Sequence 1 */}
        <motion.div
          style={{ opacity: text1Opacity }}
          className="absolute inset-0 flex items-end justify-start pb-14 pl-10 md:pl-20"
        >
          <div>
            <p className="uppercase tracking-[0.5em] text-[#d4a24c] text-xs font-medium mb-1">
              AETHRON
            </p>
            <p className="text-[#9a9a9a] text-sm tracking-wider font-light">
              Enter The Extraordinary
            </p>
          </div>
        </motion.div>

        {/* "Enter The Extraordinary" — mid Sequence 2 */}
        <motion.div
          style={{ opacity: text2Opacity }}
          className="absolute inset-0 flex items-center justify-center text-center px-6"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold text-white leading-none tracking-tight">
            Enter The<br />
            <span className="text-gradient-gold">Extraordinary</span>
          </h2>
        </motion.div>

        {/* "Beyond The Future" — end of Sequence 3 */}
        <motion.div
          style={{ opacity: text3Opacity }}
          className="absolute inset-0 flex items-end justify-end pb-14 pr-10 md:pr-20 text-right"
        >
          <div>
            <h2 className="text-2xl md:text-4xl font-display font-light text-[#f5f5f5] tracking-widest uppercase">
              Beyond The Future
            </h2>
            <p className="text-[#d4a24c] text-xs tracking-[0.4em] mt-2 uppercase font-medium">
              AETHRON
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
