import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { asset } from "@/config/paths";

// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#14283D",
    theme_color: "#14283D",
    icons: [
      { src: asset("/brand/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/brand/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: asset("/brand/icon-maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
