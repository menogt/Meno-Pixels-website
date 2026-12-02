"use client";

import React, { useEffect, useRef, useState } from "react";
import { GripVertical } from "lucide-react";

/**
 * Interactive Before/After comparison slider.
 * Automatically displays /public/before-after/generic-ai.webp and
 * /public/before-after/menopixels-lora.webp if dropped into /public/before-after/,
 * otherwise renders high-contrast art-directed packaging comparison plates.
 */
export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [hasRealBefore, setHasRealBefore] = useState(false);
  const [hasRealAfter, setHasRealAfter] = useState(false);

  useEffect(() => {
    const imgBefore = new Image();
    imgBefore.onload = () => setHasRealBefore(true);
    imgBefore.src = "/before-after/generic-ai.webp";

    const imgAfter = new Image();
    imgAfter.onload = () => setHasRealAfter(true);
    imgAfter.src = "/before-after/menopixels-lora.webp";
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(94, Math.max(6, raw)));
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDragging]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(6, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(94, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      onPointerDown={(e) => {
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] select-none touch-none"
    >
      {/* RIGHT / AFTER PLATE: MenoPixels Custom Model */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_38%,rgba(254,31,32,0.16),rgba(16,19,27,1)_72%)]">
        {hasRealAfter ? (
          <div
            role="img"
            aria-label="MenoPixels custom LoRA output with 100 percent label fidelity"
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url(/before-after/menopixels-lora.webp)",
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 sm:p-6">
            <svg
              viewBox="0 0 360 260"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Sculpted luxury glass dropper bottle rendered by MenoPixels custom LoRA with sharp serif label"
              className="w-full h-full"
            >
              <defs>
                <radialGradient id="mpStudioGlow" cx="50%" cy="46%" r="50%">
                  <stop offset="0%" stopColor="#FE1F20" stopOpacity="0.18" />
                  <stop offset="55%" stopColor="#373E51" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#07080C" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="mpGlassBody" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0D1018" />
                  <stop offset="14%" stopColor="#2A3142" />
                  <stop offset="28%" stopColor="#141824" />
                  <stop offset="52%" stopColor="#1D2333" />
                  <stop offset="76%" stopColor="#10141E" />
                  <stop offset="90%" stopColor="#2F374B" />
                  <stop offset="100%" stopColor="#0B0E15" />
                </linearGradient>
                <linearGradient id="mpGlassFacetLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5F6F8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#373E51" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="mpGlassFacetRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FE1F20" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#373E51" stopOpacity="0.04" />
                </linearGradient>
                <linearGradient id="mpSlateCap" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#232836" />
                  <stop offset="28%" stopColor="#4A536B" />
                  <stop offset="52%" stopColor="#373E51" />
                  <stop offset="82%" stopColor="#292F3E" />
                  <stop offset="100%" stopColor="#1B1F2B" />
                </linearGradient>
                <linearGradient id="mpBulb" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#12151E" />
                  <stop offset="35%" stopColor="#2B3140" />
                  <stop offset="100%" stopColor="#0D1017" />
                </linearGradient>
                <linearGradient id="mpRedCollar" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A81112" />
                  <stop offset="30%" stopColor="#FE1F20" />
                  <stop offset="65%" stopColor="#D91618" />
                  <stop offset="100%" stopColor="#8F0E0F" />
                </linearGradient>
                <linearGradient id="mpLabelPaper" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E6E9EF" />
                  <stop offset="22%" stopColor="#F5F6F8" />
                  <stop offset="80%" stopColor="#F1F3F6" />
                  <stop offset="100%" stopColor="#DDE1E8" />
                </linearGradient>
                <linearGradient id="mpSpecular" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.34" />
                </linearGradient>
              </defs>

              {/* Studio ambient halo & ground shadow */}
              <ellipse cx="180" cy="142" rx="125" ry="96" fill="url(#mpStudioGlow)" />
              <ellipse cx="180" cy="242" rx="68" ry="8" fill="#040508" opacity="0.82" />

              {/* Pipette rubber bulb */}
              <path
                d="M170 50 L170 36 C170 28 174 24 180 24 C186 24 190 28 190 36 L190 50 Z"
                fill="url(#mpBulb)"
                stroke="#4B556F"
                strokeWidth="0.75"
              />
              <rect x="174" y="29" width="2.2" height="19" rx="1" fill="#F5F6F8" opacity="0.22" />

              {/* Brushed slate anodized cap */}
              <rect
                x="156"
                y="49"
                width="48"
                height="24"
                rx="3"
                fill="url(#mpSlateCap)"
                stroke="#5A647E"
                strokeWidth="0.8"
              />
              {/* Fine cap knurling lines */}
              <g stroke="#0C0F16" strokeWidth="0.7" opacity="0.45">
                <line x1="162" y1="51" x2="162" y2="71" />
                <line x1="168" y1="51" x2="168" y2="71" />
                <line x1="174" y1="51" x2="174" y2="71" />
                <line x1="180" y1="51" x2="180" y2="71" />
                <line x1="186" y1="51" x2="186" y2="71" />
                <line x1="192" y1="51" x2="192" y2="71" />
                <line x1="198" y1="51" x2="198" y2="71" />
              </g>
              <rect x="160" y="51" width="4" height="20" fill="#F5F6F8" opacity="0.16" />

              {/* Signal-red precision collar */}
              <rect
                x="158"
                y="73"
                width="44"
                height="9"
                rx="1.5"
                fill="url(#mpRedCollar)"
              />
              <line x1="159" y1="74.2" x2="201" y2="74.2" stroke="#FF8A8A" strokeWidth="0.8" opacity="0.65" />

              {/* Symmetrical chamfered luxury glass body */}
              <path
                d="M159 82 L201 82 L201 89 C201 94 233 102 233 120 L233 224 C233 233 226 238 217 238 L143 238 C134 238 127 233 127 224 L127 120 C127 102 159 94 159 89 Z"
                fill="url(#mpGlassBody)"
                stroke="#4F5872"
                strokeWidth="1"
              />

              {/* Sculpted left & right glass bevel facets */}
              <path
                d="M159 89 C159 94 127 102 127 120 L127 224 C127 231 132 236 139 237 L139 120 C139 105 161 97 162 89 Z"
                fill="url(#mpGlassFacetLeft)"
              />
              <path
                d="M201 89 C201 94 233 102 233 120 L233 224 C233 231 228 236 221 237 L221 120 C221 105 199 97 198 89 Z"
                fill="url(#mpGlassFacetRight)"
              />

              {/* Thick glass bottom refraction */}
              <path
                d="M128 222 L232 222 L232 225 C232 233 226 237 217 237 L143 237 C134 237 128 233 128 225 Z"
                fill="#373E51"
                opacity="0.38"
              />
              <line x1="138" y1="226" x2="222" y2="226" stroke="#F5F6F8" strokeWidth="0.7" opacity="0.28" />

              {/* Subtle vertical specular highlights */}
              <rect x="132" y="114" width="2.4" height="106" rx="1.2" fill="url(#mpSpecular)" />
              <rect x="137" y="118" width="1" height="96" rx="0.5" fill="#F5F6F8" opacity="0.18" />
              <rect x="225.5" y="114" width="1.8" height="104" rx="0.9" fill="#FE1F20" opacity="0.45" />

              {/* Razor-sharp symmetrical serif label */}
              <rect
                x="141"
                y="128"
                width="78"
                height="84"
                rx="2"
                fill="url(#mpLabelPaper)"
                stroke="#373E51"
                strokeWidth="0.8"
              />
              <rect
                x="144.5"
                y="131.5"
                width="71"
                height="77"
                rx="1"
                fill="none"
                stroke="#373E51"
                strokeOpacity="0.24"
                strokeWidth="0.6"
              />
              <text
                x="180"
                y="147"
                textAnchor="middle"
                fill="#D91618"
                fontSize="6.4"
                fontWeight="600"
                letterSpacing="1.5"
                fontFamily="Georgia, 'Times New Roman', serif"
              >
                VELOUR BOTANICS
              </text>
              <text
                x="180"
                y="172"
                textAnchor="middle"
                fill="#07080C"
                fontSize="19"
                fontWeight="500"
                fontFamily="Georgia, 'Times New Roman', serif"
              >
                No. 04
              </text>
              <line
                x1="154"
                y1="181"
                x2="206"
                y2="181"
                stroke="#373E51"
                strokeOpacity="0.35"
                strokeWidth="0.7"
              />
              <text
                x="180"
                y="194"
                textAnchor="middle"
                fill="#373E51"
                fontSize="5.8"
                letterSpacing="1.1"
                fontFamily="sans-serif"
              >
                AMBER REPAIR SERUM
              </text>
              <text
                x="180"
                y="204"
                textAnchor="middle"
                fill="#07080C"
                fontSize="7.5"
                fontWeight="600"
                letterSpacing="0.8"
                fontFamily="Georgia, 'Times New Roman', serif"
              >
                30 ml
              </text>
            </svg>
          </div>
        )}

        <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded bg-[#07080C] border border-[var(--brand-red)]/70">
          <span className="font-sans text-xs font-medium text-[var(--brand-red-text)]">
            MenoPixels Custom Model
          </span>
        </div>
        <div className="absolute bottom-3.5 right-3.5 max-w-[240px] text-right">
          <span className="inline-block px-2.5 py-1 rounded bg-[#07080C] border border-[var(--border-hairline)] font-sans text-xs font-medium text-[var(--ink-primary)]">
            100% Label &amp; Material Fidelity
          </span>
        </div>
      </div>

      {/* LEFT / BEFORE PLATE: Generic Prompt AI */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_45%_42%,rgba(74,78,84,0.28),rgba(16,18,22,1)_72%)]"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {hasRealBefore ? (
          <div
            role="img"
            aria-label="Generic AI video prompt showing distorted label and wrong bottle shape"
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url(/before-after/generic-ai.webp)",
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 sm:p-6">
            <svg
              viewBox="0 0 360 260"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Warped bottle silhouette with tilted cap and garbled label generated by generic prompt AI"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="genMuddyBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B3F46" />
                  <stop offset="50%" stopColor="#26292E" />
                  <stop offset="100%" stopColor="#191B1F" />
                </linearGradient>
                <linearGradient id="genCapGray" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#45484E" />
                  <stop offset="100%" stopColor="#282B30" />
                </linearGradient>
                <linearGradient id="genDingyLabel" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2B2E35" />
                  <stop offset="100%" stopColor="#1D2026" />
                </linearGradient>
              </defs>

              {/* Flat desaturated ground shadow */}
              <ellipse cx="183" cy="240" rx="64" ry="8" fill="#090A0D" opacity="0.72" />

              {/* Tilted, warped cap & crooked dropper */}
              <g transform="translate(178 58) rotate(-8)">
                <path
                  d="M-9 -8 C-11 -24 -6 -32 1 -31 C8 -30 11 -21 9 -8 Z"
                  fill="#2C2F36"
                  stroke="#575C66"
                  strokeWidth="0.7"
                />
                <path
                  d="M-24 -9 L23 -6 L21 15 L-25 13 Z"
                  fill="url(#genCapGray)"
                  stroke="#636872"
                  strokeWidth="0.8"
                />
                <path
                  d="M-22 14 L20 16 L19 23 L-21 21 Z"
                  fill="#5A4B4D"
                />
              </g>

              {/* Asymmetric lopsided bottle silhouette */}
              <path
                d="M156 80 L199 84 C201 97 238 102 238 124 C238 148 226 176 231 208 C234 226 225 236 208 237 L139 234 C122 232 118 216 121 190 C124 164 114 140 121 118 C127 100 153 94 156 80 Z"
                fill="url(#genMuddyBody)"
                stroke="#5A5F69"
                strokeWidth="0.9"
              />

              {/* Dull flat muddy highlight */}
              <path
                d="M129 124 C126 154 128 192 132 220"
                fill="none"
                stroke="#7A7F8A"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.22"
              />

              {/* Crooked, skewed, garbled label */}
              <g transform="translate(179 168) rotate(3.5) skewX(-6)">
                <rect
                  x="-38"
                  y="-41"
                  width="76"
                  height="82"
                  rx="4"
                  fill="url(#genDingyLabel)"
                  stroke="#5E6470"
                  strokeWidth="0.8"
                />
                <text
                  x="-1"
                  y="-20"
                  textAnchor="middle"
                  fill="#9EA4B0"
                  fontSize="6.7"
                  letterSpacing="0.8"
                  fontFamily="monospace"
                >
                  V3L0UR B0T#AX
                </text>
                <text
                  x="2"
                  y="4"
                  textAnchor="middle"
                  fill="#D2D6DF"
                  fontSize="17"
                  fontFamily="Georgia, serif"
                  transform="scale(1.08, 0.92)"
                >
                  N0. 84?
                </text>
                <line
                  x1="-25"
                  y1="14"
                  x2="27"
                  y2="12"
                  stroke="#686E7A"
                  strokeWidth="0.7"
                />
                <text
                  x="0"
                  y="27"
                  textAnchor="middle"
                  fill="#A98083"
                  fontSize="5.8"
                  fontFamily="monospace"
                >
                  WARPED LABEL DRIFT
                </text>
                <text
                  x="-2"
                  y="36"
                  textAnchor="middle"
                  fill="#8B919E"
                  fontSize="6.4"
                  fontFamily="monospace"
                >
                  38 mI / 40%
                </text>
              </g>
            </svg>
          </div>
        )}

        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded bg-[#07080C] border border-[var(--border-hairline)]">
          <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
            Generic Prompt AI
          </span>
        </div>
        <div className="absolute bottom-3.5 left-3.5 max-w-[240px]">
          <span className="inline-block px-2.5 py-1 rounded bg-[#07080C] border border-[var(--border-strong)] font-sans text-xs font-medium text-[var(--ink-muted)]">
            Distorted Label &amp; Wrong Shape
          </span>
        </div>
      </div>

      {/* Draggable Divider Line & Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare generic AI prompt versus MenoPixels custom LoRA model"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 z-20 w-0.5 bg-[var(--brand-red)] cursor-ew-resize"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-[#07080C] border border-[var(--brand-red)] flex items-center justify-center text-[var(--ink-primary)]">
          <GripVertical size={16} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
