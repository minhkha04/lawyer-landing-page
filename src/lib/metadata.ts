import type { Metadata } from "next";
import { published, site } from "@/content/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(published ? {
      alternates: { canonical: path },
      openGraph: {
        title: `${title} | ${site.name}`,
        description,
        type: "website" as const,
        locale: "vi_VN",
        url: new URL(path, site.domain).toString(),
        images: [{ url: "/images/courthouse.webp", width: 1600, height: 2133, alt: "Cột đá kiến trúc minh họa cho trang giới thiệu" }],
      },
    } : {}),
  };
}
