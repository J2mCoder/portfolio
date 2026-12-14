import type { Metadata } from "next";
import Link from "next/link";
import { projects, SITE_URL, site } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
const projectsTitle = `Projets — ${site.name}`;
const projectsDescription = `Tous mes projets : ${projects.map((p) => p.name).join(", ")}.`;
export const metadata: Metadata = {
    title: projectsTitle,
    description: projectsDescription,
    alternates: { canonical: "/projets" },
    openGraph: {
        title: projectsTitle,
        description: projectsDescription,
        type: "website",
        locale: "fr_FR",
        url: `${SITE_URL}/projets`,
    },
};
export default function ProjectsPage() {
    return (<div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <div className="flex flex-col gap-2">
        <Link href="/#projets" className="font-mono text-sm text-muted-foreground hover:text-foreground">
          ← Retour à l&apos;accueil
        </Link>
        <h1 className="font-pixel text-3xl font-normal tracking-tight md:text-4xl">
          Projets
        </h1>
        <p className="text-sm text-muted-foreground">
          {projects.length} projets. Tout le reste est sur{" "}
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="font-mono text-primary hover:underline underline-offset-4">
            mon GitHub
          </a>
          .
        </p>
      </div>

      <ul className="grid gap-4">
        {projects.map((project) => (<ProjectCard key={project.slug} project={project}/>))}
      </ul>

      <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center self-start rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
        Voir plus sur GitHub ↗
      </a>
    </div>);
}
