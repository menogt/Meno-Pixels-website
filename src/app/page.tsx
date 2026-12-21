import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectDirectory } from "@/components/ProjectDirectory";
import { MENO_CHARTS_DOWNLOADS, MENO_CHARTS_VERSION, getProjectBySlug } from "@/data/projects";

export default function HomePage() {
  const mt5Download = MENO_CHARTS_DOWNLOADS[0];
  const standardDownload = MENO_CHARTS_DOWNLOADS[1];
  const voiceframe = getProjectBySlug("voiceframe")!;
  const menocuts = getProjectBySlug("cuts")!;
  const gravitas = getProjectBySlug("gravitas")!;

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Section 1: Asymmetric 7/5 Studio Editorial Opening + Flagship MT5 Download Sheet */}
        <section className="py-12 md:py-20">
          <div className="site-wrap grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[clamp(2.65rem,6vw,4.5rem)] leading-[1.03] tracking-tight">
                Software built in the open by Meno Pixels.
              </h1>
              <p
                className="mt-5 max-w-2xl text-[clamp(1.02rem,1.4vw,1.18rem)] leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                Meno Pixels is an independent studio publishing local-first Windows software,
                browser video and GLSL graphics tools, security workflows, and web apps. Every
                project lives at its own slash route on this domain so you can jump straight to
                downloads or source code.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mt5Download.href} className="btn-primary">
                  Download Meno Charts MT5 (v{MENO_CHARTS_VERSION})
                </a>
                <Link href="/voiceframe" className="btn-secondary">
                  Open /voiceframe AI Video Builder
                </Link>
              </div>

              <div className="hairline-top mt-10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
                  Quick Slash Shortcuts
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/charts" className="route-tag">
                    menopixels.studio/charts
                  </Link>
                  <Link href="/voiceframe" className="route-tag">
                    menopixels.studio/voiceframe
                  </Link>
                  <Link href="/cuts" className="route-tag">
                    menopixels.studio/cuts
                  </Link>
                  <Link href="/gravitas" className="route-tag">
                    menopixels.studio/gravitas
                  </Link>
                  <Link href="/vibefortify" className="route-tag">
                    menopixels.studio/vibefortify
                  </Link>
                </div>
              </div>
            </div>

            <aside
              aria-label="Meno Charts MT5 flagship download"
              className="flagship-sheet p-6 sm:p-7 lg:col-span-5"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/menocharts-mark.png"
                  alt="Meno Charts desktop icon"
                  width={48}
                  height={48}
                  fetchPriority="high"
                  className="h-12 w-12 rounded-md"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold leading-tight">Meno Charts MT5</h2>
                    <span className="font-code text-xs" style={{ color: "var(--ink-muted)" }}>
                      v{MENO_CHARTS_VERSION}
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                    Native Windows WebView2 Desktop App · MIT
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                Standalone multi-pane charting terminal built with zero npm runtime dependencies.
                Connects directly to your local MetaTrader 5 terminal, stores drawings and candles
                in local SQLite, and includes 90+ indicators plus 75+ drawing tools.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <a href={mt5Download.href} className="btn-primary w-full">
                  Download MT5 Setup (.exe, x64)
                </a>
                <a href={standardDownload.href} className="btn-secondary w-full">
                  Download Standard Edition (.exe, x64)
                </a>
              </div>

              <div className="hairline-top mt-5 flex flex-wrap items-center justify-between gap-2 pt-4 text-sm">
                <Link href="/charts" className="font-semibold underline underline-offset-4" style={{ color: "var(--accent)" }}>
                  All downloads &amp; setup notes (/charts)
                </Link>
                <a
                  href="https://github.com/menogt/MenoCharts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Source on GitHub
                </a>
              </div>

              <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                Windows release builds are produced on GitHub-hosted runners and configured for
                open-source code signing by the SignPath Foundation.
              </p>
            </aside>
          </div>
        </section>

        {/* Section 2: Interactive Filterable Slash-Route Ledger */}
        <ProjectDirectory />

        {/* Section 3: Asymmetric Video & Creative Tools Feature Band */}
        <section id="video-tools" aria-labelledby="video-tools-heading" className="hairline-top py-14 md:py-20">
          <div className="site-wrap">
            <h2
              id="video-tools-heading"
              className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.08] tracking-tight"
            >
              Video, Audio &amp; Real-Time Shaders
            </h2>
            <p className="mt-2 max-w-2xl text-[0.98rem]" style={{ color: "var(--ink-muted)" }}>
              Tools built for creators who want direct control over pacing, voiceover alignment,
              and GPU shaders instead of black-box templates.
            </p>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <article
                className="flex flex-col justify-between rounded-lg p-6 sm:p-8 lg:col-span-7"
                style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link href="/voiceframe" className="route-tag">
                      /voiceframe
                    </Link>
                    <span className="font-code text-xs" style={{ color: "var(--ink-muted)" }}>
                      Alias: /video · MIT License
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-[clamp(1.75rem,3vw,2.4rem)] leading-tight">
                    {voiceframe.name}: AI Video Builder Synced to Your Voice
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {voiceframe.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm" style={{ color: "var(--ink)" }}>
                    {voiceframe.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="font-code font-semibold" style={{ color: "var(--accent)" }} aria-hidden="true">
                          /
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/voiceframe" className="btn-primary">
                    Open /voiceframe guide
                  </Link>
                  <a
                    href={voiceframe.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View VoiceFrame on GitHub
                  </a>
                </div>
              </article>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <article
                  className="rounded-lg p-6"
                  style={{ backgroundColor: "var(--surface-2)", border: "1px solid var(--border)" }}
                >
                  <Link href="/cuts" className="route-tag">
                    /cuts
                  </Link>
                  <h3 className="mt-3 text-xl font-bold">{menocuts.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {menocuts.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm">
                    <Link href="/cuts" className="font-semibold underline underline-offset-4" style={{ color: "var(--accent)" }}>
                      Inspect /cuts
                    </Link>
                    <a
                      href={menocuts.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      GitHub repository
                    </a>
                  </div>
                </article>

                <article
                  className="rounded-lg p-6"
                  style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <Link href="/gravitas" className="route-tag">
                    /gravitas
                  </Link>
                  <h3 className="mt-3 text-xl font-bold">{gravitas.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {gravitas.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm">
                    <Link href="/gravitas" className="font-semibold underline underline-offset-4" style={{ color: "var(--accent)" }}>
                      Inspect /gravitas
                    </Link>
                    <a
                      href={gravitas.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: "var(--ink)" }}
                    >
                      GitHub repository
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Studio Colophon / About */}
        <section id="about" aria-labelledby="about-heading" className="hairline-top py-14 md:py-20">
          <div className="site-wrap grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.1] tracking-tight"
              >
                Why Meno Pixels builds locally first
              </h2>
            </div>
            <div className="space-y-4 text-[0.98rem] leading-relaxed md:col-span-7" style={{ color: "var(--ink-muted)" }}>
              <p>
                Most modern tools lock simple workflows behind subscriptions, opaque servers, or
                bloated browser bundles. Meno Pixels builds focused software that runs directly on
                your own hardware whenever possible: local SQLite databases in Meno Charts, browser
                WebGL2 shaders in menoCuts, and portable prompt pipelines in VoiceFrame.
              </p>
              <p>
                Source code, tests, and release workflows stay public on GitHub so users can inspect
                what runs on their machines, file issues, or build from source themselves.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/menogt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Browse all repos on GitHub
                </a>
                <a
                  href="https://www.youtube.com/@meno6767"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Watch builds on YouTube
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
