"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ActNumber, useSmoothScroll } from "./SmoothScrollProvider";
import MagneticButton from "./ui/MagneticButton";

const ACT_META: Record<
  ActNumber,
  { roman: string; label: string; ambient: string }
> = {
  1: {
    roman: "I",
    label: "ACT I / THE STATIC ERA",
    ambient:
      "radial-gradient(ellipse 70% 55% at 50% 30%, rgba(55, 62, 81, 0.14), transparent 70%)",
  },
  2: {
    roman: "II",
    label: "ACT II / THE ENGINE",
    ambient:
      "radial-gradient(ellipse 70% 55% at 55% 38%, rgba(55, 62, 81, 0.15), transparent 70%)",
  },
  3: {
    roman: "III",
    label: "ACT III / THE SCREENING ROOM",
    ambient:
      "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(55, 62, 81, 0.16), transparent 70%)",
  },
  4: {
    roman: "IV",
    label: "ACT IV / THE ARCHIVE",
    ambient:
      "radial-gradient(ellipse 70% 55% at 45% 36%, rgba(55, 62, 81, 0.14), transparent 70%)",
  },
  5: {
    roman: "V",
    label: "ACT V / THE COMMISSION",
    ambient:
      "radial-gradient(ellipse 72% 58% at 50% 48%, rgba(55, 62, 81, 0.16), transparent 72%)",
  },
};

const ACT_RAIL_ITEMS: { act: ActNumber; roman: string; title: string }[] = [
  { act: 1, roman: "I", title: "Static Era" },
  { act: 2, roman: "II", title: "The Engine" },
  { act: 3, roman: "III", title: "Screening" },
  { act: 4, roman: "IV", title: "Archive" },
  { act: 5, roman: "V", title: "Commission" },
];

export default function CinemaChrome({
  onSelectSprint,
}: {
  onSelectSprint?: () => void;
}) {
  const { activeAct, scrollProgress, scrollTo } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (selector: string, actAction?: () => void) => {
    setMobileMenuOpen(false);
    actAction?.();
    scrollTo(selector, { offset: -20 });
  };

  return (
    <>
      {/* Per-Act Ambient Atmospheric Radial Layer (Brand Slate) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {(Object.keys(ACT_META) as unknown as ActNumber[]).map((actKey) => {
          const num = Number(actKey) as ActNumber;
          const isCurrent = activeAct === num;
          return (
            <div
              key={num}
              className="absolute inset-0 transition-opacity duration-1000 ease-out"
              style={{
                background: ACT_META[num].ambient,
                opacity: isCurrent ? 1 : 0,
              }}
            />
          );
        })}
      </div>

      {/* Subtle Animated Film-Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-[-8%] z-50 pointer-events-none opacity-[0.03] film-grain-layer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Persistent Minimal Top Bar (Single backdrop-blur element per R-10) */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-[var(--border-hairline)] bg-[rgba(7,8,12,0.86)] backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Brand Horizontal Logo */}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="MenoPixels Studio, scroll to top"
            className="min-h-[44px] inline-flex items-center gap-3 group"
          >
            <Image
              src="/brand/logo-horizontal-dark.png"
              alt="MenoPixels Studio"
              width={814}
              height={237}
              priority
              className="h-6 w-auto"
            />
          </button>

          {/* Center Live Act Readout */}
          <div className="hidden lg:flex items-center px-3 py-1 border-x border-[var(--border-hairline)]">
            <span className="font-telemetry text-[var(--ink-primary)]">
              {ACT_META[activeAct].label}
            </span>
          </div>

          {/* Right Links & CTA */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-5"
          >
            <a
              href="#act-3"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#act-3");
              }}
              className="min-h-[44px] inline-flex items-center px-2 font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Reels
            </a>
            <a
              href="#act-4"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#act-4");
              }}
              className="min-h-[44px] inline-flex items-center px-2 font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Archive
            </a>
            <a
              href="#act-5"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#act-5");
              }}
              className="min-h-[44px] inline-flex items-center px-2 font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Pricing
            </a>
            <MagneticButton
              variant="primary"
              size="sm"
              onClick={() => navigateTo("#commission", onSelectSprint)}
            >
              Book $500 Sprint
            </MagneticButton>
          </nav>

          {/* Mobile Menu Toggle (Visibly labeled, >= 44px target) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden min-h-[44px] px-3.5 inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] font-sans text-sm font-medium"
          >
            {mobileMenuOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-void)] px-5 py-5 space-y-4">
            <div className="font-telemetry text-[var(--brand-red-text)]">
              {ACT_META[activeAct].label}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="#act-2"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("#act-2");
                }}
                className="min-h-[44px] flex items-center px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-sans text-sm font-medium text-[var(--ink-primary)]"
              >
                II. Engine
              </a>
              <a
                href="#act-3"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("#act-3");
                }}
                className="min-h-[44px] flex items-center px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-sans text-sm font-medium text-[var(--ink-primary)]"
              >
                III. Reels
              </a>
              <a
                href="#act-4"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("#act-4");
                }}
                className="min-h-[44px] flex items-center px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-sans text-sm font-medium text-[var(--ink-primary)]"
              >
                IV. Archive
              </a>
              <a
                href="#act-5"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("#act-5");
                }}
                className="min-h-[44px] flex items-center px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-sans text-sm font-medium text-[var(--ink-primary)]"
              >
                V. Pricing
              </a>
            </div>
            <MagneticButton
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => navigateTo("#commission", onSelectSprint)}
            >
              Book $500 Sprint
            </MagneticButton>
          </div>
        )}
      </header>

      {/* Sticky Right-Edge Act Progress Rail (Desktop) */}
      <aside
        aria-label="Act progress rail"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      >
        <div className="relative flex flex-col items-center py-2">
          <div className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-px bg-[var(--border-hairline)]" />
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 w-[2px] bg-[var(--brand-red)] transition-[height] duration-150 ease-out"
            style={{
              height: `calc(${Math.round(scrollProgress * 100)}% - 12px)`,
              maxHeight: "calc(100% - 24px)",
            }}
          />

          <div className="relative flex flex-col items-center gap-5">
            {ACT_RAIL_ITEMS.map((item) => {
              const isCurrent = activeAct === item.act;
              return (
                <button
                  key={item.act}
                  type="button"
                  onClick={() => navigateTo(`#act-${item.act}`)}
                  aria-label={`Jump to Act ${item.roman}: ${item.title}`}
                  className="group relative flex items-center justify-center w-9 h-9"
                >
                  <span
                    className={`relative z-10 w-6 h-6 rounded-md flex items-center justify-center font-mono text-[10px] tracking-wider transition-all duration-300 ${
                      isCurrent
                        ? "bg-[var(--brand-red-cta)] text-white font-semibold scale-110"
                        : "bg-[var(--bg-void)] text-[var(--ink-muted)] border border-[var(--border-strong)] group-hover:border-[var(--brand-red-text)] group-hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.roman}
                  </span>
                  <span className="pointer-events-none absolute right-10 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200 px-2.5 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] font-sans text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
