import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MENOPIXELS.STUDIO | AI Product Cinema & Web Engineering Lab",
  description:
    "Custom AI identity models trained on your exact product, cinema-grade 9:16 video ads delivered in 48 hours, and bespoke web engineering.",
  metadataBase: new URL("https://menopixels.studio"),
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "MENOPIXELS.STUDIO | AI Product & UGC Video Ad Studio",
    description:
      "We train custom AI identity models on your exact product and deliver cinema-grade 9:16 video ads in 48 hours. Zero shipping. Zero studio rentals. Zero warped labels.",
    type: "website",
    images: [
      {
        url: "/brand/logo-stacked.jpg",
        width: 1000,
        height: 1000,
        alt: "MenoPixels Studio brand mark",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[var(--bg-void)] text-[var(--ink-primary)] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
