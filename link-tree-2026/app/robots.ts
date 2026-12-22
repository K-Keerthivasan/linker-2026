import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.kkvasan.ca/sitemap.xml",
    host: "https://www.kkvasan.ca",
  };
}
