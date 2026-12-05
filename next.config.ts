import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.pixabay.com" },
    ],
  },
  allowedDevOrigins: [
    "*.space-z.ai",
    "space-z.ai",
    "preview-chat-91cc7ded-f370-4e9f-a75e-280a6a857c5e.space-z.ai",
    "https://preview-chat-91cc7ded-f370-4e9f-a75e-280a6a857c5e.space-z.ai",
    "localhost",
    "127.0.0.1",
  ],
};

export default nextConfig;
