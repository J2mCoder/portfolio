import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { pageMetadata, siteDescription, siteTitle } from "@/lib/metadata";
import { featuredProjects, focusAreas, site, stack } from "@/lib/site";
export const metadata: Metadata = pageMetadata({
    title: siteTitle,
    description: siteDescription,
    path: "/",
});
const sectionClass = "flex flex-col gap-4";
const headingClass = "font-pixel text-2xl font-normal tracking-tight md:text-3xl";
const cardClass = "rounded-md border border-border bg-card p-4 transition-colors";
const tagClass = "rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground";
const externalLinkClass = "font-mono text-sm text-primary hover:underline underline-offset-4";
const ctaClass = "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";
function ArrowIcon() {
    return (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="size-4">
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/>
    </svg>);
}
function GitHubIcon() {
    return (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="size-4">
      <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h16.36a8,8,0,0,0,6.71-3.69,43.88,43.88,0,0,1,32.32-20.06A43.81,43.81,0,0,1,176,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"/>
    </svg>);
}
function MailIcon() {
    return (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="size-4">
      <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.35l82.35,82.36a8,8,0,0,0,11.3,0L216,74.35V192ZM104.16,128,40,65.66V192H40ZM216,65.66,151.84,128,216,190.34V65.66ZM151.84,128,128,151.84,104.16,128,128,104.16Z"/>
    </svg>);
}
export default function Home() {
    return (<div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-4 py-8 lg:gap-16">
      
      <section id="accueil" className={sectionClass} aria-labelledby="hero-title">
        <div className="@container flex flex-col gap-6">
          <div className="flex items-center gap-[clamp(0.625rem,4cqw,1.5rem)]">
            <a href="/avatar.jpg" target="_blank" rel="noopener noreferrer" aria-label={`Voir la photo de profil de ${site.name}`} className="group shrink-0 rounded-full outline-offset-4">
              <Image src="/avatar.jpg" alt={`Photo de profil de ${site.name}`} width={112} height={112} priority className="aspect-square h-auto w-[clamp(3.5rem,27cqw,7rem)] rounded-full border border-border object-cover transition-transform group-hover:scale-105"/>
            </a>
            <div className="flex min-w-0 flex-col gap-1.5">
              <h1 id="hero-title" className="font-name text-[clamp(1.1rem,8.2cqw,3rem)] leading-[1.1] tracking-tight text-balance">
                {site.name}
              </h1>
              <p className="font-mono text-[clamp(0.6rem,3cqw,0.875rem)] leading-[1.4] text-muted-foreground">
                {site.role} · {site.focus}
              </p>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {site.bio}
          </p>
          <p className="font-mono text-sm text-muted-foreground">
            <span aria-hidden="true">📍</span> {site.location}
            <span className="px-2 text-border">•</span>
            Chez {site.company}
            <span className="px-2 text-border">•</span>
            @{site.handle}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#projets" className={`${ctaClass} bg-primary text-primary-foreground hover:bg-primary/90`}>
              Voir mes projets
              <ArrowIcon />
            </a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={`${ctaClass} border border-border hover:bg-accent hover:text-accent-foreground`}>
              <GitHubIcon />
              GitHub
            </a>
            <a href={`mailto:${site.email}`} className={`${ctaClass} border border-border hover:bg-accent hover:text-accent-foreground`}>
              <MailIcon />
              Contact
            </a>
          </div>
        </div>
      </section>

      
      <section id="a-propos" className={sectionClass} aria-labelledby="a-propos-title">
        <h2 id="a-propos-title" className={headingClass}>
          À propos
        </h2>
        <p className="text-muted-foreground">
          Développeur web fullstack et IA, je travaille chez{" "}
          <strong className="font-medium text-foreground">{site.company}</strong>,
          principalement sur des systèmes backend : APIs, authentification,
          modèles de données, et les interfaces construites par-dessus. Je
          conçois des applications robustes de bout en bout, et j&apos;intègre
          l&apos;IA quand elle apporte une vraie valeur.
        </p>

        <h3 className="font-pixel text-lg font-normal tracking-tight md:text-xl pt-2">
          Ce que je fais
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => (<li key={area.title} className={cardClass}>
              <h4 className="text-sm font-semibold">{area.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                {area.description}
              </p>
            </li>))}
        </ul>

        <h3 className="font-pixel text-lg font-normal tracking-tight md:text-xl pt-2">
          Stack technique
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {stack.map((group) => (<li key={group.title} className={cardClass}>
              <h4 className="text-sm font-semibold">{group.title}</h4>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (<li key={item} className={tagClass}>
                    {item}
                  </li>))}
              </ul>
            </li>))}
        </ul>
      </section>

      
      <section id="projets" className={sectionClass} aria-labelledby="projets-title">
        <h2 id="projets-title" className={headingClass}>
          Projets
        </h2>
        <p className="text-sm text-muted-foreground">
          Une sélection de projets publics et privés. Tout le reste est sur{" "}
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
            mon GitHub
          </a>
          .
        </p>
        <ul className="grid gap-4">
          {featuredProjects.map((project) => (<ProjectCard key={project.slug} project={project}/>))}
        </ul>
        <div className="pt-1">
          <Link href="/projets" className="inline-flex h-10 items-center justify-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
            Voir plus — tous mes projets →
          </Link>
        </div>
      </section>

      
      <section id="contact" className={sectionClass} aria-labelledby="contact-title">
        <h2 id="contact-title" className={headingClass}>
          Contact
        </h2>
        <p className="text-muted-foreground">
          Le plus simple pour me joindre : l&apos;email. Je réponds aussi sur
          LinkedIn et GitHub.
        </p>
        <ul className="grid gap-4 sm:grid-cols-3">
          <li>
            <a href={`mailto:${site.email}`} className={`${cardClass} flex h-full flex-col gap-1 hover:bg-accent/30`}>
              <span className="flex items-center gap-2 text-sm font-semibold">
                <MailIcon />
                Email
              </span>
              <span className="break-all font-mono text-xs text-muted-foreground">
                {site.email}
              </span>
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={`${cardClass} flex h-full flex-col gap-1 hover:bg-accent/30`}>
              <span className="text-sm font-semibold">LinkedIn</span>
              <span className="font-mono text-xs text-muted-foreground">
                Jean de Dieu Mbumba ↗
              </span>
            </a>
          </li>
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={`${cardClass} flex h-full flex-col gap-1 hover:bg-accent/30`}>
              <span className="flex items-center gap-2 text-sm font-semibold">
                <GitHubIcon />
                GitHub
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                @{site.handle} ↗
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>);
}
