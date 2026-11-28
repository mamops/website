import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { SITE_URL } from "@/lib/seo";

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about/", priority: 0.85 },
  { path: "/work/", priority: 0.85 },
  { path: "/contact/", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}