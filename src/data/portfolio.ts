export type PortfolioCategory =
  | "Web Apps & Products"
  | "Hospitality & Brand Web"
  | "Media & Editorial";

export interface PortfolioProject {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  categories: PortfolioCategory[];
  featured: boolean;
  year: string;
  role: string;
  overview: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  imagePath: string;
  accentHex: string;
  visualTag: string;
}

/**
 * Strictly verified against https://api.github.com/users/menogt/repos
 * Only the 6 approved projects are included.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    index: "01",
    slug: "wanderroute",
    title: "WanderRoute",
    subtitle: "Sri Lanka Travel & Itinerary Planner",
    summary:
      "Structured travel routing and itinerary web application built for exploring Sri Lanka destinations with clean, fast planning UX.",
    categories: ["Web Apps & Products"],
    featured: true,
    year: "2025",
    role: "Product Engineering & Interactive Travel UX",
    overview:
      "WanderRoute maps multi-stop journeys across Sri Lanka into day-by-day itineraries. Built around drag-and-drop stop scheduling, clear destination hierarchy, and direct route editing for independent travelers and tour operators.",
    highlights: [
      "Interactive itinerary builder with drag-and-drop stop reordering powered by DnD Kit",
      "Curated Sri Lanka regional routing spanning coast, hill country, and cultural triangles",
      "Accessible Radix UI primitives styled with a focused travel layout",
      "Production TypeScript architecture deployed on Vercel with fast client-side state updates",
    ],
    tech: ["TypeScript", "React", "Vite", "DnD Kit", "Radix UI", "Tailwind CSS"],
    githubUrl: "https://github.com/menogt/wanderroute",
    liveUrl: "https://wanderroute.vercel.app",
    imagePath: "/portfolio/wanderroute.webp",
    accentHex: "#373E51",
    visualTag: "ITINERARY ENGINE / SRI LANKA",
  },
  {
    index: "02",
    slug: "meno-cuts",
    title: "Meno Cuts",
    subtitle: "Browser-Based Multi-Track Video Editor",
    summary:
      "Nonlinear web video editing workspace featuring timeline track management, precision scrubbing, clip controls, and real-time composition in the browser.",
    categories: ["Media & Editorial", "Web Apps & Products"],
    featured: true,
    year: "2025",
    role: "Graphics Engineering & NLE Architecture",
    overview:
      "menoCuts is a browser-native WebGL2 multi-layer video editor and beat-reactive shader engine. It brings GPU-accelerated compositing, timeline track layering, and audio-reactive visual passes straight into React without native desktop installs.",
    highlights: [
      "Custom WebGL2 multi-layer compositing pipeline with beat-reactive GLSL shaders",
      "Multi-track nonlinear timeline with frame-accurate playhead scrubbing and clip trimming",
      "Local browser execution built in strict TypeScript and React 19",
      "Dark workstation interface modeled after modern NLE grading suites",
    ],
    tech: [
      "TypeScript",
      "React 19",
      "WebGL2",
      "GLSL Shaders",
      "Tailwind CSS",
      "Vite",
    ],
    githubUrl: "https://github.com/menogt/menoCuts",
    // No public deployment homepage is listed on https://github.com/menogt/menoCuts
    liveUrl: "",
    imagePath: "/portfolio/meno-cuts.webp",
    accentHex: "#FE1F20",
    visualTag: "WEBGL2 / SHADER NLE",
  },
  {
    index: "03",
    slug: "grand-amalya",
    title: "Grand Amalya",
    subtitle: "Luxury Hotel, Pool & Banquet Venue Website",
    summary:
      "Hospitality and wedding-venue web design built for The Grand Amalya (Homagama), presenting rooms, banquet halls, amenities, and direct guest inquiries.",
    categories: ["Hospitality & Brand Web"],
    featured: false,
    year: "2025",
    role: "Brand Web Design & Performance Engineering",
    overview:
      "Built for The Grand Amalya in Homagama, this hospitality site pairs editorial photography with direct booking pathways for wedding receptions, corporate banquets, and private pool stays.",
    highlights: [
      "Astro 5 static architecture engineered for fast mobile loading",
      "Dedicated sections for grand banquet halls, poolside spaces, and suite stays",
      "Guest inquiry flow tailored for wedding and event planners",
      "Semantic markup and local search structure for Sri Lankan hospitality discovery",
    ],
    tech: ["Astro 5", "Custom CSS", "JavaScript", "SEO Architecture"],
    githubUrl: "https://github.com/menogt/Grand-amalya",
    liveUrl: "https://grand-amalya.vercel.app",
    imagePath: "/portfolio/grand-amalya.webp",
    accentHex: "#373E51",
    visualTag: "HOSPITALITY / HOMAGAMA",
  },
  {
    index: "04",
    slug: "meno-arena",
    title: "Meno Arena",
    subtitle: "Competitive Gaming & Esports Arena Platform",
    summary:
      "Dark-mode web platform built for esports tournaments, competitive rosters, match operations, and gaming communities.",
    categories: ["Web Apps & Products", "Hospitality & Brand Web"],
    featured: false,
    year: "2025",
    role: "Full-Stack Platform Design & Engineering",
    overview:
      "Meno Arena (menosport-esport-platform) is a tournament and competitive esports platform combining a high-contrast dark match-room UI with structured match operations, player rosters, and typed full-stack APIs.",
    highlights: [
      "End-to-end typed tRPC API layer backed by Drizzle ORM and PostgreSQL schemas",
      "Tournament bracket, roster management, and competitive match-room workflows",
      "High-contrast dark UI engineered for dense match-day telemetry",
      "Automated test suite and build pipeline via Vitest, esbuild, and Vite",
    ],
    tech: [
      "TypeScript",
      "React",
      "tRPC",
      "Drizzle ORM",
      "PostgreSQL",
      "Vite",
    ],
    githubUrl: "https://github.com/menogt/menosport-esport-platform",
    liveUrl: "https://menoarena.vercel.app",
    imagePath: "/portfolio/meno-arena.webp",
    accentHex: "#FE1F20",
    visualTag: "ESPORTS / FULL-STACK",
  },
  {
    index: "05",
    slug: "newsdesk",
    title: "NewsDesk",
    subtitle: "Modern Digital Newsroom & Publishing Platform",
    summary:
      "Structured editorial publishing web application featuring clean typographic hierarchy, multi-category news architecture, and article management workflows.",
    categories: ["Media & Editorial"],
    featured: false,
    year: "2024",
    role: "Editorial Web Architecture & Backend Workflows",
    overview:
      "NewsDesk is a digital newsroom built for a university web development module, organizing breaking stories, category desks, and editorial publishing workflows inside a newspaper-inspired hierarchy.",
    highlights: [
      "Multi-category editorial layout with clear typographic hierarchy and desk navigation",
      "Server-rendered PHP publishing workflow paired with structured article management",
      "Containerized development environment with Dockerfile and supporting Python utilities",
      "Responsive reading columns tuned for long-form journalism across desktop and mobile",
    ],
    tech: ["PHP", "JavaScript", "CSS", "Python", "Docker"],
    githubUrl: "https://github.com/menogt/newsdesk",
    liveUrl: "https://newsdeskkk.free.nf/",
    imagePath: "/portfolio/newsdesk.webp",
    accentHex: "#373E51",
    visualTag: "DIGITAL NEWSROOM / CMS",
  },
  {
    index: "06",
    slug: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "Personal Developer & Creative Studio Site",
    summary:
      "Interactive personal portfolio highlighting computer science engineering, visual craft, and full-stack web projects with scroll-linked GSAP transitions and responsive layout.",
    categories: ["Hospitality & Brand Web"],
    featured: false,
    year: "2025",
    role: "Creative Direction, 3D WebGL & Motion Engineering",
    overview:
      "Personal creative engineering portfolio for Menaka Perera pairing Three.js real-time 3D rendering, N8AO ambient occlusion post-processing, and pinned GSAP ScrollTrigger timelines into an interactive web build.",
    highlights: [
      "Real-time Three.js scene enhanced with N8AO ambient occlusion and postprocessing passes",
      "GSAP ScrollTrigger transitions paired with a responsive modular type scale",
      "Strict TypeScript and React 19 architecture compiled cleanly with Vite",
      "Structured as a technical index uniting CS systems work and real-time graphics",
    ],
    tech: [
      "TypeScript",
      "React 19",
      "Three.js",
      "GSAP",
      "Postprocessing",
      "Vite",
    ],
    githubUrl: "https://github.com/menogt/menaka-my--portfolio",
    liveUrl: "https://menaka-perera.netlify.app/",
    imagePath: "/portfolio/portfolio-website.webp",
    accentHex: "#373E51",
    visualTag: "THREE.JS / WEBGL LAB",
  },
];
