import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Hors ligne — Jean de Dieu Mbumba",
    description: "Cette page n'est pas disponible hors connexion.",
    robots: { index: false, follow: false },
};

const links = [
    { href: "/", label: "Accueil" },
    { href: "/projets", label: "Projets" },
    { href: "/cv", label: "CV" },
] as const;

export default function Offline() {
    return (<div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-16">
      <p className="font-mono text-sm text-muted-foreground">Erreur 503 · hors connexion</p>
      <h1 className="font-pixel text-3xl font-normal tracking-tight md:text-4xl">
        Pas de connexion
      </h1>
      <p className="text-muted-foreground">
        Cette page n&apos;a pas été mise en cache et le réseau est indisponible.
        Les pages suivantes restent accessibles :
      </p>
      <ul className="grid gap-3 sm:grid-cols-3">
        {links.map((link) => (<li key={link.href}>
            <Link href={link.href} className="flex h-full items-center justify-center rounded-md border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
              {link.label}
            </Link>
          </li>))}
      </ul>
      <p className="font-mono text-xs text-muted-foreground">
        Reconnectez-vous pour retrouver l&apos;intégralité du site.
      </p>
    </div>);
}
