import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/lib/site";

const staticRoutes = ["", "/cv", "/projets"];

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}` })),
        ...projects.map((project) => ({ url: `${SITE_URL}/projets/${project.slug}` })),
    ];
}
