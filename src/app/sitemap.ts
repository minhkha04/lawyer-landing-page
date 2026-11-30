import type { MetadataRoute } from "next";
import {site,published} from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return published ? [{url:site.domain,changeFrequency:"monthly",priority:1}] : [];
}
