import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/mt5", destination: "/charts#download", permanent: false },
      { source: "/menocharts", destination: "/charts", permanent: false },
      { source: "/video", destination: "/voiceframe", permanent: false },
      { source: "/ai-video", destination: "/voiceframe", permanent: false },
      { source: "/menocuts", destination: "/cuts", permanent: false },
      { source: "/security", destination: "/vibefortify", permanent: false },
    ];
  },
};

export default nextConfig;
