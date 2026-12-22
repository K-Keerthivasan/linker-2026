import type { MetadataRoute } from "next";

// One page: the hub. /k2 is a redirect to K2's own site, so it is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.kkvasan.ca/", changeFrequency: "monthly", priority: 1 }];
}
