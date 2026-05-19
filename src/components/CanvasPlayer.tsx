"use client";

import { useEffect, useRef, useCallback } from "react";
import { cn } from "@/utils/cn";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface CanvasPlayerProps {
  images: HTMLImageElement[];
  progress: MotionValue<number>;
  className?: string;
}

export default function CanvasPlayer({
  images,
  progress,
  className,
}: CanvasPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastProgRef = useRef<number>(-1);

  const render = useCallback(
    (prog: number) => {
      if (!canvasRef.current || images.length === 0) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const cssW = window.innerWidth;
      const cssH = window.innerHeight;
      const bufW = Math.round(cssW * dpr);
      const bufH = Math.round(cssH * dpr);

      // Only resize backing store when dimensions actually change
      if (canvas.width !== bufW || canvas.height !== bufH) {
        canvas.width = bufW;
        canvas.height = bufH;
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
        ctx.scale(dpr, dpr);
      }

      // Frame selection — clamp and floor
      const frameIndex = Math.min(
        images.length - 1,
        Math.max(0, Math.floor(prog * images.length))
      );
      const img = images[frameIndex];
      if (!img || !img.complete) return;

      // Object-cover scaling
      const scale = Math.max(cssW / img.width, cssH / img.height);
      const dx = (cssW - img.width * scale) / 2;
      const dy = (cssH - img.height * scale) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.drawImage(img, dx, dy, img.width * scale, img.height * scale);
    },
    [images]
  );

  // Throttle through rAF for 60fps — don't draw more than once per frame
  const scheduleRender = useCallback(
    (prog: number) => {
      if (rafRef.current !== null) return; // already queued
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        render(prog);
      });
    },
    [render]
  );

  useMotionValueEvent(progress, "change", (latest) => {
    if (latest !== lastProgRef.current) {
      lastProgRef.current = latest;
      scheduleRender(latest);
    }
  });

  useEffect(() => {
    render(progress.get());

    const handleResize = () => render(progress.get());
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [images, progress, render]);

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        "pointer-events-none absolute left-0 top-0",
        className
      )}
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
