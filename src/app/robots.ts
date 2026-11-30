import type { MetadataRoute } from "next";
import {site,published} from "@/content/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {rules:{userAgent:"*",allow:"/"},...(published?{sitemap:site.domain.replace(/\/$/,"")+"/sitemap.xml"}:{})};
}
