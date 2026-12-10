import type { NextConfig } from "next";

const baselineHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [{
      source: "/resources",
      destination: "/resources/call-center-qa-scorecard",
      permanent: true,
    }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: baselineHeaders,
      },
    ];
  },
};

export default nextConfig;
