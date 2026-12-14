import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GlobalLoader } from "@/components/global-loader";
import { ogImage, siteDescription, siteTitle } from "@/lib/metadata";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: siteTitle,
    description: siteDescription,
    authors: [{ name: site.name }],
    openGraph: {
        title: siteTitle,
        description: siteDescription,
        type: "website",
        locale: "fr_FR",
        url: SITE_URL,
        siteName: site.name,
        images: [ogImage],
    },
    twitter: {
        card: "summary_large_image",
        title: siteTitle,
        description: siteDescription,
        images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
};
const themeScript = `(function(){try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.classList.add("dark");}})();`;
export default function RootLayout({ children, }: Readonly<{
    children: React.ReactNode;
}>) {
    return (<html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }}/>
      </head>
      <body className="min-h-full">
        <GlobalLoader />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-card-foreground">
          Aller au contenu
        </a>
        <div className="noise3 flex min-h-full flex-col gap-4 overflow-x-clip">
          <SiteHeader />
          <main id="contenu" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>);
}
