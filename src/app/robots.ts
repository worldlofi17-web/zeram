import type { MetadataRoute } from "next";
import { getSiteOrigin, isPreviewDeployment } from "@/lib/config";

// Resolve deployment rules at request time when one build serves different environments.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment()) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  const origin = getSiteOrigin();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
