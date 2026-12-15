# Vérifier l'installation et le mode hors connexion

Deux niveaux : ce que la machine peut prouver, et ce qui exige un téléphone réel.

## Vérifié en local (Chromium, `next start`)

Serveur coupé après une première visite complète :

| Vérification | Résultat |
| --- | --- |
| `/sw.js` | 200, `application/javascript`, `no-store`, CSP restreinte |
| Précache | 39 entrées, ~814 Kio, worker 41,3 Kio |
| `/`, `/projets`, `/cv`, les 3 pages projet, `/offline` | rendus complets, polices chargées |
| `/cv.pdf` | 200, `application/pdf`, 24 846 octets |
| `/cv.pdf` avec `Range: bytes=0-99` | 206, `bytes 0-99/24846` |
| `/inexistant` | repli sur `/offline`, URL conservée |
| Lighthouse (accueil) | accessibilité 100, bonnes pratiques 100, SEO 100 |

## Vérifié en production (Chromium, HTTPS, réseau coupé)

Déploiement du commit `97a0062`, après activation du worker, avec le réseau du
navigateur réellement coupé (`context.setOffline(true)`) :

| Vérification | Résultat |
| --- | --- |
| `/sw.js` | 200, `no-store`, CSP restreinte, 42 513 octets |
| Précache | 39 entrées pour `https://j2mcoder.vercel.app` |
| `/`, `/cv`, `/projets`, `/projets/tks-solution`, `/offline` | 200, polices chargées |
| `/cv.pdf` avec `Range: bytes=0-49` | 206, `bytes 0-49/24846` |
| `/inconnu` | repli sur `/offline`, URL conservée |
| Navigation hors ligne | projet puis CV, retour arrière : OK |

Le navigateur journalise l'échec des prefetchs RSC et du manifeste hors ligne ;
aucune page n'est affectée.

Ce que Chromium **ne** prouve pas : le comportement de Safari sur iOS. Les points
ci-dessous doivent être faits sur un appareil physique.

## iPhone — à faire sur l'appareil

Prérequis : une URL **HTTPS** (production ou preview Vercel). Le service worker
exige un contexte sécurisé ; `localhost` ne compte que sur l'ordinateur lui-même.
Si la preview est protégée par Vercel Authentication, se connecter d'abord, sinon
aucun worker ne s'enregistre.

### 1. Installation

1. Ouvrir l'URL dans **Safari** (pas Chrome iOS ni Firefox iOS : ils ne peuvent
   pas installer d'application web).
2. Attendre quelques secondes, faire défiler la page une fois (le worker
   s'installe pendant ce temps).
3. Partager → **Sur l'écran d'accueil**.
4. Vérifier : nom « J2mCoder », icône J2M sur fond `#1c1c1c`, aucun liseré blanc
   ni coin rogné.

### 2. Lancement depuis l'icône

- Un écran de démarrage plein (`#1c1c1c` + monogramme) apparaît, jamais un écran blanc.
- Aucune barre d'outils Safari, aucun bandeau « Ouvrir dans l'app ».
- Barre d'état **noire avec texte blanc**, sans bande blanche au-dessus du header.
- Rotation en paysage : le texte ne passe pas sous l'encoche.

### 3. Hors connexion

1. Visiter une fois `/`, `/projets`, une page projet et `/cv`.
2. Activer le **mode avion**.
3. Depuis l'application installée :
   - les quatre pages s'affichent avec styles et polices ;
   - `/cv.pdf` s'ouvre dans le lecteur PDF d'iOS ;
   - une URL inconnue affiche « Pas de connexion » et ses trois liens ;
   - aucun écran « Safari ne peut pas ouvrir la page ».

### 4. Mise à jour silencieuse

1. Déployer un changement visible.
2. Rouvrir l'application, attendre une dizaine de secondes, la fermer
   complètement (glisser vers le haut), la rouvrir.
3. Le changement apparaît. Aucun rechargement ne doit survenir pendant
   l'utilisation : le nouveau worker attend la fermeture des onglets.

### 5. Cas limites iOS

- **Navigation privée** : le worker ne s'enregistre pas, le site reste utilisable
  en ligne. C'est attendu.
- **« Effacer les données des sites web »** : l'application se réinstalle au
  prochain lancement ; prévoir une connexion.
- **Éviction du stockage** : iOS peut supprimer le cache après une longue
  inactivité, malgré `navigator.storage.persist()`. Le réseau redevient alors
  nécessaire ; rien à corriger.
- **Mise en arrière-plan longue** : au retour, l'application doit reprendre sans
  écran blanc.

### 6. Symptômes et causes probables

| Symptôme | Cause probable |
| --- | --- |
| Écran de démarrage blanc | `media` d'un `apple-touch-startup-image` qui ne correspond pas à l'appareil |
| Bande blanche au-dessus du header | `apple-mobile-web-app-status-bar-style` |
| Page sans styles hors connexion | CSS absent du précache (`pnpm build` incomplet) |
| « Safari ne peut pas ouvrir la page » | Worker non enregistré : HTTPS, protection de déploiement, ou navigation privée |
| Icône rognée sur Android | variante `maskable` non servie |

## Android — à faire sur l'appareil

1. Chrome → menu → **Installer l'application**.
2. Vérifier l'icône en masque circulaire, puis le lancement sans barre d'adresse.
3. Mode avion : mêmes pages, même repli `/offline`.

## Après un changement de code

`pnpm build` reconstruit le worker ; `pnpm dev` ne l'enregistre pas. Un test
hors-ligne en local passe donc obligatoirement par `pnpm build && pnpm start`.
