import { featuredProjects, site, stack } from "@/lib/site";
export const cv = {
    name: site.name,
    title: `${site.role} · ${site.focus}`,
    location: site.location,
    email: site.email,
    github: site.links.github,
    linkedin: site.links.linkedin,
    profile: site.bio,
    experience: [
        {
            org: site.company,
            role: site.role,
            description: "Systèmes backend : APIs, authentification, modèles de données et interfaces construites par-dessus. Applications propulsées par l'IA.",
        },
    ],
    projects: featuredProjects.map((p) => ({
        name: p.name,
        description: p.description,
        tags: p.tags,
        href: p.links[0]?.href,
        note: p.note,
    })),
    skills: stack,
} as const;
