import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import type { Viewport } from "next";
import { PwaLifecycle } from "@/components/pwa-lifecycle";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ogImage, siteDescription, siteTitle } from "@/lib/metadata";
import { SITE_URL, site } from "@/lib/site";
import { appleSplashScreens } from "@/lib/apple-splash";
import "./globals.css";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
// Dancing Script 700 auto-hébergée (app/fonts/, licence OFL dans app/fonts/OFL.txt) :
// aucun téléchargement depuis Google Fonts au démarrage ni côté client.
const nameFont = localFont({
    variable: "--font-name-src",
    src: "./fonts/dancing-script-700-latin.woff2",
    weight: "700",
    style: "normal",
    display: "swap",
});
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: siteTitle,
    description: siteDescription,
    authors: [{ name: site.name }],
    appleWebApp: {
        capable: true,
        title: site.handle,
        // `default` would draw a white status bar above a #1c1c1c page; `black`
        // keeps white glyphs on a bar that blends into the header.
        statusBarStyle: "black",
        startupImage: appleSplashScreens,
    },
    // Next 16 only emits the standard `mobile-web-app-capable`; older iOS
    // versions still look for the Apple-prefixed tag to drop the browser chrome.
    other: { "apple-mobile-web-app-capable": "yes" },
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
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#1c1c1c",
};
const themeScript = `(function(){try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.classList.add("dark");}})();`;
export default function RootLayout({ children, }: Readonly<{
    children: React.ReactNode;
}>) {
    return (<html lang="fr" className={`${geistSans.variable} ${geistMono.variable} ${nameFont.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }}/>
      </head>
      <body className="min-h-full">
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
        <PwaLifecycle />
      </body>
    </html>);
}
