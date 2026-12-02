"use client";

import React, { useEffect, useRef, useState } from "react";
import HeroBottle3D from "./three/HeroBottle3D";

interface ScrollScrubCanvasProps {
  progressRef: React.MutableRefObject<number>;
  framePathPattern?: string;
  frameCount?: number;
  className?: string;
}

function padFrame(n: number): string {
  return String(n).padStart(4, "0");
}

function buildFrameUrl(pattern: string, index: number): string {
  return pattern.replace("{index}", padFrame(index));
}

export default function ScrollScrubCanvas({
  progressRef,
  framePathPattern = "/frames/hero/frame_{index}.webp",
  frameCount = 96,
  className = "",
}: ScrollScrubCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useFrames, setUseFrames] = useState(false);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    let cancelled = false;

    const firstUrl = buildFrameUrl(framePathPattern, 1);
    const img = new Image();
    img.decoding = "async";

    img.onload = () => {
      if (cancelled) return;
      const arr: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
      arr[0] = img;
      framesRef.current = arr;
      setUseFrames(true);

      const immediateCount = Math.min(15, frameCount);
      for (let i = 2; i <= immediateCount; i += 1) {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          if (!cancelled) arr[i - 1] = im;
        };
        im.src = buildFrameUrl(framePathPattern, i);
      }

      const loadRemaining = () => {
        for (let i = immediateCount + 1; i <= frameCount; i += 1) {
          const im = new Image();
          im.decoding = "async";
          im.onload = () => {
            if (!cancelled) arr[i - 1] = im;
          };
          im.src = buildFrameUrl(framePathPattern, i);
        }
      };

      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(loadRemaining);
      } else {
        globalThis.setTimeout(loadRemaining, 250);
      }
    };

    img.onerror = () => {
      if (!cancelled) setUseFrames(false);
    };

    img.src = firstUrl;

    return () => {
      cancelled = true;
    };
  }, [framePathPattern, frameCount]);

  useEffect(() => {
    if (!useFrames) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const drawObjectCover = (
      img: HTMLImageElement,
      cw: number,
      ch: number
    ) => {
      const iw = img.naturalWidth || 1;
      const ih = img.naturalHeight || 1;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const tick = () => {
      resize();
      const cw = canvas.width;
      const ch = canvas.height;
      const progress = Math.min(1, Math.max(0, progressRef.current));

      if (framesRef.current.length > 0) {
        const idx = Math.min(
          frameCount - 1,
          Math.max(0, Math.round(progress * (frameCount - 1)))
        );
        let frame = framesRef.current[idx];
        if (!frame) {
          for (let j = idx; j >= 0; j -= 1) {
            if (framesRef.current[j]) {
              frame = framesRef.current[j];
              break;
            }
          }
        }
        if (frame) {
          ctx.clearRect(0, 0, cw, ch);
          drawObjectCover(frame, cw, ch);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [useFrames, progressRef, frameCount]);

  if (!useFrames) {
    return <HeroBottle3D progressRef={progressRef} className={className} />;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-cursor="SCRUB"
      className={`w-full h-full block ${className}`}
    />
  );
}
