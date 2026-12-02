"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollScrubCanvas from "../ScrollScrubCanvas";
import MagneticButton from "../ui/MagneticButton";
import { useSmoothScroll } from "../SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ActOneHeroProps {
  onSelectSprint: () => void;
}

export default function ActOneHero({ onSelectSprint }: ActOneHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const scrubProgressRef = useRef<number>(0);
  const { scrollTo, isReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      if (!isReducedMotion && line1Ref.current && line2Ref.current) {
        gsap.fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: "power4.out",
            delay: 0.1,
          }
        );
      }

      if (!isReducedMotion && copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.35 }
        );
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (isReducedMotion) {
          scrubProgressRef.current = 0.78;
          return;
        }
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          pin: stage,
          pinSpacing: false,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            scrubProgressRef.current = self.progress;
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        if (isReducedMotion) {
          scrubProgressRef.current = 0.72;
          return;
        }
        scrubProgressRef.current = 0.42;
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          onUpdate: (self) => {
            scrubProgressRef.current = 0.35 + self.progress * 0.65;
          },
        });
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion]);

  return (
    <section
      id="act-1"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] md:h-[220vh] z-10"
    >
      <div
        ref={stageRef}
        className="relative w-full min-h-[100dvh] md:h-screen overflow-hidden flex flex-col justify-between pt-20 pb-7 md:pt-24 md:pb-10"
      >
        {/* Scroll-Scrubbed 3D Bottle / Frame Sequence Backdrop */}
        <div className="absolute inset-0 z-0">
          <ScrollScrubCanvas
            progressRef={scrubProgressRef}
            framePathPattern="/frames/hero/frame_{index}.webp"
            frameCount={96}
          />
          {/* High-contrast Scrim behind hero copy (Antislop R-25) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 68% 50%, transparent 22%, rgba(7,8,12,0.74) 76%, rgba(7,8,12,0.96) 100%), linear-gradient(90deg, rgba(7,8,12,0.92) 0%, rgba(7,8,12,0.68) 46%, rgba(7,8,12,0.22) 100%)",
            }}
          />
        </div>

        {/* Top Micro-Telemetry Row */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 xl:pr-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
            <span className="font-telemetry text-[var(--brand-red-text)]">
              ACT I / THE STATIC ERA
            </span>
            <span className="font-telemetry text-[var(--ink-muted)] hidden sm:inline">
              AI PRODUCT CINEMA &amp; WEB LAB
            </span>
            <span className="font-telemetry text-[var(--ink-primary)]">
              48H DELIVERY
            </span>
          </div>
        </div>

        {/* Center Hero Typography & Actions */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 xl:pr-20 my-auto py-8">
          <div className="max-w-3xl">
            <h1 className="display-hero text-[var(--ink-primary)]">
              <span className="block overflow-hidden pb-1">
                <span ref={line1Ref} className="block italic font-normal">
                  Static Ads Die
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span ref={line2Ref} className="block font-semibold">
                  in the Feed.
                </span>
              </span>
            </h1>

            <div ref={copyRef} className="mt-6 md:mt-8 max-w-xl space-y-7">
              <p className="text-base md:text-lg text-[var(--ink-primary)] leading-relaxed font-normal">
                We train a dedicated AI model on your product photos and deliver
                9:16 video ads in 48 hours, with no shipping, studio rentals, or
                warped packaging.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    onSelectSprint();
                    scrollTo("#commission", { offset: -20 });
                  }}
                >
                  Start the $500 Ad Sprint
                </MagneticButton>

                <MagneticButton
                  variant="ghost"
                  size="lg"
                  cursorLabel="INSPECT"
                  onClick={() => scrollTo("#act-4", { offset: -20 })}
                >
                  View 6 Shipped Builds
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cinema Rail with Brand Mark */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 xl:pr-20">
          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/logo-mark-dark.png"
                alt="MP monogram"
                width={916}
                height={528}
                priority
                className="h-4 w-auto"
              />
              <p className="font-sans text-xs text-[var(--ink-muted)]">
                Custom product LoRA · 9:16 vertical masters · 1080p delivery · Built by engineers
              </p>
            </div>
            <span className="hidden md:inline-block font-telemetry text-[var(--brand-red-text)]">
              SCROLL TO DEVELOP 3D FRAME
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
