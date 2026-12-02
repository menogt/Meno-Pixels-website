"use client";

import React, { useEffect, useRef, useState } from "react";

const ALLOWED_CURSOR_LABELS = new Set(["SCRUB", "DRAG", "WATCH", "INSPECT"]);

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateCapability();

    finePointer.addEventListener("change", updateCapability);
    reducedMotion.addEventListener("change", updateCapability);
    return () => {
      finePointer.removeEventListener("change", updateCapability);
      reducedMotion.removeEventListener("change", updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const rawLabel = el?.getAttribute("data-cursor") ?? "";
      const nextLabel = ALLOWED_CURSOR_LABELS.has(rawLabel) ? rawLabel : "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onScroll = () => {
      setLabel((prev) => (prev === "" ? prev : ""));
    };

    const onLeave = () => {
      setVisible(false);
      setLabel("");
    };

    const render = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPill = label.length > 0;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none transition-[opacity] duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      <div
        className={`flex items-center justify-center rounded-md transition-all duration-200 ease-out ${
          isPill
            ? "px-3 py-1 bg-[#10131B] border border-[var(--brand-red-text)] text-[var(--ink-primary)]"
            : "w-3.5 h-3.5 rounded-full border border-[rgba(245,246,248,0.65)] bg-[rgba(254,31,32,0.18)]"
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--brand-red-text)] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
