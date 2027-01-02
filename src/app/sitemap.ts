import type { MetadataRoute } from "next";
import { paths, origin } from "@/directory";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths.map(path => ({url: origin + path})), {url: origin + "/privacy"}, {url: origin + "/ar/privacy"}];
}
