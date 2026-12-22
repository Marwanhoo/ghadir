import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lex Resolvo Consultancy",
    short_name: "Lex Resolvo",
    description: "Legal consultancy in Dubai and the United Arab Emirates.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c1b23",
    theme_color: "#0c1b23",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
