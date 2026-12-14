import type { Metadata } from "next";
import { SITE_URL, site } from "@/lib/site";

export const siteTitle = `${site.name} — ${site.role}`;
export const siteDescription = `${site.role} (focus ${site.focus}). ${site.bio} Basé à Kinshasa, RDC.`;
export const ogImageUrl = `${SITE_URL}/og.png`;
export const ogImage = {
    url: ogImageUrl,
    width: 1200,
    height: 630,
    alt: siteTitle,
};

type PageMetadataInput = {
    title: string;
    description: string;
    path: `/${string}`;
};

/**
 * Construit les métadonnées d'une page avec un openGraph complet.
 *
 * Next.js remplace l'objet `openGraph` du parent au lieu de le fusionner :
 * chaque page doit donc fournir title, description, url, siteName, locale et
 * image, sinon l'aperçu de partage perd des champs.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
    const url = new URL(path, SITE_URL).toString();
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url,
            siteName: site.name,
            locale: "fr_FR",
            type: "website",
            images: [ogImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [{ url: ogImageUrl, alt: ogImage.alt }],
        },
    };
}
