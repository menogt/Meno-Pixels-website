"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Download,
  Pause,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ClientDemo } from "@/data/demos";
import MagneticButton from "./ui/MagneticButton";
import ProductTurntable3D from "./three/ProductTurntable3D";

export default function DemoScreeningClient({ demo }: { demo: ClientDemo }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(demo.videoSrc, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) {
          setVideoAvailable(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [demo.videoSrc]);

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

  const handleDownload = () => {
    if (videoAvailable) {
      const a = document.createElement("a");
      a.href = demo.videoSrc;
      a.download = demo.downloadFileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    setDownloadFeedback(true);
    window.setTimeout(() => setDownloadFeedback(false), 3500);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-void)] text-[var(--ink-primary)] relative overflow-x-clip">
      {/* Minimal Cinema Header with Dark-Surface Brand Logo */}
      <header className="relative z-20 border-b border-[var(--border-hairline)] bg-[rgba(7,8,12,0.88)] backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center gap-3 font-sans text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--brand-red-text)] transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <Image
              src="/brand/logo-horizontal-dark.png"
              alt="MenoPixels Studio"
              width={814}
              height={237}
              priority
              className="h-5 w-auto"
            />
          </Link>

          <div className="px-3 py-1 rounded border border-[var(--brand-red)]/50 bg-[var(--bg-surface)]">
            <span className="font-sans text-xs font-medium text-[var(--brand-red-text)] truncate max-w-[220px] sm:max-w-none block">
              Private screening for {demo.brandName}
            </span>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        {/* Left: Centered 9:16 Vertical Screening Frame */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[340px] space-y-4">
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden border border-[var(--brand-slate)] bg-[var(--bg-surface)]">
              {videoAvailable ? (
                <video
                  ref={videoRef}
                  src={demo.videoSrc}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  onError={() => setVideoAvailable(false)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  <ProductTurntable3D
                    brandName={demo.brandName}
                    productName={demo.productName}
                    playing={isPlaying}
                    onTogglePlay={togglePlay}
                    showInternalControls={false}
                  />
                  <div className="pointer-events-none absolute top-4 inset-x-4 flex items-center justify-between text-[var(--ink-muted)]">
                    <span className="font-sans text-xs font-medium">
                      3D Spec Preview
                    </span>
                    <span className="font-mono text-xs text-[var(--brand-red-text)]">
                      {demo.duration}
                    </span>
                  </div>
                </div>
              )}

              {/* Custom Video / 3D Controls */}
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between px-3.5 py-2 rounded-md bg-[#07080C] border border-[var(--border-strong)]">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause demo" : "Play demo"}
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
                  aria-label={isMuted ? "Unmute demo" : "Mute demo"}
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

            <MagneticButton
              variant="ghost"
              size="md"
              className="w-full"
              onClick={handleDownload}
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Unwatermarked 1080p MP4</span>
            </MagneticButton>

            {downloadFeedback && (
              <p className="text-center font-sans text-xs font-medium text-[var(--brand-red-text)]">
                Drop your rendered file at public{demo.videoSrc} to enable direct
                MP4 download.
              </p>
            )}
          </div>
        </div>

        {/* Right: Personalized Studio Note & 3-Hook Roadmap */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3 pb-6 border-b border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-medium text-[var(--ink-muted)]">
              <span>{demo.category}</span>
              <span>/</span>
              <span className="text-[var(--brand-red-text)]">
                {demo.deliveredDate}
              </span>
            </div>
            <h1 className="display-act text-[var(--ink-primary)]">
              {demo.brandName}:{" "}
              <span className="italic font-normal">{demo.productName}</span>
            </h1>
            <p className="font-mono text-xs tracking-[0.08em] uppercase text-[var(--ink-muted)]">
              {demo.aspect} / {demo.duration} Spec Master
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
            <div className="flex items-center gap-2 font-sans text-sm font-medium text-[var(--brand-red-text)]">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Identity Preservation &amp; Studio Note</span>
            </div>
            <p className="text-sm md:text-base text-[var(--ink-primary)] leading-relaxed">
              {demo.studioNote}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-hairline)]">
              {demo.preservationHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs text-[var(--ink-muted)]"
                >
                  <Check
                    size={14}
                    aria-hidden="true"
                    className="text-[var(--brand-red-text)] mt-0.5 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-sans text-sm font-medium text-[var(--ink-primary)]">
                3-Hook Expansion Roadmap (6-Ad Testing Batch)
              </span>
              <span className="font-sans text-xs font-medium text-[var(--brand-red-text)]">
                48h Full Sprint
              </span>
            </div>

            <div className="space-y-3">
              {demo.expansionRoadmap.map((hook) => (
                <div
                  key={hook.hookIndex}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--brand-red-text)]">
                      {hook.hookIndex}
                    </span>
                    <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                      {hook.deliverableCount}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-[var(--ink-primary)]">
                    {hook.angle}
                  </h2>
                  <p className="text-xs md:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {hook.openingBeat}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              size="lg"
              href={`/?service=sprint&brand=${encodeURIComponent(
                demo.brandName
              )}#commission`}
            >
              Approve Full 6-Ad Sprint ($500 / 48h Delivery)
            </MagneticButton>
          </div>
        </div>
      </main>
    </div>
  );
}
