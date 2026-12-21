"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";

export function ProjectDirectory() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (!q) return true;
      const haystack = [
        project.name,
        `/${project.slug}`,
        project.summary,
        project.category,
        ...project.stack,
        ...(project.aliases || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const resetFilters = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <section id="directory" aria-labelledby="directory-heading" className="hairline-top py-14 md:py-20">
      <div className="site-wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="directory-heading"
              className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.08] tracking-tight"
            >
              Project Directory
            </h2>
            <p className="mt-2 max-w-2xl text-[0.98rem]" style={{ color: "var(--ink-muted)" }}>
              Every Meno Pixels tool has a direct slash URL on this domain. Filter by category or
              search by name, stack, or route.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="project-search" className="mb-1.5 block text-sm font-medium" style={{ color: "var(--ink)" }}>
              Filter projects
            </label>
            <div className="flex gap-2">
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search /charts, WebGL2, video..."
                className="min-h-[44px] w-full rounded-md px-3 text-sm"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--ink)",
                  border: "1px solid var(--border-strong)",
                }}
              />
              {(query || category !== "All") && (
                <button type="button" onClick={resetFilters} className="btn-secondary shrink-0 px-3 text-sm">
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Project categories"
          className="mt-6 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className="min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: active ? "var(--ink)" : "var(--surface)",
                  color: active ? "var(--bg)" : "var(--ink)",
                  border: `1px solid ${active ? "var(--ink)" : "var(--border-strong)"}`,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm" role="status" aria-live="polite" style={{ color: "var(--ink-muted)" }}>
          Showing {filtered.length} of {PROJECTS.length} published repositories.
        </p>

        {filtered.length === 0 ? (
          <div
            className="mt-6 rounded-lg p-8 text-center"
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <p className="text-base font-semibold">No Meno Pixels project matches &ldquo;{query}&rdquo;.</p>
            <p className="mt-1 text-sm" style={{ color: "var(--ink-muted)" }}>
              Clear your search term or switch back to All categories to view every repository.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary mt-4">
              Reset filters
            </button>
          </div>
        ) : (
          <ol className="hairline-top mt-4 list-none p-0">
            {filtered.map((project) => (
              <li
                key={project.slug}
                className="hairline-bottom grid gap-4 py-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <Link href={`/${project.slug}`} className="route-tag">
                    /{project.slug}
                  </Link>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">
                    <Link
                      href={`/${project.slug}`}
                      className="hover:underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: "var(--ink-muted)" }}>
                    {project.category} · {project.license}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {project.summary}
                  </p>
                  <p className="font-code mt-2 text-xs" style={{ color: "var(--ink-muted)" }}>
                    {project.stack.join(" / ")}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                  {project.downloads?.[0] ? (
                    <a href={project.downloads[0].href} className="btn-primary text-sm">
                      Download MT5
                    </a>
                  ) : project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm"
                    >
                      Open app
                    </a>
                  ) : null}

                  <Link href={`/${project.slug}`} className="btn-secondary text-sm">
                    Open /{project.slug}
                  </Link>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm"
                  >
                    GitHub
                  </a>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
