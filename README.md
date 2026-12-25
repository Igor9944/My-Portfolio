# Portfolio — Dylan ADIGBLI

Portfolio personnel de **Dylan Igor Yao Mawuenyegan ADIGBLI**, étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l’ESGIS-Togo et Lead UNIV-ACAN.

Le site met en scène un **SOC (Security Operations Center) en 3D** dans lequel le visiteur circule au fil du défilement : identité, compétences, projets, expériences, certifications et contact. L’ensemble du contenu reste lisible et accessible sans WebGL, sans JavaScript et avec `prefers-reduced-motion`.

## Fonctionnalités

- **Scène SOC 3D immersive** (`@react-three/fiber` + `three`) : salle de supervision, mur d’écrans animés, postes de travail, baies serveurs, panneaux projets et caméra spline pilotée par le scroll. Au centre, un cœur holographique (radar balayé, globe wireframe, anneaux orbitaux, faisceau de projection) relié aux équipements par des flux de données au sol ; scanners suspendus, bandeaux d’alerte, ticker défilant et panneaux muraux (niveau de menace, santé système) réagissent à la progression — l’ambiance passe en alerte près de l’écran Threat Intelligence. Un HUD discret affiche la scène courante et la progression.
- **Écrans interactifs** : 6 écrans (Dashboard, Réseau, Menaces, Alertes, Terminal, Analytics) avec vue détaillée HTML accessible, utilisable sans WebGL et sur mobile.
- **Contenu complet** : Hero, À propos, Compétences, Projets, Expérience, Engagement, Formation, Certifications, Langues, Contact.
- **Projets filtrables** par catégorie et pages de détail générées statiquement (`/projects/[slug]`) avec objectifs, stack, points forts, défis et apprentissages.
- **Formulaire de contact** validé côté client (react-hook-form + zod) et côté serveur, avec envoi d’email via Resend, limitation de débit et repli `mailto:`.
- **Performance et accessibilité** : détection de la qualité graphique, pause du rendu hors onglet, fallback statique sans WebGL, lien d’évitement, focus visible, `prefers-reduced-motion`, contenu visible sans JS.
- **SEO** : métadonnées Open Graph / Twitter, données structurées JSON-LD, `sitemap.xml` et `robots.txt` générés au build (`next-sitemap`), page 404 personnalisée.
- **Thème sombre natif** cohérent avec l’ambiance SOC, styles d’impression et curseur personnalisé sur pointeur fin.

## Stack technique

| Outil | Usage |
| --- | --- |
| [Next.js 15](https://nextjs.org/) (App Router) | Framework React, rendu serveur et génération statique |
| [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | Interface et typage |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styles (configuration CSS-first dans `src/app/globals.css`) |
| [motion](https://motion.dev/) | Animations et transitions |
| [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [three](https://threejs.org/) | Scène 3D du SOC |
| [react-hook-form](https://react-hook-form.com/) + [zod](https://zod.dev/) | Formulaire de contact et validation |
| [lucide-react](https://lucide.dev/) | Icônes |
| [Resend](https://resend.com/) (API HTTP) | Envoi des messages du formulaire |

## Démarrage rapide

Prérequis : **Node.js ≥ 20.9** et npm.

```bash
npm install
cp .env.example .env.local   # facultatif, voir la section Variables d'environnement
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Variables d’environnement

Toutes les variables sont optionnelles pour développer en local : le site fonctionne avec les valeurs par défaut.

| Variable | Description | Défaut |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email affiché sur le site (hero, contact, footer) | `igorrose2003@gmail.com` |
| `CONTACT_EMAIL` | Destinataire des messages du formulaire | même valeur que `NEXT_PUBLIC_CONTACT_EMAIL` |
| `NEXT_PUBLIC_SITE_URL` | URL canonique utilisée pour les métadonnées, le JSON-LD et le sitemap | `https://dylan-adigbli.dev` |
| `RESEND_API_KEY` | Clé API Resend pour l’envoi réel des messages | — (formulaire en mode repli `mailto:`) |

## Scripts npm

| Script | Commande | Description |
| --- | --- | --- |
| `dev` | `next dev` | Serveur de développement |
| `build` | `next build` | Build de production, puis génération du sitemap (`postbuild`) |
| `start` | `next start` | Sert le build de production |
| `lint` | `eslint .` | Analyse statique ESLint |
| `type-check` | `tsc --noEmit` | Vérification TypeScript |
| `format` / `format:check` | `prettier` | Formatage / vérification du formatage |
| `postbuild` | `next-sitemap` | Génère `public/sitemap.xml`, `public/sitemap-0.xml` et `public/robots.txt` |

## Structure du projet

```text
src/
├── app/
│   ├── api/contact/route.ts     # API du formulaire de contact
│   ├── contact/page.tsx         # Page contact dédiée
│   ├── projects/
│   │   ├── page.tsx             # Liste des projets
│   │   └── [slug]/page.tsx      # Page de détail d’un projet (SSG)
│   ├── globals.css              # Thème Tailwind v4, styles SOC et impression
│   ├── layout.tsx               # Métadonnées, polices, JSON-LD
│   ├── not-found.tsx            # Page 404 personnalisée
│   └── page.tsx                 # Page d’accueil (scène 3D + sections)
├── components/
│   ├── effects/                 # Curseur personnalisé
│   ├── layout/                  # Navigation, Footer
│   ├── providers/               # MotionConfig, Toasts
│   ├── sections/                # Hero, About, Skills, Projects, Contact…
│   ├── soc/                     # Scène 3D, projecteur, hotspot, modale des écrans
│   └── ui/                      # Primitives (Button, Card, Input, Reveal…)
├── hooks/                       # Hooks (progression de scroll, reduced motion…)
├── lib/
│   ├── soc/                     # État partagé, définition des écrans, rendus canvas
│   ├── config.ts                # Tout le contenu éditorial du site
│   ├── validations.ts           # Schéma zod du formulaire
│   └── utils.ts                 # Utilitaires (cn, scrollToSection…)
└── types/                       # Types partagés
```

Le contenu éditorial (textes, projets, expériences, certifications, liens, CV) est centralisé dans [`src/lib/config.ts`](src/lib/config.ts). Les médias se trouvent dans `public/` (`public/cv`, `public/images`, `public/certificates`).

## Formulaire de contact

Le formulaire envoie un `POST /api/contact` avec `{ name, email, subject, message, honeypot }` :

- validation serveur via le schéma zod partagé (`src/lib/validations.ts`) ;
- champ piège `honeypot` silencieusement ignoré s’il est rempli ;
- limitation de débit en mémoire (5 requêtes par heure et par IP) ;
- envoi de l’email via l’API Resend si `RESEND_API_KEY` est définie ;
- sinon, réponse `503` accompagnée d’un lien `mailto:` prérempli proposé dans l’interface.

## SEO et déploiement

- Le build lance automatiquement `next-sitemap` à partir de `NEXT_PUBLIC_SITE_URL` (voir `next-sitemap.config.js`).
- Les en-têtes de sécurité et de cache sont définis dans `next.config.ts` (CV téléchargé en pièce jointe, cache immutable pour les images et certificats).
- Déploiement recommandé sur **Vercel** : importer le dépôt, définir les variables d’environnement ci-dessus, puis déployer. Aucune étape de build spécifique n’est nécessaire (`npm run build`).

## Contact

- GitHub : [github.com/Igor9944](https://github.com/Igor9944)
- LinkedIn : [linkedin.com/in/dylan-adigbli](https://linkedin.com/in/dylan-adigbli)
- Email : [igorrose2003@gmail.com](mailto:igorrose2003@gmail.com)
