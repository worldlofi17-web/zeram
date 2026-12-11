import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/config";

const publicPaths = [
  "/",
  "/products/auditpulse",
  "/products/invoicepulse",
  "/products/returnpilot",
  "/about",
  "/contact",
  "/privacy",
  "/resources/call-center-qa-scorecard",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();

  return publicPaths.map((path) => ({ url: new URL(path, origin).href }));
}
