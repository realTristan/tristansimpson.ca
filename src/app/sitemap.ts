import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PATHS = [
  "",
  "/experience",
  "/experience/textnow",
  "/experience/yncu",
  "/experience/engineering-ambition",
  "/experience/university-of-guelph",
  "/projects/hermes",
  "/projects/versa",
  "/projects/graphics",
  "/journey",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
