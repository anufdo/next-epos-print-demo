import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable serving static assets from public directory
  // The Epson ePOS SDK will be served from /epson/epos.js
  reactStrictMode: true,

  // Ensure static files are properly served
  async headers() {
    return [
      {
        source: "/epson/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
