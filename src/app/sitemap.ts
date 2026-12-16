import type { MetadataRoute } from "next";
import { guidePaths } from "@/lib/guides";
import { getSiteOrigin } from "@/lib/config";

const publicPaths = [
  "/",
  "/products/auditpulse",
  "/products/invoicepulse",
  "/products/returnpilot",
  "/products/saytrio",
  "/about",
  "/contact",
  "/privacy",
  "/blog",
  ...guidePaths,
  "/resources/call-center-qa-scorecard",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();

  return publicPaths.map((path) => ({ url: new URL(path, origin).href }));
}
