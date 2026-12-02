export interface DemoHookPlan {
  hookIndex: string;
  angle: string;
  openingBeat: string;
  deliverableCount: string;
}

export interface ClientDemo {
  slug: string;
  brandName: string;
  productName: string;
  category: string;
  duration: string;
  aspect: string;
  deliveredDate: string;
  videoSrc: string;
  downloadFileName: string;
  studioNote: string;
  preservationHighlights: string[];
  expansionRoadmap: DemoHookPlan[];
}

export const CLIENT_DEMOS: Record<string, ClientDemo> = {
  "sample-brand": {
    slug: "sample-brand",
    brandName: "Velour Botanics",
    productName: "No. 04 Amber Repair Serum",
    category: "Luxury Skincare / 9:16 Spec Ad",
    duration: "0:15",
    aspect: "9:16 Vertical / 1080x1920",
    deliveredDate: "Prepared in 24h",
    videoSrc: "/demos/sample-brand.mp4",
    downloadFileName: "velour-botanics-spec-demo-1080p.mp4",
    studioNote:
      "Dedicated identity LoRA trained on Velour Botanics' No. 04 bottle geometry, frosted glass refraction, and serif label proportions. Every embossed mark and cap ridge stays locked across lighting changes and camera pans without warped lettering.",
    preservationHighlights: [
      "Exact typography match on the front serif label and volume stamp",
      "True frosted glass refraction and brushed metal collar reflections",
      "Beat-synced 9:16 edit formatted for Meta Reels and TikTok Spark Ads",
      "Produced from product photos alone, with no physical shipping or studio rental",
    ],
    expansionRoadmap: [
      {
        hookIndex: "HOOK 01 / VISUAL DISRUPTION",
        angle: "Macro Droplet & Refraction Opener",
        openingBeat:
          "85mm macro push-in through suspended serum droplets catching red rim light before settling onto the bottle label.",
        deliverableCount: "2 Variations (Voiceover + Music-Only Cut)",
      },
      {
        hookIndex: "HOOK 02 / PROBLEM & PROOF",
        angle: "Morning Sunlit Countertop Reveal",
        openingBeat:
          "Handheld window-light reveal showing morning application and close-up serum finish on skin.",
        deliverableCount: "2 Variations (Founder VO + Kinetic Captions)",
      },
      {
        hookIndex: "HOOK 03 / LUXURY EDITORIAL",
        angle: "360-Degree Rim-Lit Pedestal Sweep",
        openingBeat:
          "Controlled orbital camera pass over wet black basalt with glass foley audio and closing offer lockup.",
        deliverableCount: "2 Variations (15s Hero + 9s Retargeting Cut)",
      },
    ],
  },
};

export function getDemoBySlug(slug: string): ClientDemo | undefined {
  return CLIENT_DEMOS[slug];
}

export function getAllDemoSlugs(): string[] {
  return Object.keys(CLIENT_DEMOS);
}
