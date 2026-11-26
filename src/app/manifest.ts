import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LVL 0 — academie de esports, Iași",
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    lang: "ro",
    start_url: "/",
    display: "browser",
    background_color: "#0f1012",
    theme_color: "#0f1012",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
