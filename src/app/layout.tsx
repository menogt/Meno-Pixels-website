import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e14" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://menopixels.studio"),
  title: {
    default: "Meno Pixels | Independent Software Studio",
    template: "%s | Meno Pixels",
  },
  description:
    "Meno Pixels builds open-source financial charting software, video and GLSL creative tools, backend security blueprints, and web applications.",
  openGraph: {
    title: "Meno Pixels",
    description:
      "Home of Meno Charts, VoiceFrame, menoCuts, Gravitas-01, VibeFortify, and studio web projects.",
    url: "https://menopixels.studio",
    siteName: "Meno Pixels",
    images: [{ url: "/brand/logo-stacked.jpg", width: 1000, height: 1000, alt: "Meno Pixels logo" }],
    type: "website",
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem("menopixels-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${jakartaSans.variable} ${ibmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
