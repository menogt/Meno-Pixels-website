# DESIGN.md: Meno Pixels Studio (`menopixels.studio`)

## Design Read
Reading this as: Independent software studio organization directory (`menopixels.studio`) for developers, traders, and creators, in a warm editorial monograph style with a working Light/Dark theme toggle, dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.

## Identity & Rationale (R-31)
- **Palette:** Warm Editorial Paper (`#F7F5F0`) with Deep Slate Ink (`#161A24`) in Light Mode and Obsidian Void (`#0C0E14`) with Alabaster (`#F5F6F8`) in Dark Mode, paired with Meno Pixels' existing Signal Red accent (`#B81416` light / `#FF6B6D` dark text / `#C41618` dark button). Warm paper avoids sterile default white, aligns with the installed light and dark horizontal brand logos, and reserves Signal Red for primary download and route actions only.
- **Typography:** `Instrument Serif` for display headlines gives Meno Pixels a distinct editorial studio voice instead of default tech sans; `Plus Jakarta Sans` handles body readability and UI controls; `IBM Plex Mono` is restricted strictly to literal slash paths (`/charts`, `/voiceframe`), version tags, and SHA-256 metadata.
- **Layout & Rhythm (RHYTHM 3):** Intentionally varied section compositions across the page:
  1. Asymmetric 7/5 editorial opening pairing studio statement with the Meno Charts MT5 flagship download sheet.
  2. Interactive filterable slash-route ledger table (searchable directory of all 8 real Meno Pixels projects, not uniform cards).
  3. Asymmetric creative tools feature band highlighting VoiceFrame (`/voiceframe`), menoCuts (`/cuts`), and Gravitas-01 (`/gravitas`) with visual weight proportional to each project.
  4. Compact 2-column studio colophon and contact footer with only real destinations.
- **Identity Motif:** Literal monospace slash routes (`/charts`, `/voiceframe`, `/cuts`) paired with crisp architectural hairline rules (`1px solid var(--border)`), reinforcing that every studio product lives at a clean `menopixels.studio/<slug>` address.
- **Radius & Elevation:** Deliberate small sharp editorial radii (`2px` badges/routes, `6px` buttons/inputs, `8px` primary download sheet) with flat ground surfaces and a single subtle elevation border on the flagship download sheet. Zero glassmorphism, zero glows, zero background grids, zero pill-everything.
- **Motion (MOTION 1):** Crisp state transitions on hover, active, and focus only (`150ms`), honoring `prefers-reduced-motion: reduce`. No scroll-jacking, no endless loops, no stacked entrance animations.
