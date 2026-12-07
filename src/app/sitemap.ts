import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/config";
export const dynamic = "force-dynamic";

const publicPaths = ["/", "/products/auditpulse", "/about", "/contact", "/privacy", "/resources/call-center-qa-scorecard"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();

  return publicPaths.map((path) => ({ url: new URL(path, origin).href }));
}
