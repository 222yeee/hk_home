import type { MetadataRoute } from "next";
import { customerSlugs } from "@/data/customers";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", ...customerSlugs.map((s) => `/services/${s}`), "/projects", "/equipment", "/contact"];
  return paths.map((p) => ({
    url: `${siteUrl}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/contact" ? 0.9 : 0.7,
  }));
}
