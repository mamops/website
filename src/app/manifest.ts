import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { SITE_NAME, defaultDescription } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FFF1E1",
    theme_color: "#FFF1E1",
    lang: "en",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.svg",
        sizes: "180x180",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}