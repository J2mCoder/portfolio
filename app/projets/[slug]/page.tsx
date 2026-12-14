import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, SITE_URL, site } from "@/lib/site";
const tagClass = "rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground";
const externalLinkClass = "font-mono text-sm text-primary hover:underline underline-offset-4";
export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({ params, }: {
    params: Promise<{
        slug: string;
    }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project)
        return {};
    const title = `${project.name} — Projet | ${site.name}`;
    return {
        title,
        description: project.description,
        alternates: { canonical: `/projets/${project.slug}` },
        openGraph: {
            title,
            description: project.description,
            type: "website",
            locale: "fr_FR",
            url: `${SITE_URL}/projets/${project.slug}`,
        },
    };
}
export default async function ProjectPage({ params, }: {
    params: Promise<{
        slug: string;
    }>;
}) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project)
        notFound();
    return (<div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <div>
        <Link href="/#projets" className="font-mono text-sm text-muted-foreground hover:text-foreground">
          ← Retour aux projets
        </Link>
      </div>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-pixel text-3xl font-normal tracking-tight md:text-4xl">
            {project.name}
          </h1>
          {project.note ? (<span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {project.note}
            </span>) : null}
        </div>
        {project.context ? (<p className="text-muted-foreground">{project.context}</p>) : null}
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (<li key={tag} className={tagClass}>
              {tag}
            </li>))}
        </ul>
      </header>

      <section className="flex flex-col gap-3" aria-labelledby="description">
        <h2 id="description" className="font-pixel text-xl tracking-tight">
          Description
        </h2>
        <p className="text-muted-foreground">{project.description}</p>
      </section>

      {project.features && project.features.length > 0 ? (<section className="flex flex-col gap-3" aria-labelledby="fonctionnalites">
          <h2 id="fonctionnalites" className="font-pixel text-xl tracking-tight">
            Fonctionnalités &amp; faits
          </h2>
          <ul className="flex flex-col gap-2">
            {project.features.map((feature) => (<li key={feature} className="rounded-md border border-border bg-card p-3 text-sm text-muted-foreground">
                {feature}
              </li>))}
          </ul>
        </section>) : null}

      {project.links.length > 0 || project.docsHref ? (<section className="flex flex-col gap-3" aria-labelledby="liens">
          <h2 id="liens" className="font-pixel text-xl tracking-tight">
            Liens
          </h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {project.links.map((link) => (<li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                  {link.label} ↗
                </a>
              </li>))}
            {project.docsHref ? (<li>
                <a href={project.docsHref} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                  Documentation (README) ↗
                </a>
              </li>) : null}
          </ul>
        </section>) : null}

      <p className="text-sm text-muted-foreground">
        Une question sur ce projet ?{" "}
        <Link href="/#contact" className={externalLinkClass}>
          Contacte-moi
        </Link>
        .
      </p>
    </div>);
}
