"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from "@/data/portfolio";
import CaseStudyDrawer from "../ui/CaseStudyDrawer";

const ARCHIVE_FILTERS: ("All Work" | PortfolioCategory)[] = [
  "All Work",
  "Web Apps & Products",
  "Hospitality & Brand Web",
  "Media & Editorial",
];

function ArchiveCard({
  project,
  featuredLayout,
  onSelect,
}: {
  project: PortfolioProject;
  featuredLayout: boolean;
  onSelect: (project: PortfolioProject) => void;
}) {
  const [imgAvailable, setImgAvailable] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImgAvailable(true);
    img.onerror = () => setImgAvailable(false);
    img.src = project.imagePath;
  }, [project.imagePath]);

  return (
    <motion.button
      layout
      type="button"
      onClick={() => onSelect(project)}
      data-cursor="INSPECT"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full text-left rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden hover:border-[var(--brand-red)]/60 transition-colors flex flex-col justify-between"
    >
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[#07080C] ${
          featuredLayout ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        {imgAvailable ? (
          <div
            role="img"
            aria-label={`${project.title} preview`}
            className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${project.imagePath})` }}
          />
        ) : (
          <div className="relative w-full h-full bg-[#0B0E14] p-6 flex flex-col justify-between transition-transform duration-700 group-hover:scale-[1.02]">
            {/* 1px architectural hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-white/[0.07]"
            >
              <span className="absolute -top-px -left-px w-3 h-3 border-t border-l border-white/25" />
              <span className="absolute -top-px -right-px w-3 h-3 border-t border-r border-white/25" />
              <span className="absolute -bottom-px -left-px w-3 h-3 border-b border-l border-white/25" />
              <span className="absolute -bottom-px -right-px w-3 h-3 border-b border-r border-white/25" />
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
              <span className="font-sans text-xs font-medium text-[var(--ink-muted)]">
                {project.visualTag}
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {project.year}
              </span>
            </div>

            <div className="relative z-10 space-y-2.5 pt-4">
              <div className="font-serif italic text-3xl md:text-4xl text-[var(--ink-primary)]">
                {project.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded bg-[#07080C] border border-[var(--border-hairline)] font-sans text-xs font-medium text-[var(--ink-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-[var(--brand-red-text)]">
              {project.index}
            </span>
            <span className="px-2.5 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-sans text-xs font-medium text-[var(--ink-muted)]">
              {project.categories[0]}
            </span>
          </div>

          <h3 className="font-serif text-3xl leading-[1.02] text-[var(--ink-primary)] group-hover:text-[var(--brand-red-text)] transition-colors">
            {project.title}
          </h3>
          <p className="font-sans text-xs font-medium text-[var(--ink-muted)]">
            {project.subtitle}
          </p>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between">
          <span className="font-sans text-xs font-medium text-[var(--ink-primary)] group-hover:text-[var(--brand-red-text)] transition-colors">
            Inspect Case Study
          </span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="text-[var(--ink-muted)] group-hover:text-[var(--brand-red-text)] group-hover:translate-x-1 transition-all"
          />
        </div>
      </div>
    </motion.button>
  );
}

export default function ActFourArchive() {
  const [filter, setFilter] = useState<"All Work" | PortfolioCategory>(
    "All Work"
  );
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const filtered =
    filter === "All Work"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(filter));

  const featuredTop =
    filter === "All Work" ? filtered.filter((p) => p.featured) : [];
  const remainingGrid =
    filter === "All Work" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <section
      id="act-4"
      className="relative z-10 py-16 md:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pr-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--border-hairline)]">
          <div className="max-w-2xl">
            <span className="font-telemetry text-[var(--brand-red-text)]">
              ACT IV / THE ARCHIVE
            </span>
            <h2 className="display-act text-[var(--ink-primary)] mt-3">
              Engineered Beyond{" "}
              <span className="italic font-normal">Templates.</span>
            </h2>
            <p className="mt-4 text-base text-[var(--ink-muted)] leading-relaxed">
              We back our video work with production web platforms, hospitality
              websites, browser media editors, and custom web builds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ARCHIVE_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[44px] px-4 py-2 rounded-md font-sans text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--ink-primary)] text-[#07080C]"
                      : "bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 p-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center space-y-4">
            <p className="text-sm text-[var(--ink-muted)]">
              No projects match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => setFilter("All Work")}
              className="min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--brand-red-cta)] text-white font-sans text-sm font-medium"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {featuredTop.length > 0 && (
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {featuredTop.map((project) => (
                  <ArchiveCard
                    key={project.slug}
                    project={project}
                    featuredLayout
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {remainingGrid.map((project) => (
                <ArchiveCard
                  key={project.slug}
                  project={project}
                  featuredLayout={false}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        projects={PORTFOLIO_PROJECTS}
      />
    </section>
  );
}
