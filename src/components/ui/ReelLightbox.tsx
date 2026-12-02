"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { ReelItem } from "@/data/reels";
import { useSmoothScroll } from "../SmoothScrollProvider";
import MagneticButton from "./MagneticButton";

interface ReelLightboxProps {
  reel: ReelItem | null;
  onClose: () => void;
  onRequestDemo: (reelTitle: string) => void;
}

export default function ReelLightbox({
  reel,
  onClose,
  onRequestDemo,
}: ReelLightboxProps) {
  const { pause, resume } = useSmoothScroll();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoAvailable, setVideoAvailable] = useState(false);

  useEffect(() => {
    if (!reel) return;
    pause();

    let active = true;
    fetch(reel.videoSrc, { method: "HEAD" })
      .then((res) => {
        if (active) {
          setVideoAvailable(res.ok);
        }
      })
      .catch(() => {
        if (active) setVideoAvailable(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      active = false;
      window.removeEventListener("keydown", onKeyDown);
      resume();
    };
  }, [reel, pause, resume, onClose]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v && videoAvailable) {
      if (v.paused) {
        v.play().catch(() => {});
        setIsPlaying(true);
      } else {
        v.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((p) => !p);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v && videoAvailable) {
      v.muted = !v.muted;
      setIsMuted(v.muted);
      return;
    }
    setIsMuted((m) => !m);
  };

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          key={reel.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Screening reel: ${reel.title}`}
          className="fixed inset-0 z-[80] bg-[rgba(5,6,10,0.92)] flex items-center justify-center p-4 md:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden grid grid-cols-1 md:grid-cols-[340px_1fr]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screening modal"
              className="absolute top-4 right-4 z-30 w-11 h-11 rounded-md bg-[#07080C] border border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--brand-red-text)] hover:text-[var(--brand-red-text)] transition-colors"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {/* Left: 9:16 Vertical Screening Frame */}
            <div className="relative bg-[#07080C] p-5 flex items-center justify-center border-b md:border-b-0 md:border-r border-[var(--border-hairline)]">
              <div className="relative w-full max-w-[290px] aspect-[9/16] rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[#0B0E14]">
                {videoAvailable ? (
                  <video
                    ref={videoRef}
                    src={reel.videoSrc}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    onError={() => setVideoAvailable(false)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full relative bg-[#0B0E14] flex flex-col justify-between p-5 pb-16">
                    {/* Oversized quiet serif reel number watermark */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
                    >
                      <span className="font-serif italic text-[8.5rem] leading-none text-white/[0.045] tracking-tight">
                        {reel.index.replace(/[^0-9]/g, "") || reel.index}
                      </span>
                    </div>

                    {/* 9:16 architectural corner crop hairlines */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 bottom-16"
                    >
                      <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/25" />
                      <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/25" />
                      <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/25" />
                      <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/25" />
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                        {reel.index}
                      </span>
                      <span className="font-mono text-xs text-[var(--brand-red-text)]">
                        {reel.duration}
                      </span>
                    </div>

                    <div className="relative z-10 my-auto flex flex-col items-center justify-center">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause preview" : "Play preview"}
                        className="w-12 h-12 rounded-full border border-white/25 bg-[#07080C]/85 flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--brand-red)] transition-colors"
                      >
                        {isPlaying ? (
                          <Pause size={16} aria-hidden="true" />
                        ) : (
                          <Play
                            size={16}
                            aria-hidden="true"
                            className="translate-x-0.5"
                          />
                        )}
                      </button>
                    </div>

                    <div className="relative z-10 font-sans text-xs font-medium text-[var(--ink-muted)]">
                      {reel.productTag}
                    </div>
                  </div>
                )}

                {/* Playback Controls Bar */}
                <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between px-3 py-2 rounded-md bg-[#07080C] border border-[var(--border-strong)]">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause reel" : "Play reel"}
                    className="min-h-[36px] inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--brand-red-text)]"
                  >
                    {isPlaying ? (
                      <Pause size={13} aria-hidden="true" />
                    ) : (
                      <Play size={13} aria-hidden="true" />
                    )}
                    <span>{isPlaying ? "Pause" : "Play"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute reel" : "Mute reel"}
                    className="min-h-[36px] inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    {isMuted ? (
                      <VolumeX size={13} aria-hidden="true" />
                    ) : (
                      <Volume2 size={13} aria-hidden="true" />
                    )}
                    <span>{isMuted ? "Muted" : "Sound"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Director's Notes & Spec Demo CTA */}
            <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="font-sans text-xs font-medium text-[var(--brand-red-text)]">
                    {reel.index}
                  </span>
                  <span className="text-[var(--ink-muted)]">/</span>
                  <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                    {reel.category}
                  </span>
                </div>

                <h3 className="font-serif text-3xl md:text-4xl leading-[1.02] text-[var(--ink-primary)]">
                  {reel.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-sans text-xs font-medium text-[var(--ink-muted)]">
                    {reel.aspect}
                  </span>
                  <span className="px-2.5 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--ink-muted)]">
                    {reel.fps}
                  </span>
                  <span className="px-2.5 py-1 rounded border border-[var(--brand-red)]/50 bg-[var(--bg-elevated)] font-mono text-xs text-[var(--brand-red-text)]">
                    {reel.duration}
                  </span>
                </div>

                <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                  <div>
                    <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-1">
                      Hook & Lighting Direction
                    </div>
                    <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                      {reel.hookNote} / {reel.lightingMotif}.
                    </p>
                  </div>

                  <div className="pt-2">
                    <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-2.5">
                      Retention Beat Sheet
                    </div>
                    <ul className="space-y-2">
                      {reel.beats.map((beat) => (
                        <li
                          key={beat}
                          className="text-xs md:text-sm text-[var(--ink-muted)] flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-sm bg-[var(--brand-red)] mt-1.5 shrink-0" />
                          <span>{beat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  variant="primary"
                  size="md"
                  onClick={() => {
                    onClose();
                    onRequestDemo(reel.title);
                  }}
                >
                  Request a Spec Demo for Your Product
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
