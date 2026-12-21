export type ProjectCategory = "Trading & Security" | "Video & 3D" | "Web Apps";

export interface ProjectDownload {
  label: string;
  detail: string;
  href: string;
  primary?: boolean;
}

export interface StudioProject {
  slug: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  stack: string[];
  license: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  updated: string;
  highlights: string[];
  downloads?: ProjectDownload[];
  aliases?: string[];
  logoSrc?: string;
  logoAlt?: string;
}

export const MENO_CHARTS_VERSION = "1.6.2";

export const MENO_CHARTS_DOWNLOADS: ProjectDownload[] = [
  {
    label: `Download Meno Charts MT5 Setup (v${MENO_CHARTS_VERSION})`,
    detail: "Windows x64 installer with native WebView2 window and MetaTrader 5 bridge",
    href: `https://github.com/menogt/MenoCharts/releases/download/v${MENO_CHARTS_VERSION}/MenoCharts-MT5-Setup-${MENO_CHARTS_VERSION}-x64.exe`,
    primary: true,
  },
  {
    label: `Download Standard Edition Setup (v${MENO_CHARTS_VERSION})`,
    detail: "Windows x64 installer using public market APIs (switchable to MT5)",
    href: `https://github.com/menogt/MenoCharts/releases/download/v${MENO_CHARTS_VERSION}/MenoCharts-Standard-Setup-${MENO_CHARTS_VERSION}-x64.exe`,
  },
  {
    label: "MT5 Portable ZIP (x64)",
    detail: "No installation required; unpack and run directly",
    href: `https://github.com/menogt/MenoCharts/releases/download/v${MENO_CHARTS_VERSION}/MenoCharts-MT5-Portable-${MENO_CHARTS_VERSION}-x64.zip`,
  },
  {
    label: "SHA-256 Checksums & All Releases",
    detail: "Verify installer hashes and browse all GitHub releases",
    href: `https://github.com/menogt/MenoCharts/releases/tag/v${MENO_CHARTS_VERSION}`,
  },
];

export const PROJECTS: StudioProject[] = [
  {
    slug: "charts",
    name: "Meno Charts",
    category: "Trading & Security",
    summary: "Local-first Windows charting terminal with MetaTrader 5 live bridge, 90+ indicators, and 75+ drawing tools.",
    description:
      "Meno Charts is an MIT-licensed financial charting terminal built with zero external npm runtime dependencies. It runs as a standalone Windows desktop app using embedded WebView2 and SQLite local storage, supporting multi-pane charts, multi-color Fibonacci and Gann drawing tools, bar replay, strategy testing, price alerts, and a local MetaTrader 5 data bridge.",
    stack: ["Node.js", "SQLite", "WebView2", "MQL5", "Lightweight Charts"],
    license: "MIT",
    repoUrl: "https://github.com/menogt/MenoCharts",
    updated: "2026-12-21",
    highlights: [
      "Standalone Windows desktop installers for both MT5 Bridge Edition and Standard Edition.",
      "90+ built-in technical indicators, 75+ drawing tools with TradingView-style Fibonacci color palettes, and persistent cross-timeframe drawings.",
      "Local SQLite storage for watchlists, workspaces, alerts, and cached market candles with zero telemetry.",
      "Includes both MenoChartsBridge.mq5 (zero-Python MQL5 Expert Advisor) and a Python MT5 bridge script.",
    ],
    downloads: MENO_CHARTS_DOWNLOADS,
    aliases: ["/mt5", "/menocharts"],
    logoSrc: "/brand/menocharts-mark.png",
    logoAlt: "Meno Charts application mark",
  },
  {
    slug: "voiceframe",
    name: "VoiceFrame",
    category: "Video & 3D",
    summary: "AI video builder skill that turns a reference motion-graphics clip and voiceover into timed prompts and synced text video.",
    description:
      "VoiceFrame by Meno takes a reference motion-graphics video you like and your own voiceover audio, then builds a style guide, a beat sheet timed to the spoken word, copy-paste prompts per scene for Omni Flash, Veo, Kling, Seedance, Sora, and Runway, plus a correctly spelled text-overlay video (transparent MOV and green-screen MP4) aligned to your narration.",
    stack: ["JavaScript", "FFmpeg", "AI Video Workflows"],
    license: "MIT",
    repoUrl: "https://github.com/menogt/voiceframe",
    updated: "2026-09-26",
    highlights: [
      "Analyzes a reference motion-graphics reel to extract framing, pacing, and visual style rules.",
      "Aligns shot timing directly to your uploaded voiceover audio.",
      "Outputs scene-by-scene prompts for Veo, Kling, Sora, Runway, Seedance, and Omni Flash.",
      "Generates accurately spelled overlay text as transparent MOV and green-screen MP4 for direct timeline drops.",
    ],
    aliases: ["/video", "/ai-video"],
  },
  {
    slug: "cuts",
    name: "menoCuts",
    category: "Video & 3D",
    summary: "Browser-based WebGL2 multi-layer video editor and beat-reactive GLSL shader engine.",
    description:
      "menoCuts is a real-time non-linear video editor that runs in the browser on WebGL2 ping-pong framebuffers and WebAudio. It pairs multi-track video layering with hot-reloadable GLSL ES 3.00 shader bundles so editors can build custom visual effects without leaving the browser.",
    stack: ["TypeScript", "React", "WebGL2", "GLSL", "WebAudio"],
    license: "Source Available",
    repoUrl: "https://github.com/menogt/menoCuts",
    updated: "2026-11-29",
    highlights: [
      "Ping-pong framebuffer GPU shader pipeline running GLSL ES 3.00 effect bundles.",
      "Built-in passes for 2-pass bloom, chromatic aberration, RGB glitch, retro VHS, color grading, and Gaussian blur.",
      "Live GLSL shader hot-reload and custom shader bundle creator.",
      "Multi-track layering with optical opacity blending and WebAudio beat reactivity.",
    ],
    aliases: ["/menocuts"],
  },
  {
    slug: "gravitas",
    name: "Gravitas-01",
    category: "Video & 3D",
    summary: "3D localized gravimetric field simulator built with Three.js and custom GLSL shaders.",
    description:
      "Gravitas-01 renders interactive three-dimensional gravitational field distortions in real time using Three.js and custom vertex and fragment GLSL shaders.",
    stack: ["JavaScript", "Three.js", "GLSL"],
    license: "Source Available",
    repoUrl: "https://github.com/menogt/gravitas-01",
    updated: "2026-12-14",
    highlights: [
      "Real-time 3D gravimetric field visualization built on Three.js.",
      "Custom GLSL shaders calculating localized field deformation directly on the GPU.",
      "Interactive viewport controls for inspecting spatial curvature from any angle.",
    ],
  },
  {
    slug: "vibefortify",
    name: "VibeFortify",
    category: "Trading & Security",
    summary: "Backend security skills, hardening blueprints, and OWASP audit workflows for coding agents.",
    description:
      "VibeFortify packages reusable backend security audit procedures, OWASP hardening checklists, and database isolation patterns for Node.js, TypeScript, PostgreSQL, Prisma, and Supabase codebases.",
    stack: ["OWASP", "Node.js", "PostgreSQL", "Supabase", "Agent Skills"],
    license: "MIT",
    repoUrl: "https://github.com/menogt/VibeFortify",
    updated: "2026-12-14",
    highlights: [
      "Structured backend security skills and audit workflows ready for coding agents.",
      "Covers authentication boundaries, SQL/ORM safety, row-level security, SSRF, and secret hygiene.",
      "MIT-licensed reference blueprints with automated validation checks.",
    ],
    aliases: ["/security"],
  },
  {
    slug: "arena",
    name: "Meno Arena",
    category: "Web Apps",
    summary: "Esports tournament operations web platform with live brackets, match rooms, check-in, and team rankings.",
    description:
      "Meno Arena organizes competitive gaming events with a public tournament directory, registration and check-in controls, responsive single-elimination brackets, individual match rooms, team rankings, and a documented relational schema for PostgreSQL and Supabase.",
    stack: ["TypeScript", "Next.js", "Tailwind CSS"],
    license: "Source Available",
    repoUrl: "https://github.com/menogt/menosport-esport-platform",
    liveUrl: "https://menoarena.vercel.app",
    liveLabel: "Open Meno Arena live app",
    updated: "2026-09-16",
    highlights: [
      "Tournament directory with detailed rules, standings, schedules, and prize breakdowns.",
      "Responsive single-elimination brackets and dedicated match rooms.",
      "Team rosters, rankings, and role-based organizer dashboard views.",
    ],
  },
  {
    slug: "wanderroute",
    name: "WanderRoute",
    category: "Web Apps",
    summary: "Sri Lanka trip planning web app connecting itinerary generation with Foursquare and Google Maps.",
    description:
      "WanderRoute helps travelers build day-by-day Sri Lanka itineraries in React and Vite, keeping private API credentials isolated behind server-side functions while surfacing maps and local places.",
    stack: ["TypeScript", "React", "Vite", "Serverless Functions"],
    license: "Source Available",
    repoUrl: "https://github.com/menogt/wanderroute",
    liveUrl: "https://wanderroute.vercel.app",
    liveLabel: "Open WanderRoute live app",
    updated: "2026-11-21",
    highlights: [
      "Day-by-day Sri Lanka route planning tailored to stops and travel pace.",
      "Server-side API proxying so model keys never enter the client bundle.",
      "Integrated Google Maps and Foursquare place discovery.",
    ],
  },
  {
    slug: "mira",
    name: "MIRA",
    category: "Web Apps",
    summary: "Personal routine dashboard for tasks, goals, projects, quick notes, and tool-calling assistant actions.",
    description:
      "MIRA is a private single-user routine workspace organizing daily tasks, long-term goals, active projects, and scratch notes. Notes remain separate from task lists by design, while the server-side assistant executes owner-scoped database tools against Supabase.",
    stack: ["TypeScript", "React", "Supabase"],
    license: "Source Available",
    repoUrl: "https://github.com/menogt/mira-personal-assistant",
    liveUrl: "https://mira-personal-assistant.vercel.app",
    liveLabel: "Open MIRA live app",
    updated: "2026-08-16",
    highlights: [
      "Dedicated views for Today, Tasks, Goals, Projects, Notes, and Assistant.",
      "Server-only provider layer executing real owner-scoped Supabase database tools.",
      "Deliberate separation between quick notes and structured commitments.",
    ],
  },
];

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Trading & Security",
  "Video & 3D",
  "Web Apps",
];

export function getProjectBySlug(slug: string): StudioProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
