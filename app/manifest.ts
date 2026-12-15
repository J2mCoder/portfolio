import type { MetadataRoute } from "next";
import { siteDescription } from "@/lib/metadata";
import { site } from "@/lib/site";

/**
 * Installability metadata. `src/lib/apple-splash.ts` holds the iOS launch
 * images, which the layout consumes through `metadata.appleWebApp`.
 */
export default function manifest(): MetadataRoute.Manifest {
    return {
        id: "/",
        name: site.name,
        short_name: site.handle,
        description: siteDescription,
        lang: "fr",
        dir: "ltr",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "any",
        background_color: "#1c1c1c",
        theme_color: "#1c1c1c",
        icons: [
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            {
                src: "/icons/icon-maskable-192.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "maskable",
            },
            {
                src: "/icons/icon-maskable-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
        shortcuts: [
            {
                name: "CV",
                short_name: "CV",
                description: "Parcourir le CV",
                url: "/cv",
                icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
            },
            {
                name: "Projets",
                short_name: "Projets",
                description: "Voir tous les projets",
                url: "/projets",
                icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
            },
        ],
    };
}
