import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { isPreviewMode } from "@/lib/site-mode";

/** 미리보기 빌드는 전체 차단, 공개 빌드만 색인 허용 */
export default function robots(): MetadataRoute.Robots {
  if (isPreviewMode) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
