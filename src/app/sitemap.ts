import type { MetadataRoute } from "next";
import {site,published} from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!published) return [];
  const root = site.domain.replace(/\/$/, "");
  return ["/", "/gioi-thieu/", "/linh-vuc/", "/quy-trinh/", "/lien-he/"].map((path, index) => ({ url: root + path, changeFrequency: "monthly" as const, priority: index === 0 ? 1 : 0.7 }));
}
