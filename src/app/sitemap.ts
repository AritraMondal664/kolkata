import type { MetadataRoute } from "next";
import { BEYOND_DESTINATIONS, DISHES, PLACES, STORIES } from "@/data/kolkata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://kolkata-guide.netlify.app";

  const staticRoutes = [
    "",
    "/explore",
    "/eat",
    "/map",
    "/plan",
    "/culture",
    "/experiences",
    "/whats-on",
    "/guide",
    "/about",
    "/beyond",
    "/durga-puja",
    "/search",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const placeRoutes = PLACES.map((p) => ({
    url: `${baseUrl}/places/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const dishRoutes = DISHES.map((d) => ({
    url: `${baseUrl}/eat/${d.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const storyRoutes = STORIES.map((s) => ({
    url: `${baseUrl}/stories/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const beyondRoutes = BEYOND_DESTINATIONS.map((b) => ({
    url: `${baseUrl}/beyond/${b.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...placeRoutes, ...dishRoutes, ...storyRoutes, ...beyondRoutes];
}
