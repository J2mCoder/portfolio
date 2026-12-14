export const SITE_URL = "https://j2mcoder.vercel.app";
export const site = {
    name: "Jean de Dieu Mbumba",
    handle: "J2mCoder",
    role: "Développeur Full-Stack Web & Mobile",
    focus: "Backend & IA",
    location: "Kinshasa, République Démocratique du Congo",
    company: "Horizon High-Tech",
    email: "jeandedieumbumba2802@gmail.com",
    links: {
        github: "https://github.com/J2mCoder",
        linkedin: "https://www.linkedin.com/in/jean-de-dieu-mbumba-7415ba291/",
    },
    bio: "Je construis des systèmes backend solides — APIs, authentification, modélisation de données — et les interfaces qui les exposent, du web au mobile. Je travaille aussi sur des applications propulsées par l'IA.",
} as const;
export const nav = [
    { href: "/#accueil", label: "Accueil" },
    { href: "/#a-propos", label: "À propos" },
    { href: "/#projets", label: "Projets" },
    { href: "/#contact", label: "Contact" },
    { href: "/cv", label: "CV" },
] as const;
export type FocusArea = {
    title: string;
    description: string;
};
export const focusAreas: FocusArea[] = [
    {
        title: "Backend & APIs",
        description: "Conception d'APIs, authentification et autorisation, gestion d'erreurs, tests et CI.",
    },
    {
        title: "Données & Architecture",
        description: "Modélisation relationnelle, schémas, migrations, couches d'accès aux données.",
    },
    {
        title: "IA & LLM",
        description: "Intégration de LLM, retrieval, agents et workflows avec appels d'outils.",
    },
    {
        title: "Web & Mobile",
        description: "Interfaces responsives pour applications web et mobiles.",
    },
];
export type StackGroup = {
    title: string;
    items: string[];
};
export const stack: StackGroup[] = [
    {
        title: "Langages",
        items: ["JavaScript", "TypeScript", "PHP", "Python", "SQL"],
    },
    {
        title: "Frontend & Mobile",
        items: ["React", "Next.js", "React Native", "Tailwind CSS"],
    },
    {
        title: "Backend & APIs",
        items: ["Node.js", "Express.js", "PHP", "FastAPI", "REST APIs"],
    },
    {
        title: "Bases de données & ORM",
        items: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Prisma",
            "Drizzle ORM",
            "Mongoose",
        ],
    },
    {
        title: "IA & LLM",
        items: ["LLM APIs", "RAG", "AI Agents", "Tool Calling"],
    },
    {
        title: "DevOps & Outils",
        items: ["Docker", "Git", "GitHub", "Linux", "Postman", "OpenCode"],
    },
];
export type ProjectLink = {
    label: string;
    href: string;
};
export type Project = {
    slug: string;
    name: string;
    description: string;
    tags: string[];
    links: ProjectLink[];
    note?: string;
    features?: string[];
    context?: string;
    docsHref?: string;
};
export const projects: Project[] = [
    {
        slug: "async-express-error",
        name: "async-express-error",
        description: "Petit package TypeScript pour Express qui transmet les promesses rejetées au middleware d'erreur. Typage générique des requêtes et réponses, aucune dépendance runtime, support Express 4 et 5, couvert par des tests Jest et un workflow CI GitHub Actions. Publié sur npm.",
        tags: ["TypeScript", "Express.js", "Jest", "GitHub Actions", "npm", "MIT"],
        links: [
            { label: "Dépôt GitHub", href: "https://github.com/J2mCoder/async-express-error" },
            { label: "Package npm", href: "https://www.npmjs.com/package/async-express-error" },
        ],
        docsHref: "https://github.com/J2mCoder/async-express-error#readme",
        context: "Bibliothèque utilitaire pour Express.js : gestion centralisée des erreurs dans les fonctions asynchrones.",
        features: [
            "Gestion automatique des erreurs : plus besoin de try/catch dans chaque route ; les promesses rejetées sont transmises à next() d'Express",
            "TypeScript complet (v2.0.0) : types génériques pour une inférence optimale",
            "Quatre paramètres de type : P (req.params), ResBody (res.json), ReqBody (req.body), ReqQuery (req.query)",
            "Zéro dépendance runtime",
            "Compatible Express 4 et 5",
            "Exports CommonJS et ESM",
            "100 % testé : suite de tests complète avec Jest",
            "CI/CD GitHub Actions : tests, lint, build sur chaque PR/push ; publication automatique sur npm et release GitHub via tag",
            "Licence MIT",
        ],
    },
    {
        slug: "tks-solution",
        name: "TKS Solution",
        description: "Plateforme multi-rôles pour la gestion de comptes clients et la tarification opérateurs mobiles en RDC. Onboarding et vérification d'identité, accès par rôles (administrateurs, agents, clients), authentification à deux facteurs, taux de change USD/CDF, tarification airtime et catalogue de forfaits Internet. Construite avec Next.js, PostgreSQL, Drizzle ORM et Better Auth.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Better Auth", "Tailwind CSS"],
        links: [],
        note: "Dépôt privé · développement actif",
        context: "Plateforme multi-rôles de gestion de comptes clients et de tarification opérateurs mobiles en République Démocratique du Congo.",
        features: [
            "Onboarding client et vérification d'identité",
            "Accès par rôles : administrateurs, agents, clients",
            "Authentification à deux facteurs",
            "Taux de change USD/CDF",
            "Tarification airtime",
            "Catalogue de forfaits Internet",
            "Gestion de comptes clients multi-rôles",
        ],
    },
    {
        slug: "horizonwork",
        name: "HorizonWork",
        description: "Application de gestion de projets destinée aux équipes et aux professionnels : plateforme collaborative pour planifier, suivre et organiser les tâches simplement.",
        tags: ["JavaScript", "MIT"],
        links: [
            { label: "Dépôt GitHub", href: "https://github.com/J2mCoder/horizonwork" },
            { label: "Voir l'application", href: "https://horizonworks.vercel.app" },
        ],
        context: "Application de gestion de projets pour équipes et professionnels.",
        features: [
            "Plateforme collaborative",
            "Planifier, suivre et organiser les tâches",
            "Application déployée (horizonworks.vercel.app)",
            "Dépôt public sous licence MIT",
        ],
    },
    {
        slug: "etranscript",
        name: "etranscript",
        description: "Projet personnel archivé. Consulte le dépôt pour plus de détails.",
        tags: ["SCSS"],
        links: [{ label: "Dépôt GitHub", href: "https://github.com/J2mCoder/etranscript" }],
        note: "Archivé",
        features: ["Projet personnel archivé — voir le dépôt GitHub pour le détail."],
    },
];
