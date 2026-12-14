import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cv } from "@/lib/cv";
import { SITE_URL } from "@/lib/site";
const cvTitle = `CV — ${cv.name}`;
const cvDescription = `Curriculum vitae de ${cv.name}, ${cv.title}.`;
export const metadata: Metadata = {
    title: cvTitle,
    description: cvDescription,
    alternates: { canonical: "/cv" },
    openGraph: {
        title: cvTitle,
        description: cvDescription,
        type: "website",
        locale: "fr_FR",
        url: `${SITE_URL}/cv`,
    },
};
const sectionHeading = "font-pixel text-sm font-normal tracking-tight text-foreground md:text-base";
const tagClass = "rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground";
export default function CvPage() {
    return (<div className="mx-auto w-full max-w-2xl px-4 py-8 print:max-w-none print:px-0 print:py-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="font-mono text-sm text-muted-foreground hover:text-foreground">
          ← Retour à l&apos;accueil
        </Link>
        <a href="/cv.pdf" download className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          Télécharger le CV (PDF)
        </a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
          
          <aside className="flex flex-col gap-6 bg-neutral-900 p-6 text-neutral-100 print:bg-neutral-900">
            <div className="flex flex-col items-start gap-3">
              <Image src="/avatar.jpg" alt={`Photo de profil de ${cv.name}`} width={88} height={88} priority className="size-20 rounded-full border border-neutral-600 object-cover"/>
              <div>
                <h1 className="font-pixel text-lg font-normal tracking-tight text-neutral-50">
                  {cv.name}
                </h1>
                <p className="mt-1 text-sm text-neutral-400">
                  {cv.title}
                </p>
              </div>
            </div>

            <section>
              <h2 className="mb-2 text-[0.7rem] font-semibold uppercase tracking-wider text-neutral-400">
                Contact
              </h2>
              <ul className="flex flex-col gap-1 text-sm text-neutral-300">
                <li>{cv.location}</li>
                <li>
                  <a href={`mailto:${cv.email}`} className="break-all hover:text-neutral-50">
                    {cv.email}
                  </a>
                </li>
                <li>
                  <a href={cv.github} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-50">
                    {cv.github.replace("https://", "")}
                  </a>
                </li>
                <li>
                  <a href={cv.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-50">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </section>

            {cv.skills.map((group) => (<section key={group.title}>
                <h2 className="mb-2 text-[0.7rem] font-semibold uppercase tracking-wider text-neutral-400">
                  {group.title}
                </h2>
                <ul className="flex flex-col gap-1 text-sm text-neutral-300">
                  {group.items.map((item) => (<li key={item}>{item}</li>))}
                </ul>
              </section>))}
          </aside>

          
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <section className="flex flex-col gap-2" aria-labelledby="profil">
              <h2 id="profil" className={sectionHeading}>
                Profil
              </h2>
              <p className="text-sm text-muted-foreground md:text-base">
                {cv.profile}
              </p>
            </section>

            <section className="flex flex-col gap-3" aria-labelledby="experience">
              <h2 id="experience" className={sectionHeading}>
                Expérience
              </h2>
              {cv.experience.map((exp) => (<div key={exp.org} className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold">{exp.role}</h3>
                  <p className="text-sm font-medium text-muted-foreground">
                    {exp.org}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {exp.description}
                  </p>
                </div>))}
            </section>

            <section className="flex flex-col gap-3" aria-labelledby="projets">
              <h2 id="projets" className={sectionHeading}>
                Projets
              </h2>
              <ul className="flex flex-col gap-4">
                {cv.projects.map((project) => (<li key={project.name} className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold">{project.name}</h3>
                      {project.note ? (<span className="font-mono text-xs text-muted-foreground">
                          {project.note}
                        </span>) : null}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (<li key={tag} className={tagClass}>
                          {tag}
                        </li>))}
                    </ul>
                    {project.href ? (<a href={project.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-primary hover:underline underline-offset-4">
                        {project.href.replace("https://", "")} ↗
                      </a>) : null}
                  </li>))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>);
}
