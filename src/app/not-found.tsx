import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main id="main-content" className="flex flex-1 items-center py-20">
        <div className="site-wrap max-w-xl">
          <p className="font-code text-sm" style={{ color: "var(--accent)" }}>
            404 / Route Not Found
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-tight">
            That studio route does not exist.
          </h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            Check the slash address or return to the Meno Pixels directory to open Meno Charts,
            VoiceFrame, menoCuts, and other published repositories.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Back to Meno Pixels directory
            </Link>
            <Link href="/charts" className="btn-secondary">
              Open /charts
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
