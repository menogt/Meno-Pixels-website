"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { REEL_ITEMS, ReelCategory, ReelItem } from "@/data/reels";
import ReelLightbox from "../ui/ReelLightbox";

const FILTER_OPTIONS: ("All Reels" | ReelCategory)[] = [
  "All Reels",
  "Product & UGC Ads",
  "Commercial Motion",
  "Editing & FX",
];

function ReelCard({
  reel,
  onSelect,
}: {
  reel: ReelItem;
  onSelect: (reel: ReelItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setHovered(true);
    if (videoRef.current && hasVideo) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current && hasVideo) {
      videoRef.current.pause();
    }
  };

  const reelNumber = reel.index.replace(/[^0-9]/g, "") || reel.index;

  return (
    <motion.button
      layout
      type="button"
      onClick={() => onSelect(reel)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor="WATCH"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full aspect-[9/16] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left hover:border-[var(--brand-red)]/60 transition-colors"
    >
      {hasVideo && (
        <video
          ref={videoRef}
          src={reel.videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setHasVideo(false)}
          className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
        />
      )}

      {!hasVideo && (
        <div className="absolute inset-0 bg-[#0B0E14] transition-transform duration-700 group-hover:scale-[1.02]">
          {/* Oversized quiet serif reel number watermark */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          >
            <span className="font-serif italic text-[9.5rem] leading-none text-white/[0.045] tracking-tight">
              {reelNumber}
            </span>
          </div>

          {/* 9:16 architectural corner crop hairlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4"
          >
            <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/25" />
            <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/25" />
            <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/25" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/25" />
          </div>

          {/* Centered minimal play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`w-12 h-12 rounded-full border bg-[#07080C]/85 flex items-center justify-center transition-all duration-300 ${
                hovered
                  ? "scale-105 border-[var(--brand-red)] bg-[rgba(254,31,32,0.14)]"
                  : "border-white/25"
              }`}
            >
              <Play
                size={16}
                aria-hidden="true"
                className="text-[var(--ink-primary)] translate-x-0.5"
              />
            </div>
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-transparent to-[rgba(7,8,12,0.55)]"
      />

      <div className="relative z-10 p-4 flex items-center justify-between">
        <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
          {reel.index}
        </span>
        <span className="px-2.5 py-1 rounded bg-[#07080C] border border-[var(--border-hairline)] font-mono text-[11px] tracking-[0.08em] text-[var(--brand-red-text)]">
          {reel.duration}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 space-y-1.5">
        <div className="font-sans text-xs font-medium text-[var(--brand-red-text)]">
          {reel.category}
        </div>
        <h3 className="font-serif text-2xl leading-[1.06] text-[var(--ink-primary)]">
          {reel.title}
        </h3>
        <p className="font-sans text-xs text-[var(--ink-muted)] line-clamp-2">
          {reel.hookNote}
        </p>
      </div>
    </motion.button>
  );
}

export default function ActThreeScreening({
  onRequestSpecDemo,
}: {
  onRequestSpecDemo: (reelTitle: string) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<
    "All Reels" | ReelCategory
  >("All Reels");
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  const visibleReels =
    activeFilter === "All Reels"
      ? REEL_ITEMS
      : REEL_ITEMS.filter((r) => r.category === activeFilter);

  return (
    <section
      id="act-3"
      className="relative z-10 py-16 md:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pr-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--border-hairline)]">
          <div>
            <span className="font-telemetry text-[var(--brand-red-text)]">
              ACT III / THE SCREENING ROOM
            </span>
            <h2 className="display-act text-[var(--ink-primary)] mt-3">
              Built to Stop <span className="italic font-normal">the Thumb.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-md font-sans text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--brand-red-cta)] text-white"
                      : "bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {visibleReels.length === 0 ? (
          <div className="mt-10 p-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center space-y-4">
            <p className="text-sm text-[var(--ink-muted)]">
              No reels match the selected category.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All Reels")}
              className="min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--brand-red-cta)] text-white font-sans text-sm font-medium"
            >
              Show All Reels
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {visibleReels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} onSelect={setSelectedReel} />
            ))}
          </motion.div>
        )}
      </div>

      <ReelLightbox
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
        onRequestDemo={onRequestSpecDemo}
      />
    </section>
  );
}
