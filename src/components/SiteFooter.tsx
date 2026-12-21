import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="hairline-top mt-16 py-10 md:mt-24 md:py-12" style={{ backgroundColor: "var(--surface-2)" }}>
      <div className="site-wrap grid gap-8 md:grid-cols-12 md:items-start">
        <div className="md:col-span-7">
          <div className="mb-3">
            <img
              src="/brand/logo-horizontal.png"
              alt="Meno Pixels"
              width={122}
              height={36}
              className="logo-light h-8 w-auto"
            />
            <img
              src="/brand/logo-horizontal-dark.png"
              alt="Meno Pixels"
              width={122}
              height={36}
              className="logo-dark h-8 w-auto"
            />
          </div>
          <p className="max-w-xl text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            Meno Pixels is an independent software studio run by Menaka Perera. Projects here cover
            local-first desktop charting, video and WebGL tooling, backend security workflows, and web
            applications.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            Meno Charts Windows releases are configured for free open-source code signing through{" "}
            <a
              href="https://signpath.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:opacity-80"
              style={{ color: "var(--ink)" }}
            >
              SignPath.io
            </a>
            , using a certificate by the{" "}
            <a
              href="https://signpath.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:opacity-80"
              style={{ color: "var(--ink)" }}
            >
              SignPath Foundation
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm md:col-span-5">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
              Direct Routes
            </h2>
            <ul className="space-y-1">
              <li>
                <Link href="/charts" className="inline-flex min-h-[36px] items-center hover:underline" style={{ color: "var(--ink)" }}>
                  /charts (Meno Charts)
                </Link>
              </li>
              <li>
                <Link href="/voiceframe" className="inline-flex min-h-[36px] items-center hover:underline" style={{ color: "var(--ink)" }}>
                  /voiceframe (AI Video Builder)
                </Link>
              </li>
              <li>
                <Link href="/cuts" className="inline-flex min-h-[36px] items-center hover:underline" style={{ color: "var(--ink)" }}>
                  /cuts (menoCuts)
                </Link>
              </li>
              <li>
                <Link href="/vibefortify" className="inline-flex min-h-[36px] items-center hover:underline" style={{ color: "var(--ink)" }}>
                  /vibefortify (Security)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-muted)" }}>
              Organization
            </h2>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://github.com/menogt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  GitHub (@menogt)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@meno6767"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  YouTube (@meno6767)
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/menogt/MenoCharts/blob/main/PRIVACY.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="mailto:menakaperera903@gmail.com"
                  className="inline-flex min-h-[36px] items-center hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  Contact Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="site-wrap hairline-top mt-8 pt-5 text-xs" style={{ color: "var(--ink-muted)" }}>
        Copyright 2026 Meno Pixels. Open-source repositories carry their individual licenses on GitHub.
      </div>
    </footer>
  );
}
