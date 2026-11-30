# Portfolio — Jean de Dieu Mbumba (J2mCoder)

Portfolio personnel. Style épuré inspiré d'une colonne étroite, thème clair/sombre, pixel-grid, grain, CV téléchargeable, pages projets détaillées, menu mobile accessible.

- **Live** : https://j2mcoder-portofolio.vercel.app *(protégé par Vercel Authentication sauf si désactivé)*
- **Dépôt** : https://github.com/J2mCoder/portofolio
- **Profil GitHub** : https://github.com/J2mCoder *(dépôt `J2mCoder/J2mCoder`, inchangé)*
- **Vercel** : projet `j2mcoder`

## Capture d'écran

![Capture d'écran du portfolio J2mCoder](public/screenshot%20fullpage.jpg)

## Stack

- **Next.js 16** (App Router, `cacheComponents`, `partialPrefetching`) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/turbopack`) · `next/font` (Geist, Geist Mono) · `next/image` · `next/link`
- **pdf-lib** pour le CV PDF `/cv.pdf`
- **pnpm** · ESLint

## Fonctionnalités

- `/` accueil : hero (photo cliquable), À propos, stack, **projets** (3 + « Voir plus »), contact
- `/projets` : tous les projets
- `/projets/[slug]` : **page projet détaillée** (faits issus des README, rien d'inventé), `generateStaticParams`, `generateMetadata`, `notFound`
- `/cv` : **CV** (style barre latérale sombre + photo), bouton **Télécharger le CV (PDF)**
- `/cv.pdf` : route serveur `GET` → **PDF A4** (style B, photo embarquée, pagination, `sanitize`, `"use cache"`, `outputFileTracingIncludes`)
- **Thème clair / sombre** (défaut sombre, `localStorage`, appliqué avant hydratation, `aria-pressed`)
- **Menu mobile** hamburger accessible (focus trap, `Échap`, restitution focus, `aria-expanded`)
- **Loader** : splash global CSS + `loading.tsx` (+ grille de pixels, `prefers-reduced-motion`)
- **SEO** : `metadata`, `metadataBase`, `canonical`, `openGraph`, `twitter`, favicon = photo de profil
- **Sécurité** : en-têtes (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), liens externes `rel`, pas de secret, pas de XSS
- **a11y** : `lang`, skip-link + `<main tabindex="-1">`, `role`/`aria-*`, `alt`, focus, `sr-only`, contraste, responsive

## Structure

```
app/
  page.tsx            # accueil
  layout.tsx          # racine, theme, header/footer, GlobalLoader, metadata
  globals.css         # tokens Tailwind v4 + noise + loader
  loading.tsx         # loading (App Router)
  icon.jpg            # favicon (photo de profil)
  cv/page.tsx         # /cv
  cv/loading.tsx
  cv.pdf/route.ts     # /cv.pdf (PDF pdf-lib, use cache)
  projets/page.tsx    # /projets
  projets/[slug]/     # page.tsx + loading.tsx
  projets/loading.tsx
components/           # site-header, site-footer, mobile-nav, theme-toggle,
                      # global-loader, loader, project-card
lib/                  # site.ts, cv.ts
public/avatar.jpg     # photo de profil
next.config.ts        # cacheComponents, partialPrefetching, headers, outputFileTracingIncludes
```

## Démarrage

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # next build
pnpm start
pnpm lint       # eslint
npx tsc --noEmit
```

## Variables d'environnement

| Nom | Rôle | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | base absolue `metadataBase` / `canonical` / `og:url` | publique, pas un secret ; **définir avant build** + redeploy |
| `VERCEL_PROJECT_PRODUCTION_URL` | repli prod | auto Vercel |
| `VERCEL_URL` | repli déploiement | auto Vercel |

Repli final `http://localhost:3000`. Si domaine custom : mettre l'URL finale + redeploy.

## Déploiement (Vercel)

```bash
vercel link
vercel env add NEXT_PUBLIC_SITE_URL --environment production --value "https://ton-url.vercel.app" --yes
vercel --prod --yes
```

ou pousser sur `main` (intégration Git). `outputFileTracingIncludes` embarque `public/avatar.jpg` pour `/cv.pdf`. CLI/minuscule : projet Vercel `j2mcoder`. 

**Accès public** : désactiver *Deployment Protection → Vercel Authentication* dans le dashboard projet (non désactivé ici).

## Vérification

`pnpm lint` + `npx tsc --noEmit` + `pnpm build` : OK. Lighthouse accueil `/cv` : **1 / 1 / 1**. `pnpm audit` : 0 vulnérabilité. `/cv.pdf` : `application/pdf`, valide.

## Crédits

Contenu issu de ton profil GitHub. Projets listés réels (dépôt privé TKS noté, projets archivés marqués). Pas de CMS ni base de données.

## Licence

Aucune licence explicite. Tous droits réservés (© Jean de Dieu Mbumba).
