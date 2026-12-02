"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film, Layers, Pause, Play } from "lucide-react";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import CameraRig3D, { CameraRigPresetId } from "../three/CameraRig3D";
import { useSmoothScroll } from "../SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface CameraPreset {
  id: CameraRigPresetId;
  name: string;
  lens: string;
  shutter: string;
  lighting: string;
  movement: string;
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: "macro-push",
    name: "Macro Push-In",
    lens: "85mm f/1.4 Anamorphic",
    shutter: "180 deg / 24fps",
    lighting: "Crisp top key + signal-red rim + slate negative fill",
    movement: "Linear 14cm slider push toward serif label embossing",
  },
  {
    id: "rim-orbit",
    name: "Rim-Lit 360 Orbit",
    lens: "50mm f/1.8 Prime",
    shutter: "180 deg / 24fps",
    lighting: "Dual crimson strip rim lights across brushed slate glass",
    movement: "Motorized turntable sweep locking label center-frame",
  },
  {
    id: "sunlit-ugc",
    name: "Sunlit Handheld UGC",
    lens: "28mm f/2.0 Handheld",
    shutter: "172.8 deg / 30fps",
    lighting: "Natural window key + soft studio slate fill",
    movement: "Organic micro-jitter creator reveal on travertine vanity",
  },
  {
    id: "liquid-slomo",
    name: "Liquid Slow-Mo",
    lens: "100mm f/2.8 Macro",
    shutter: "90 deg / 120fps",
    lighting: "High-speed crimson backlight illuminating suspended droplets",
    movement: "Vertical crane descent synced to serum splash impact",
  },
];

interface BeatMarker {
  id: number;
  timeRange: string;
  label: string;
  note: string;
  playheadPct: number;
}

const BEAT_MARKERS: BeatMarker[] = [
  {
    id: 0,
    timeRange: "00:00-00:03",
    label: "Scroll-Stop Hook",
    note: "Pattern-interrupt macro refraction and a high-contrast hook caption before thumb velocity settles.",
    playheadPct: 12,
  },
  {
    id: 1,
    timeRange: "00:03-00:08",
    label: "Product Proof",
    note: "Unwarped product geometry demonstration with natural texture cutaways and crisp physical foley.",
    playheadPct: 38,
  },
  {
    id: 2,
    timeRange: "00:08-00:12",
    label: "Luxury Macro",
    note: "85mm rim-lit beauty pass highlighting surface finish while voiceover delivers the primary benefit.",
    playheadPct: 68,
  },
  {
    id: 3,
    timeRange: "00:12-00:15",
    label: "Packshot + CTA",
    note: "Clean static-to-motion packshot lockup with offer callout and resonant audio tail.",
    playheadPct: 90,
  },
];

const CHAPTER_META = [
  {
    num: "01 / 03",
    tabPrefix: "01",
    tabLabel: "Identity Lock",
    tag: "IDENTITY LOCK (CUSTOM PRODUCT LORA)",
    title: "Keep every label legible in motion.",
    copy: "Generic text-to-video prompts melt typography and reshape bottles as soon as the camera moves. We train a dedicated identity LoRA on 15 to 20 angles of your SKU so every serif character, cap ridge, and glass reflection stays accurate.",
  },
  {
    num: "02 / 03",
    tabPrefix: "02",
    tabLabel: "Camera Rig",
    tag: "DIRECTED CAMERA MOTION (3D RIG & LIGHTING)",
    title: "Direct the camera, not a slot machine.",
    copy: "Every shot follows real camera grammar: focal length, shutter angle, negative fill, and deliberate arcs. Test four live 3D camera rigs to see how light wraps around your packaging before a single frame renders.",
  },
  {
    num: "03 / 03",
    tabPrefix: "03",
    tabLabel: "Retention Cut",
    tag: "RETENTION CUT (15-SECOND EDITING)",
    title: "Cut for retention in fifteen seconds.",
    copy: "Good clips still need disciplined pacing to earn clicks. Our editors assemble every master on a beat-locked timeline pairing 3-second visual hooks, voiceover, timed captions, and clean foley SFX.",
  },
];

export default function ActTwoEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedPreset, setSelectedPreset] = useState(CAMERA_PRESETS[0]);
  const [selectedBeat, setSelectedBeat] = useState(0);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const { isReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (isReducedMotion) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          pin: stage,
          pinSpacing: false,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            setActiveChapter((prev) => (prev === next ? prev : next));
          },
        });
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion]);

  useEffect(() => {
    if (!timelinePlaying) return;
    const interval = window.setInterval(() => {
      setSelectedBeat((prev) => (prev + 1) % BEAT_MARKERS.length);
    }, 1800);
    return () => window.clearInterval(interval);
  }, [timelinePlaying]);

  const renderChapterWidget = (chapterIdx: number) => {
    if (chapterIdx === 0) {
      return <BeforeAfterSlider />;
    }

    if (chapterIdx === 1) {
      return (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6 space-y-5">
          {/* Real-time Three.js 3D Camera Rig (#2) */}
          <CameraRig3D
            presetId={selectedPreset.id}
            lensLabel={selectedPreset.lens}
            shutterLabel={selectedPreset.shutter}
            lightingNote={selectedPreset.lighting}
          />

          {/* 4 Clickable Camera Presets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CAMERA_PRESETS.map((preset) => {
              const isSelected = preset.id === selectedPreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedPreset(preset)}
                  className={`min-h-[48px] text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                    isSelected
                      ? "border-[var(--brand-red)] bg-[rgba(254,31,32,0.12)] text-[var(--ink-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="font-sans text-xs font-medium">
                    {preset.name}
                  </div>
                  <div className="font-mono text-[11px] opacity-85 mt-0.5 truncate">
                    {preset.lens}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[var(--ink-muted)] border-t border-[var(--border-hairline)] pt-3">
            <span className="font-mono uppercase text-[var(--brand-red-text)] mr-2">
              RIG NOTE:
            </span>
            {selectedPreset.movement}
          </p>
        </div>
      );
    }

    const currentBeat = BEAT_MARKERS[selectedBeat];

    return (
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6 space-y-5">
        {/* NLE Top Transport */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5">
          <div className="flex items-center gap-2.5">
            <Film size={15} className="text-[var(--brand-red-text)]" aria-hidden="true" />
            <span className="font-telemetry text-[var(--ink-primary)]">
              PRO NLE TIMELINE / 00:15:00
            </span>
          </div>
          <button
            type="button"
            onClick={() => setTimelinePlaying((v) => !v)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[var(--brand-red)]/70 bg-[rgba(254,31,32,0.12)] font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--brand-red-text)] hover:bg-[rgba(254,31,32,0.2)] transition-colors"
          >
            {timelinePlaying ? (
              <Pause size={12} aria-hidden="true" />
            ) : (
              <Play size={12} aria-hidden="true" />
            )}
            <span>{timelinePlaying ? "Pause Cycle" : "Preview Beats"}</span>
          </button>
        </div>

        {/* 4 Clickable Beat Markers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {BEAT_MARKERS.map((beat) => {
            const active = beat.id === selectedBeat;
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => {
                  setTimelinePlaying(false);
                  setSelectedBeat(beat.id);
                }}
                data-cursor="SCRUB"
                className={`min-h-[48px] p-2.5 rounded-lg border text-left transition-colors ${
                  active
                    ? "border-[var(--brand-red)] bg-[rgba(254,31,32,0.12)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="font-mono text-[9px] tracking-[0.12em] text-[var(--brand-red-text)]">
                  {beat.timeRange}
                </div>
                <div className="font-sans text-xs font-medium text-[var(--ink-primary)] mt-0.5 truncate">
                  {beat.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Synchronized Color-Coded NLE Tracks (Cohesive Brand Palette) */}
        <div className="relative rounded-lg border border-[var(--border-hairline)] bg-[#07080C] p-3.5 space-y-2.5 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-px bg-[var(--brand-red)] z-20 transition-all duration-500 ease-out pointer-events-none"
            style={{ left: `${currentBeat.playheadPct}%` }}
          >
            <div className="w-2.5 h-2.5 -translate-x-1/2 bg-[var(--brand-red)] rotate-45" />
          </div>

          {[
            {
              name: "VIDEO",
              color: "bg-[#D91618]/35 border-[#FE1F20]/70 text-[#F5F6F8]",
              clips: ["w-[22%]", "w-[33%]", "w-[25%]", "w-[20%]"],
            },
            {
              name: "HOOK CAPTIONS",
              color: "bg-[#373E51]/70 border-[#6F7B9A]/60 text-[#F5F6F8]",
              clips: ["w-[24%]", "w-[28%]", "w-[26%]", "w-[22%]"],
            },
            {
              name: "SFX / FOLEY",
              color: "bg-[#1E2433] border-[#4B556F] text-[#F5F6F8]",
              clips: ["w-[18%]", "w-[36%]", "w-[24%]", "w-[22%]"],
            },
            {
              name: "VOICEOVER",
              color: "bg-[#252B3B] border-[#B0B7C6]/45 text-[#F5F6F8]",
              clips: ["w-[22%]", "w-[34%]", "w-[26%]", "w-[18%]"],
            },
          ].map((track) => (
            <div
              key={track.name}
              className="grid grid-cols-[96px_1fr] items-center gap-2.5"
            >
              <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--ink-muted)] truncate">
                {track.name}
              </span>
              <div className="flex items-center gap-1 h-7">
                {track.clips.map((wClass, clipIdx) => (
                  <div
                    key={`${track.name}-${clipIdx}`}
                    className={`${wClass} h-full rounded border px-1.5 flex items-center transition-opacity duration-300 ${
                      track.color
                    } ${
                      clipIdx === selectedBeat
                        ? "opacity-100 ring-1 ring-[var(--brand-red)]"
                        : "opacity-60"
                    }`}
                  >
                    <span className="font-mono text-[8px] truncate">
                      {clipIdx === 0
                        ? "HOOK"
                        : clipIdx === 1
                          ? "PROOF"
                          : clipIdx === 2
                            ? "MACRO"
                            : "CTA"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Active Beat Description */}
        <div className="p-3.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
          <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--brand-red-text)]">
            {currentBeat.timeRange} / {currentBeat.label}
          </div>
          <p className="mt-1 text-xs md:text-sm text-[var(--ink-primary)] leading-relaxed">
            {currentBeat.note}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section
      id="act-2"
      ref={sectionRef}
      className="relative w-full md:h-[320vh] z-10 border-t border-[var(--border-hairline)]"
    >
      {/* Desktop Pinned Stage */}
      <div
        ref={stageRef}
        className="hidden md:flex w-full h-screen flex-col justify-start px-10 xl:pr-20 pt-24 pb-8 max-w-[1440px] mx-auto overflow-y-auto"
      >
        <div className="w-full">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4 mb-8">
            <div className="flex items-center gap-3">
              <Layers
                size={14}
                className="text-[var(--brand-red-text)]"
                aria-hidden="true"
              />
              <span className="font-telemetry text-[var(--brand-red-text)]">
                ACT II / THE ENGINE
              </span>
            </div>
            <div className="flex items-center gap-2">
              {CHAPTER_META.map((ch, idx) => (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-md font-sans text-xs font-medium transition-colors ${
                    activeChapter === idx
                      ? "bg-[var(--brand-red-cta)] text-white"
                      : "border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-85">
                    {ch.tabPrefix}
                  </span>
                  <span>{ch.tabLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-12 items-center">
            <div className="col-span-5 space-y-6">
              <div className="font-mono text-4xl text-[var(--brand-red-text)] tracking-tight">
                {CHAPTER_META[activeChapter].num}
              </div>
              <div className="font-telemetry text-[var(--ink-muted)]">
                {CHAPTER_META[activeChapter].tag}
              </div>
              <h2 className="display-act text-[var(--ink-primary)]">
                {CHAPTER_META[activeChapter].title}
              </h2>
              <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                {CHAPTER_META[activeChapter].copy}
              </p>
            </div>

            <div className="col-span-7">
              {renderChapterWidget(activeChapter)}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stacked 3-Chapter Flow */}
      <div className="md:hidden px-5 py-16 space-y-14 max-w-2xl mx-auto">
        <div className="border-b border-[var(--border-hairline)] pb-4">
          <span className="font-telemetry text-[var(--brand-red-text)]">
            ACT II / THE ENGINE
          </span>
          <h2 className="display-act text-[var(--ink-primary)] mt-2">
            Three Stages of Product Cinema.
          </h2>
        </div>

        {CHAPTER_META.map((ch, idx) => (
          <div key={ch.num} className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-lg text-[var(--brand-red-text)]">
                {ch.num}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)]">
                {ch.tag.split(" (")[0]}
              </span>
            </div>
            <h3 className="font-serif text-3xl leading-[1.02] text-[var(--ink-primary)]">
              {ch.title}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              {ch.copy}
            </p>
            {renderChapterWidget(idx)}
          </div>
        ))}
      </div>
    </section>
  );
}
