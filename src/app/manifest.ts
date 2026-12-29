import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "kolkata. — City of Joy Guide",
    short_name: "kolkata.",
    description:
      "Experience Kolkata like a local — dish-first food guide, heritage trails, and practical itineraries.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f4ec",
    theme_color: "#181614",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
