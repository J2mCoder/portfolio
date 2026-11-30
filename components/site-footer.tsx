import Link from "next/link";
import { site } from "@/lib/site";
const externalLink = "font-mono text-sm text-primary hover:underline underline-offset-4";
export function SiteFooter() {
    const year = 2026;
    return (<div className="mt-8 border-t border-border bg-card py-8 lg:mt-16 lg:py-16">
      <div className="mx-auto w-full max-w-2xl px-4">
        <footer className="flex flex-col gap-8 lg:gap-12">
          <div className="grid grid-cols-1 gap-8 text-sm md:grid-cols-2">
            <div className="flex flex-col items-start gap-4">
              <h2 className="text-sm font-semibold">Navigation</h2>
                            <ul className="flex flex-col gap-2">
                <li>
                  <Link href="/#accueil" className={externalLink}>
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link href="/#a-propos" className={externalLink}>
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="/#projets" className={externalLink}>
                    Projets
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className={externalLink}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-start gap-4">
              <h2 className="text-sm font-semibold">Liens</h2>
              <ul className="flex flex-col gap-2">
                <li>
                  <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={externalLink}>
                    GitHub @{site.handle}
                  </a>
                </li>
                <li>
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={externalLink}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className={externalLink}>
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 pt-8">
            <div className="flex w-full flex-col items-center gap-4 lg:flex-row lg:justify-between">
              <span className="font-mono text-lg">
                {site.handle.toLowerCase()}
                <span className="text-muted-foreground">.dev</span>
              </span>
              <p className="text-muted-foreground text-xs">
                Copyright © {year} {site.name}. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>);
}
