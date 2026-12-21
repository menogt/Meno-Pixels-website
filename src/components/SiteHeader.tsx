"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/#directory", label: "Directory" },
  { href: "/charts", label: "Meno Charts" },
  { href: "/voiceframe", label: "VoiceFrame" },
  { href: "/#about", label: "About" },
];

const themeListeners = new Set<() => void>();

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => {
    themeListeners.delete(cb);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

function setDocumentTheme(next: "light" | "dark") {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("menopixels-theme", next);
  } catch {
    // Ignore storage failures in restricted browsing modes.
  }
  themeListeners.forEach((fn) => fn());
}

export function SiteHeader() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleTheme = () => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setDocumentTheme(current === "dark" ? "light" : "dark");
  };

  return (
    <header className="hairline-bottom" style={{ backgroundColor: "var(--bg)" }}>
      <div className="site-wrap flex items-center justify-between gap-4 py-3.5">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded focus-visible:outline-2"
          aria-label="Meno Pixels home"
        >
          <img
            src="/brand/logo-horizontal.png"
            alt="Meno Pixels"
            width={136}
            height={40}
            className="logo-light h-9 w-auto"
          />
          <img
            src="/brand/logo-horizontal-dark.png"
            alt="Meno Pixels"
            width={136}
            height={40}
            className="logo-dark h-9 w-auto"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-[var(--surface-2)]"
              style={{ color: "var(--ink)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="btn-secondary px-3 text-sm"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </>
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              )}
            </svg>
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="btn-secondary px-3 text-sm md:hidden"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="hairline-top md:hidden"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <div className="site-wrap flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium hover:bg-[var(--surface-2)]"
                style={{ color: "var(--ink)" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
