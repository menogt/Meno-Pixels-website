export type ReelCategory =
  | "Product & UGC Ads"
  | "Commercial Motion"
  | "Editing & FX";

export interface ReelItem {
  id: string;
  index: string;
  title: string;
  category: ReelCategory;
  duration: string;
  aspect: string;
  fps: string;
  videoSrc: string;
  productTag: string;
  hookNote: string;
  lightingMotif: string;
  palette: {
    primary: string;
    secondary: string;
    glow: string;
  };
  beats: string[];
}

export const REEL_ITEMS: ReelItem[] = [
  {
    id: "skincare-serum",
    index: "REEL 01",
    title: "Luxury Skincare Serum: Spec Commercial",
    category: "Product & UGC Ads",
    duration: "0:15",
    aspect: "9:16 Vertical",
    fps: "24fps / 1080x1920",
    videoSrc: "/reels/skincare-serum.mp4",
    productTag: "GLASS DROPPER / CUSTOM LORA",
    hookNote: "0.0s macro refraction + embossed serif typography lock",
    lightingMotif: "Signal Crimson Backlight + Dark Slate Reflections",
    palette: {
      primary: "#FE1F20",
      secondary: "#1B202C",
      glow: "rgba(254, 31, 32, 0.24)",
    },
    beats: [
      "00:00: Dropper tip macro suspended over obsidian slate",
      "00:04: Rim light sweep reveals unwarped foil serif label",
      "00:09: Slow-motion serum dispersion in clear glass",
      "00:12: Clean packshot lockup with direct response CTA",
    ],
  },
  {
    id: "artisan-coffee",
    index: "REEL 02",
    title: "Artisan Coffee & Beverage: Macro Motion",
    category: "Product & UGC Ads",
    duration: "0:15",
    aspect: "9:16 Vertical",
    fps: "24fps / 1080x1920",
    videoSrc: "/reels/artisan-coffee.mp4",
    productTag: "ROAST POUCH / TEXTURE LOCK",
    hookNote: "Crema pour macro synced to roast-bag foil reveal",
    lightingMotif: "Directional Key Light + Deep Slate Steam",
    palette: {
      primary: "#FF5C5D",
      secondary: "#151924",
      glow: "rgba(55, 62, 81, 0.42)",
    },
    beats: [
      "00:00: High-speed espresso crema splash in glass tumbler",
      "00:04: Matte craft pouch rotation preserving batch stamp",
      "00:09: Rising steam particles backlit at 85mm f/1.4",
      "00:12: Brand mark & roast profile end card",
    ],
  },
  {
    id: "dtc-lifestyle-ugc",
    index: "REEL 03",
    title: "DTC Lifestyle Hook: UGC Retention Cut",
    category: "Commercial Motion",
    duration: "0:15",
    aspect: "9:16 Vertical",
    fps: "30fps / 1080x1920",
    videoSrc: "/reels/dtc-lifestyle-ugc.mp4",
    productTag: "DIRECT RESPONSE / META & TIKTOK",
    hookNote: "Pattern-interrupt first 2.5s hook + direct hand-to-camera product pass",
    lightingMotif: "Natural Window Key + Cool Slate Fill",
    palette: {
      primary: "#373E51",
      secondary: "#12151E",
      glow: "rgba(55, 62, 81, 0.46)",
    },
    beats: [
      "00:00: Handheld whip-pan unboxing hook with kinetic caption",
      "00:04: 85mm rim-lit beauty pass while voiceover states the primary benefit",
      "00:08: Split-screen texture proof with crisp foley risers",
      "00:12: Clean packshot lockup with offer callout and audio tail",
    ],
  },
  {
    id: "motion-study-fx",
    index: "REEL 04",
    title: "High-Tempo Visual Edit & Motion Study",
    category: "Editing & FX",
    duration: "0:18",
    aspect: "9:16 Vertical",
    fps: "24fps / 1080x1920",
    videoSrc: "/reels/motion-study-fx.mp4",
    productTag: "SPEED RAMP / SHADER FX",
    hookNote: "Beat-locked match cuts with anamorphic flare transitions",
    lightingMotif: "Slate Strobe to Signal Red Studio Grade",
    palette: {
      primary: "#FE1F20",
      secondary: "#11151F",
      glow: "rgba(254, 31, 32, 0.28)",
    },
    beats: [
      "00:00: Sub-bass hit match-cut from wireframe to hero glass",
      "00:05: 180-degree orbital whip transition across 3 finishes",
      "00:11: Kinetic typography callouts locked to percussion",
      "00:15: Clean packshot lockup with offer callout and audio tail",
    ],
  },
];
