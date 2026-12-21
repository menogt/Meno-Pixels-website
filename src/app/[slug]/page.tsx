import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} (/${project.slug})`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main id="main-content" className="flex-1 py-10 md:py-16">
        <div className="site-wrap">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm" style={{ color: "var(--ink-muted)" }}>
            <Link href="/" className="hover:underline underline-offset-4" style={{ color: "var(--ink)" }}>
              Meno Pixels
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-code" style={{ color: "var(--accent)" }}>
              {project.slug}
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                {project.logoSrc && (
                  <img
                    src={project.logoSrc}
                    alt={project.logoAlt || project.name}
                    width={56}
                    height={56}
                    fetchPriority="high"
                    className="h-14 w-14 rounded-md"
                  />
                )}
                <div>
                  <h1 className="font-display text-[clamp(2.35rem,5vw,3.75rem)] leading-[1.04] tracking-tight">
                    {project.name}
                  </h1>
                  <p className="mt-1 text-sm" style={{ color: "var(--ink-muted)" }}>
                    {project.category} · {project.license} · Updated {project.updated}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-[1.05rem] leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.downloads?.[0] && (
                  <a href={project.downloads[0].href} className="btn-primary">
                    {project.downloads[0].label}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {project.liveLabel || `Open ${project.name}`}
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View source on GitHub
                </a>
              </div>

              <section aria-labelledby="highlights-heading" className="hairline-top mt-10 pt-8">
                <h2 id="highlights-heading" className="text-lg font-bold">
                  What it includes
                </h2>
                <ul className="mt-4 space-y-3 text-[0.97rem] leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="font-code font-semibold" style={{ color: "var(--accent)" }} aria-hidden="true">
                        /
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              {project.downloads && (
                <section
                  id="download"
                  aria-labelledby="downloads-heading"
                  className="flagship-sheet p-6"
                >
                  <h2 id="downloads-heading" className="text-lg font-bold">
                    Windows Downloads
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: "var(--ink-muted)" }}>
                    Direct installers built on GitHub Actions from public source.
                  </p>

                  <div className="mt-4 flex flex-col gap-3">
                    {project.downloads.map((dl) => (
                      <div
                        key={dl.href}
                        className="rounded-md p-3.5"
                        style={{ backgroundColor: "var(--surface-2)", border: "1px solid var(--border)" }}
                      >
                        <a
                          href={dl.href}
                          className={dl.primary ? "btn-primary w-full text-sm" : "btn-secondary w-full text-sm"}
                        >
                          {dl.label}
                        </a>
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                          {dl.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    Free open-source code signing is configured through{" "}
                    <a
                      href="https://signpath.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      SignPath.io
                    </a>{" "}
                    using a certificate by the{" "}
                    <a
                      href="https://signpath.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      SignPath Foundation
                    </a>
                    . Read the{" "}
                    <a
                      href="https://github.com/menogt/MenoCharts/blob/main/PRIVACY.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </section>
              )}

              <section
                aria-labelledby="meta-heading"
                className="rounded-lg p-6"
                style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <h2 id="meta-heading" className="text-base font-bold">
                  Route &amp; Technical Metadata
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="shrink-0" style={{ color: "var(--ink-muted)" }}>Canonical URL</dt>
                    <dd className="font-code break-all sm:text-right" style={{ color: "var(--accent)" }}>
                      menopixels.studio/{project.slug}
                    </dd>
                  </div>
                  {project.aliases && project.aliases.length > 0 && (
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="shrink-0" style={{ color: "var(--ink-muted)" }}>Short Redirects</dt>
                      <dd className="font-code break-words sm:text-right">{project.aliases.join(", ")}</dd>
                    </div>
                  )}
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="shrink-0" style={{ color: "var(--ink-muted)" }}>Primary Stack</dt>
                    <dd className="break-words sm:text-right">{project.stack.join(", ")}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="shrink-0" style={{ color: "var(--ink-muted)" }}>License</dt>
                    <dd className="sm:text-right">{project.license}</dd>
                  </div>
                </dl>
              </section>
            </aside>
          </div>

          <nav
            aria-label="Other studio projects"
            className="hairline-top mt-14 grid gap-4 pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/${prevProject.slug}`}
              className="rounded-lg p-5 transition-colors hover:bg-[var(--surface-2)]"
              style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
                Previous project
              </span>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-code text-xs" style={{ color: "var(--accent)" }}>
                  /{prevProject.slug}
                </span>
                <span className="font-semibold">{prevProject.name}</span>
              </div>
            </Link>

            <Link
              href={`/${nextProject.slug}`}
              className="rounded-lg p-5 transition-colors hover:bg-[var(--surface-2)] sm:text-right"
              style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
                Next project
              </span>
              <div className="mt-1 flex items-center gap-2 sm:justify-end">
                <span className="font-code text-xs" style={{ color: "var(--accent)" }}>
                  /{nextProject.slug}
                </span>
                <span className="font-semibold">{nextProject.name}</span>
              </div>
            </Link>
          </nav>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
