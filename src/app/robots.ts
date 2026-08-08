import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://logannester.dev/sitemap.xml",
    host: "https://logannester.dev",
  };
}
