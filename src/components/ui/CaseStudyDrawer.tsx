"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";
import { PortfolioProject } from "@/data/portfolio";
import { useSmoothScroll } from "../SmoothScrollProvider";
import MagneticButton from "./MagneticButton";

interface CaseStudyDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  projects: PortfolioProject[];
}

export default function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
  projects,
}: CaseStudyDrawerProps) {
  const { pause, resume } = useSmoothScroll();
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (!project) return;
    pause();

    const probe = new Image();
    probe.onload = () => setImgLoaded(true);
    probe.onerror = () => setImgLoaded(false);
    probe.src = project.imagePath;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      resume();
    };
  }, [project, pause, resume, onClose]);

  const currentIdx = project
    ? projects.findIndex((p) => p.slug === project.slug)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${project.title}`}
          className="fixed inset-0 z-[80] bg-[rgba(5,6,10,0.88)] flex justify-end"
        >
          <motion.aside
            key={project.slug}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl h-full overflow-y-auto bg-[var(--bg-surface)] border-l border-[var(--border-strong)] flex flex-col justify-between"
          >
            {/* Top Sticky Header */}
            <div className="sticky top-0 z-20 px-6 md:px-8 py-4 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--brand-red-text)]">
                  ARCHIVE {project.index}
                </span>
                <span className="text-[var(--ink-muted)]">/</span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="w-11 h-11 rounded-md border border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--brand-red-text)] hover:text-[var(--brand-red-text)] transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-7">
              {/* Large Preview Image Slot */}
              <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[#0B0E14]">
                {imgLoaded ? (
                  <div
                    role="img"
                    aria-label={`${project.title} preview screenshot`}
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.imagePath})` }}
                  />
                ) : (
                  <div className="relative w-full h-full bg-[#0B0E14] p-6 md:p-8 flex flex-col justify-between">
                    {/* 1px architectural hairline frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3.5 border border-white/[0.07]"
                    >
                      <span className="absolute -top-px -left-px w-3.5 h-3.5 border-t border-l border-white/25" />
                      <span className="absolute -top-px -right-px w-3.5 h-3.5 border-t border-r border-white/25" />
                      <span className="absolute -bottom-px -left-px w-3.5 h-3.5 border-b border-l border-white/25" />
                      <span className="absolute -bottom-px -right-px w-3.5 h-3.5 border-b border-r border-white/25" />
                    </div>

                    <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/[0.06]">
                      <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                        {project.visualTag}
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {project.index} / {project.year}
                      </span>
                    </div>
                    <div className="relative z-10 pt-4">
                      <div className="font-serif italic text-4xl md:text-5xl text-[var(--ink-primary)]">
                        {project.title}
                      </div>
                      <div className="mt-1.5 font-sans text-sm text-[var(--ink-muted)]">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Title & Role */}
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2.5 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-sans text-xs font-medium text-[var(--brand-red-text)]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-4xl md:text-5xl leading-[0.98] text-[var(--ink-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 font-sans text-base text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>
              </div>

              {/* Role + Overview */}
              <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-6">
                <div>
                  <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-1.5">
                    Role & Scope
                  </div>
                  <p className="text-sm text-[var(--ink-primary)]">
                    {project.role}
                  </p>
                </div>
                <div>
                  <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-1.5">
                    Project Overview
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {project.overview}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="border-t border-[var(--border-hairline)] pt-6">
                <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-3">
                  Design & Engineering Highlights
                </div>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[var(--ink-primary)] flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-sm bg-[var(--brand-red)] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="border-t border-[var(--border-hairline)] pt-6">
                <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-3">
                  Stack & Architecture
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-void)] font-mono text-[11px] tracking-[0.08em] text-[var(--ink-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="border-t border-[var(--border-hairline)] pt-6 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <MagneticButton
                    variant="primary"
                    size="md"
                    href={project.liveUrl}
                    external
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </MagneticButton>
                ) : (
                  <span className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-md border border-[var(--border-hairline)] font-sans text-xs font-medium text-[var(--ink-muted)]">
                    Local WebGL Workstation (Source on GitHub)
                  </span>
                )}
                <MagneticButton
                  variant="ghost"
                  size="md"
                  href={project.githubUrl}
                  external
                >
                  <Code2 size={14} aria-hidden="true" />
                  <span>View on GitHub</span>
                </MagneticButton>
              </div>
            </div>

            {/* Previous / Next Footer */}
            {prevProject && nextProject && (
              <div className="px-6 md:px-8 py-5 border-t border-[var(--border-hairline)] bg-[var(--bg-void)] grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setImgLoaded(false);
                    onSelectProject(prevProject);
                  }}
                  className="min-h-[48px] group text-left flex items-center gap-3 p-3 rounded-lg border border-[var(--border-hairline)] hover:border-[var(--brand-red-text)] transition-colors"
                >
                  <ArrowLeft
                    size={16}
                    aria-hidden="true"
                    className="text-[var(--ink-muted)] group-hover:text-[var(--brand-red-text)] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                      Previous
                    </div>
                    <div className="font-serif text-lg text-[var(--ink-primary)] truncate">
                      {prevProject.title}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setImgLoaded(false);
                    onSelectProject(nextProject);
                  }}
                  className="min-h-[48px] group text-right flex items-center justify-end gap-3 p-3 rounded-lg border border-[var(--border-hairline)] hover:border-[var(--brand-red-text)] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                      Next Project
                    </div>
                    <div className="font-serif text-lg text-[var(--ink-primary)] truncate">
                      {nextProject.title}
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-[var(--ink-muted)] group-hover:text-[var(--brand-red-text)] shrink-0"
                  />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
