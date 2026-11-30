import Link from "next/link";
import type { Project } from "@/lib/site";
const cardClass = "rounded-md border border-border bg-card p-4 transition-colors hover:bg-accent/30";
const tagClass = "rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground";
const externalLinkClass = "font-mono text-sm text-primary hover:underline underline-offset-4";
export function ProjectCard({ project }: {
    project: Project;
}) {
    return (<li className={cardClass}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-pixel text-lg font-normal tracking-tight">
          <Link href={`/projets/${project.slug}`} className="hover:text-primary hover:underline underline-offset-4">
            {project.name}
          </Link>
        </h3>
        {project.note ? (<span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
            {project.note}
          </span>) : null}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (<li key={tag} className={tagClass}>
            {tag}
          </li>))}
      </ul>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        <li>
          <Link href={`/projets/${project.slug}`} className={externalLinkClass}>
            Voir le projet →
          </Link>
        </li>
        {project.links.map((link) => (<li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
              {link.label} ↗
            </a>
          </li>))}
      </ul>
    </li>);
}
