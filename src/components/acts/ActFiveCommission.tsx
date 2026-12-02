"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  Code2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import ProductTurntable3D from "../three/ProductTurntable3D";
import { useSmoothScroll } from "../SmoothScrollProvider";

export type CommissionService =
  | "$500 AI Ad Sprint"
  | "Free 15s Spec Ad Demo"
  | "Custom Website / Web App";

interface ActFiveCommissionProps {
  selectedService: CommissionService;
  onChangeService: (service: CommissionService) => void;
  notes: string;
  onChangeNotes: (notes: string) => void;
}

// Replace with your live Formspree or Web3Forms endpoint when ready
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";

export default function ActFiveCommission({
  selectedService,
  onChangeService,
  notes,
  onChangeNotes,
}: ActFiveCommissionProps) {
  const { scrollTo } = useSmoothScroll();

  const [name, setName] = useState("");
  const [brandUrl, setBrandUrl] = useState("");
  const [contact, setContact] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const rafId = window.requestAnimationFrame(() => {
      const rawSearch = window.location.search;
      const hashQuery = window.location.hash.includes("?")
        ? window.location.hash.split("?")[1]
        : "";
      const params = new URLSearchParams(hashQuery || rawSearch);

      const svc = params.get("service");
      const brand = params.get("brand");
      if (svc === "sprint") {
        onChangeService("$500 AI Ad Sprint");
      } else if (svc === "demo") {
        onChangeService("Free 15s Spec Ad Demo");
      } else if (svc === "web") {
        onChangeService("Custom Website / Web App");
      }

      if (brand) {
        setBrandUrl(brand);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [onChangeService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !brandUrl.trim() || !contact.trim()) {
      setErrorMsg(
        "Please enter your name, brand/website URL, and an email or WhatsApp number."
      );
      return;
    }

    setSubmitting(true);

    try {
      if (!FORM_ENDPOINT.includes("YOUR_FORMSPREE_ID")) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            brandUrl,
            service: selectedService,
            contact,
            notes,
          }),
        });
        if (!res.ok) {
          throw new Error("Submission failed");
        }
      } else {
        await new Promise((r) => window.setTimeout(r, 450));
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Could not reach the form endpoint. Please use Email Studio or WhatsApp below for immediate delivery."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="act-5"
      className="relative z-10 pt-16 md:pt-28 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pr-20">
        {/* Header */}
        <div className="max-w-3xl pb-12 border-b border-[var(--border-hairline)]">
          <span className="font-telemetry text-[var(--brand-red-text)]">
            ACT V / THE COMMISSION
          </span>
          <h2 className="display-act text-[var(--ink-primary)] mt-3">
            Ship Faster Than{" "}
            <span className="italic font-normal">a Traditional Shoot.</span>
          </h2>
        </div>

        {/* Two-Column Offer Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Offer Card 1: Flagship Sprint */}
          <div className="relative rounded-xl border border-[var(--brand-red)] bg-[#0E1118] p-7 md:p-9 flex flex-col justify-between gap-8">
            <div>
              <div className="font-sans text-xs font-medium text-[var(--brand-red-text)]">
                48-Hour Turnaround / Flagship Offer
              </div>

              <h3 className="font-serif text-3xl md:text-4xl text-[var(--ink-primary)] mt-4">
                AI Product &amp; UGC Ad Sprint
              </h3>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-5xl md:text-6xl text-[var(--brand-red-text)]">
                  $500
                </span>
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  flat / one-time
                </span>
              </div>

              <ul className="mt-7 space-y-3.5 border-t border-[var(--border-hairline)] pt-6">
                {[
                  "Dedicated custom AI model trained exclusively on 1 flagship product",
                  "6 ready-to-run vertical (9:16) video ads (3 hooks x 2 variations)",
                  "Voiceover, retention captions & sound design included",
                  "Unwatermarked 1080p masters via private Google Drive delivery",
                  "1 full round of revisions / 50% upfront, 50% on delivery",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--ink-primary)]"
                  >
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="text-[var(--brand-red-text)] mt-0.5 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <MagneticButton
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => {
                  onChangeService("$500 AI Ad Sprint");
                  scrollTo("#commission", { offset: -24 });
                }}
              >
                Book the $500 Sprint
              </MagneticButton>
            </div>
          </div>

          {/* Offer Card 2: Custom Web Build + Interactive 3D Packaging Turntable (#3) */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 md:p-9 flex flex-col justify-between gap-7">
            <div>
              <div className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                Custom Scope / Engineering Lab
              </div>

              <h3 className="font-serif text-3xl md:text-4xl text-[var(--ink-primary)] mt-4">
                Bespoke Web Design &amp; Interactive Engineering
              </h3>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-serif text-4xl md:text-5xl text-[var(--ink-primary)]">
                  Custom Quote
                </span>
              </div>

              {/* 3D Model #3: Interactive Packaging Label-Lock Turntable */}
              <div className="mt-6 h-52 rounded-lg overflow-hidden border border-[var(--border-hairline)]">
                <ProductTurntable3D
                  brandName="MENOPIXELS"
                  productName="Interactive WebGL Specimen"
                />
              </div>

              <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                {[
                  "Cinematic landing pages & hospitality/brand websites",
                  "Scroll-choreographed storytelling & interactive 3D showcases",
                  "Full-stack Next.js / React web applications & custom tools",
                  "Mobile-first performance & clean SEO architecture",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--ink-muted)]"
                  >
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="text-[var(--ink-primary)] mt-0.5 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <MagneticButton
                variant="ghost"
                size="lg"
                className="w-full"
                onClick={() => {
                  onChangeService("Custom Website / Web App");
                  scrollTo("#commission", { offset: -24 });
                }}
              >
                Inquire About a Web Build
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Minimal Project Brief Form */}
        <div
          id="commission"
          className="mt-16 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <div className="font-telemetry text-[var(--brand-red-text)]">
                PROJECT BRIEF
              </div>
              <h3 className="font-serif text-3xl md:text-4xl leading-[1.02] text-[var(--ink-primary)]">
                Send your product link.
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                We review every brief personally and reply by email or WhatsApp.
              </p>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-3">
                <a
                  href="mailto:menopixels@gmail.com"
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--ink-primary)] hover:text-[var(--brand-red-text)] transition-colors"
                >
                  <Mail
                    size={15}
                    aria-hidden="true"
                    className="text-[var(--brand-red-text)]"
                  />
                  <span>Email Studio (menopixels@gmail.com)</span>
                </a>
                <a
                  href="https://wa.me/94783780057"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--ink-primary)] hover:text-[var(--brand-red-text)] transition-colors"
                >
                  <MessageCircle
                    size={15}
                    aria-hidden="true"
                    className="text-[var(--brand-red-text)]"
                  />
                  <span>WhatsApp Direct (+94 78 378 0057)</span>
                </a>
                <a
                  href="https://github.com/menogt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
                >
                  <Code2 size={15} aria-hidden="true" />
                  <span>GitHub (@menogt)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              {submitted ? (
                <div className="h-full min-h-[280px] rounded-lg border border-[var(--brand-red)]/60 bg-[rgba(254,31,32,0.08)] p-8 flex flex-col justify-center items-start gap-4">
                  <div className="w-11 h-11 rounded-md bg-[var(--brand-red-cta)] text-white flex items-center justify-center">
                    <Check size={20} aria-hidden="true" />
                  </div>
                  <h4 className="font-serif text-3xl text-[var(--ink-primary)]">
                    Brief Received: {selectedService}
                  </h4>
                  <p className="text-sm text-[var(--ink-muted)] max-w-lg leading-relaxed">
                    Thank you, {name}. We logged your details for{" "}
                    <span className="text-[var(--ink-primary)]">{brandUrl}</span>{" "}
                    and will follow up via{" "}
                    <span className="text-[var(--ink-primary)]">{contact}</span>
                    . For immediate turnaround, message us on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <MagneticButton
                      variant="primary"
                      size="md"
                      href={`https://wa.me/94783780057?text=${encodeURIComponent(
                        `Hi MenoPixels, I just submitted a brief for ${selectedService} (${brandUrl}).`
                      )}`}
                      external
                    >
                      Continue on WhatsApp
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        onChangeNotes("");
                      }}
                      className="min-h-[44px] px-4 py-2 font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block font-sans text-sm font-medium text-[var(--ink-muted)] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="min-h-[46px] w-full px-4 py-3 rounded-md bg-[var(--bg-void)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--brand-red-text)] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="brief-brand"
                        className="block font-sans text-sm font-medium text-[var(--ink-muted)] mb-2"
                      >
                        Brand or website URL
                      </label>
                      <input
                        id="brief-brand"
                        type="text"
                        required
                        value={brandUrl}
                        onChange={(e) => setBrandUrl(e.target.value)}
                        placeholder="https://yourbrand.com"
                        className="min-h-[46px] w-full px-4 py-3 rounded-md bg-[var(--bg-void)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--brand-red-text)] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="brief-service"
                        className="block font-sans text-sm font-medium text-[var(--ink-muted)] mb-2"
                      >
                        Service
                      </label>
                      <select
                        id="brief-service"
                        value={selectedService}
                        onChange={(e) =>
                          onChangeService(e.target.value as CommissionService)
                        }
                        className="min-h-[46px] w-full px-4 py-3 rounded-md bg-[var(--bg-void)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] focus:border-[var(--brand-red-text)] outline-none transition-colors"
                      >
                        <option value="$500 AI Ad Sprint">
                          $500 AI Ad Sprint
                        </option>
                        <option value="Free 15s Spec Ad Demo">
                          Free 15s Spec Ad Demo
                        </option>
                        <option value="Custom Website / Web App">
                          Custom Website / Web App
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="brief-contact"
                        className="block font-sans text-sm font-medium text-[var(--ink-muted)] mb-2"
                      >
                        Email or WhatsApp
                      </label>
                      <input
                        id="brief-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="email@example.com or +94..."
                        className="min-h-[46px] w-full px-4 py-3 rounded-md bg-[var(--bg-void)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--brand-red-text)] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-notes"
                      className="block font-sans text-sm font-medium text-[var(--ink-muted)] mb-2"
                    >
                      Project notes
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => onChangeNotes(e.target.value)}
                      placeholder="Link your product page, target hooks, or web engineering goals..."
                      className="w-full px-4 py-3 rounded-md bg-[var(--bg-void)] border border-[var(--border-strong)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--brand-red-text)] outline-none transition-colors resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 text-xs font-sans font-medium text-[#FFD2D3] bg-[#2D1014] border border-[var(--brand-red)] rounded-md px-3.5 py-2.5"
                    >
                      <AlertCircle
                        size={15}
                        aria-hidden="true"
                        className="text-[var(--brand-red-text)] shrink-0 mt-0.5"
                      />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <MagneticButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                    >
                      <Send size={14} aria-hidden="true" />
                      <span>
                        {submitting ? "Sending Brief..." : "Send Project Brief"}
                      </span>
                    </MagneticButton>
                    <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                      50% upfront / 50% on final delivery
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grand Editorial Footer with Dark-Surface Brand Logo */}
      <footer className="mt-24 border-t border-[var(--border-hairline)] pt-12 pb-6 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 xl:pr-20">
            <div className="flex flex-wrap items-center gap-6">
              <Image
                src="/brand/logo-horizontal-dark.png"
                alt="MenoPixels Studio"
                width={814}
                height={237}
                className="h-7 w-auto"
              />

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#act-1"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#act-1");
                  }}
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  Act I
                </a>
                <a
                  href="#act-2"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#act-2");
                  }}
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  Act II
                </a>
                <a
                  href="#act-3"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#act-3");
                  }}
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  Reels
                </a>
                <a
                  href="#act-4"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#act-4");
                  }}
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  Archive
                </a>
                <Link
                  href="/demo/sample-brand"
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--brand-red-text)] hover:underline"
                >
                  VIP Demo Room
                </Link>
                <a
                  href="https://github.com/menogt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center font-sans text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="px-3 py-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-sans text-xs font-medium text-[var(--ink-primary)]">
                Colombo / Worldwide
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                &copy; 2026 MenoPixels Studio
              </span>
            </div>
          </div>

          {/* Full-width Oversized Display Wordmark Anchored to Bottom */}
          <div className="select-none pointer-events-none pt-4">
            <p className="font-serif text-[10.4vw] leading-[0.82] tracking-[-0.03em] text-[var(--ink-primary)] text-center whitespace-nowrap">
              MENOPIXELS
              <span className="italic text-[var(--brand-red)]">.STUDIO</span>
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
