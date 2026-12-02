# ASSETS_GUIDE.md : MENOPIXELS.STUDIO

Drop your rendered media files directly into the `/public/` paths below. The brand logos, favicons, and 3 real-time Three.js 3D models (`HeroBottle3D`, `CameraRig3D`, and `ProductTurntable3D`) are already active out of the box.

---

## 1. Installed Brand Logos & Favicons
- `public/brand/logo-horizontal-dark.png` (`814x237`) : Dark-surface logo used in top navigation bar, footer, and `/demo/[slug]` header
- `public/brand/logo-mark-dark.png` (`916x528`) : Dark-surface monogram used in Act I bottom telemetry rail
- `public/brand/logo-horizontal.png` (`814x237`) : Light-surface horizontal logo variant
- `public/brand/logo-mark.png` (`916x528`) : Light-surface monogram variant
- `public/brand/logo-stacked.jpg` (`1000x1000`) : Stacked square logo used for OpenGraph preview
- `src/app/icon.png` & `src/app/apple-icon.png` (`512x512`) : Next.js App Router browser tab & touch icons
- **Brand Palette:** `#373E51` (Slate Navy), `#FE1F20` / `#D91618` (Signal Red), `#07080C` (Obsidian Void), `#F5F6F8` (Alabaster)

---

## 2. Act I : Scroll-Scrubbing Hero WebP Sequence
`ScrollScrubCanvas.tsx` probes `frame_0001.webp`. When present, it preloads frames 1 to 15 immediately and streams the remaining frames synced to scroll. When absent, it automatically renders the real-time Three.js `HeroBottle3D` model.

- **Directory:** `public/frames/hero/`
- **Naming pattern:** `frame_0001.webp` through `frame_0096.webp`
- **Recommended specs:** `1920x1080` (or `1440x810`), WebP quality `80 to 85`, 24fps source

---

## 3. Act II : Before / After Identity Lock Slider (Optional)
`BeforeAfterSlider.tsx` checks for these two images and swaps out the procedural comparison automatically when found:

- `public/before-after/generic-ai.webp` : Generic AI prompt frame
- `public/before-after/menopixels-lora.webp` : MenoPixels Custom LoRA frame

---

## 4. Act III : Screening Room 9:16 Vertical Reels
Pre-configured in `src/data/reels.ts`. Cards play muted on hover and open inside `ReelLightbox.tsx`.

- **Recommended specs:** `1080x1920` (9:16 vertical), H.264 `.mp4`, `-movflags +faststart`

| Reel Title | Exact File Path |
|---|---|
| Luxury Skincare Serum: Spec Commercial | `public/reels/skincare-serum.mp4` |
| Artisan Coffee & Beverage: Macro Motion | `public/reels/artisan-coffee.mp4` |
| DTC Lifestyle Hook: UGC Retention Cut | `public/reels/dtc-lifestyle-ugc.mp4` |
| High-Tempo Visual Edit & Motion Study | `public/reels/motion-study-fx.mp4` |

---

## 5. Act IV : Portfolio Screenshots (Strictly 6 Approved Projects)
Pre-configured in `src/data/portfolio.ts` for Archive cards and `CaseStudyDrawer`.

| Project | Exact File Path |
|---|---|
| WanderRoute | `public/portfolio/wanderroute.webp` |
| Meno Cuts | `public/portfolio/meno-cuts.webp` |
| Grand Amalya | `public/portfolio/grand-amalya.webp` |
| Meno Arena | `public/portfolio/meno-arena.webp` |
| NewsDesk | `public/portfolio/newsdesk.webp` |
| Portfolio Website | `public/portfolio/portfolio-website.webp` |

---

## 6. Private VIP Client Demos (`/demo/[slug]`)
Pre-configured in `src/data/demos.ts`. Visit `/demo/sample-brand` to preview the VIP screening room (renders the interactive `ProductTurntable3D` model until your `.mp4` is added).

- **Default demo video path:** `public/demos/sample-brand.mp4`
- **Contact Form Endpoint:** Replace `FORM_ENDPOINT` in `src/components/acts/ActFiveCommission.tsx` with your live Formspree or Web3Forms URL.
