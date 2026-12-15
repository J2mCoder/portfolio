# Installer le portfolio et le rendre lisible hors connexion

Le visiteur doit pouvoir ajouter le portfolio à son écran d'accueil et rouvrir ses pages sans réseau. On le sert avec un service worker qui précache les sept pages prérendues et le PDF du CV, et qui laisse le reste au réseau avec un repli sur `/offline`. Le worker est construit après `next build` par `scripts/build-sw.mjs` : il doit connaître les empreintes des fichiers de *ce* build, donc il ne peut être ni écrit à la main ni commité.

## Options considérées

**`createSerwistRoute` de `@serwist/turbopack`.** C'était la piste la plus directe : le paquet génère la route, le manifeste et l'injection. Le build l'a écartée. Sous `cacheComponents`, `dynamic = "force-static"` n'est plus honoré ; la route sort en `ƒ` (dynamique), donc le worker serait assemblé à chaque requête, avec `esbuild` et un glob de `.next/static` dans une fonction déployée sans ces fichiers. Le préambule du paquet le dit d'ailleurs : *« This version is for when NOT using `cacheComponents` »*. Un `'use cache'` aurait rendu le résultat dépendant d'un cache susceptible de manquer à froid, pour un fichier dont dépend toute l'installation.

**Écrire le worker à la main et générer le manifeste au build.** Retenu. `lib/sw.ts` reste du code applicatif lisible ; `scripts/build-sw.mjs` lit la liste des pages prérendues dans `.next/prerender-manifest.json`, calcule les empreintes MD5 des assets et injecte le tout via `define`. Le fichier produit (`public/sw.js`) n'est pas commité : c'est un artefact, contrairement aux icônes. Le manifeste de prérendu est préféré aux fichiers HTML parce que l'adaptateur de Vercel range ceux-ci sous des noms hachés dans `.next/server/route-cache` ; le manifeste, lui, conserve les URL publiques dans les deux dispositions.

**Pas de service worker, seulement un manifeste.** Rejeté : installable, mais sans réseau le portfolio resterait vide, ce qui est le cas d'usage principal sur mobile.

## Conséquences

- `pnpm build` enchaîne `next build` puis la génération du worker ; un build interrompu entre les deux laisse un `public/sw.js` absent, et le site fonctionne alors normalement, sans hors-ligne.
- Le worker ne s'enregistre qu'en production : en développement, un worker périmé servirait des chunks obsolètes.
- Une page ajoutée est précachée automatiquement, puisque la liste vient du manifeste de prérendu. Le script échoue si moins de six pages sont trouvées, pour ne pas livrer un hors-ligne silencieusement incomplet.
- La mise à jour est silencieuse : `skipWaiting: false` et `clientsClaim: false`, le nouveau worker prend la main à la prochaine ouverture.
- iOS n'expose ni `beforeinstallprompt` ni de bouton d'installation : l'ajout à l'écran d'accueil passe par Partager → « Sur l'écran d'accueil ». Aucune interface ne le simule.
- Le hors-ligne réel doit être vérifié sur un iPhone et un Android physiques ; une émulation Chromium ne dit rien du comportement de Safari.
