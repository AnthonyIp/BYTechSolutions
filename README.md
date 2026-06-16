# BYTech Solutions — site vitrine

Site vitrine premium, bilingue (FR/EN), light/dark, animé et performant pour
**BYTech Solutions** (développeur web freelance — e-commerce, refonte, outils
métiers & automatisation n8n).

Construit fidèlement à partir de la maquette Claude Design.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** + composants **shadcn/ui** (CVA + Radix)
- **Framer Motion** pour les animations (respecte `prefers-reduced-motion`)
- **next-themes** pour le mode clair/sombre (`data-theme`)
- Contenu **éditable en JSON** par langue, validé avec **Zod**
- **Export statique** (`output: "export"`) → déploiement **Netlify**
- **Netlify Forms** pour le formulaire de contact

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000  (→ /fr)
```

Autres scripts :

```bash
npm run build      # build + export statique dans /out
npm run typecheck  # vérification TypeScript
npm run lint       # ESLint
```

## Éditer le contenu (sans toucher au code)

Tout le texte vit dans `src/data/<locale>/`. Pour chaque langue (`fr`, `en`) :

| Fichier               | Contenu                                            |
| --------------------- | -------------------------------------------------- |
| `homepage.json`       | Textes d’interface, nav, hero, libellés, formulaire |
| `trust.json`          | Bandeau de confiance                               |
| `services.json`       | Cartes services (problème / solution / bénéfice)   |
| `concrete-cases.json` | Cas concrets (accordéon)                           |
| `checklist.json`      | Checklist qualité                                  |
| `projects.json`       | Réalisations (portfolio + modal)                   |
| `stack.json`          | Stack technique (par catégorie)                    |
| `process.json`        | Méthode de travail                                 |
| `maintenance.json`    | Offres de maintenance                              |
| `faq.json`            | FAQ                                                |
| `why.json`            | Pourquoi BYTech Solutions                          |
| `seo.json`            | Meta title / description / Open Graph              |
| `legal.json`          | Mentions légales & politique de confidentialité    |

Les fichiers sont **validés au build** (Zod) : une erreur de structure fait
échouer le build avec un message clair plutôt que de casser le site en ligne.

> Modifiez un JSON → poussez sur GitHub → **Netlify rebuild automatiquement**.

### Ajouter une réalisation

Ajoutez un objet dans `projects.json` (FR **et** EN). Champs :

```json
{
  "id": "mon-projet",
  "status": "done",            // done | demo | inprogress | concept
  "statusLabel": "Réalisé",
  "period": "2024",
  "type": "E-commerce",
  "title": "Titre du projet",
  "shortDescription": "Résumé court.",
  "problem": "…",
  "solution": "…",
  "benefit": "…",
  "technologies": ["WordPress", "WooCommerce", "PHP"],
  "coverImage": "/images/projects/mon-projet/cover.webp",
  "gallery": ["/images/projects/mon-projet/1.webp"],
  "githubUrl": "",
  "liveUrl": ""
}
```

Les images vont dans `public/images/projects/…`. Sans `coverImage`/`gallery`,
un visuel placeholder élégant est affiché automatiquement.

## Images

- Logo : `public/images/logo/`
- Réalisations : `public/images/projects/`
- Fonds : `public/images/backgrounds/`

## Déploiement Netlify

Le dépôt contient déjà `netlify.toml` :

- **Build command** : `npm run build`
- **Publish directory** : `out`
- Redirection `/` → `/fr/`
- En-têtes de sécurité de base

### Formulaire de contact (Netlify Forms)

Le formulaire (`name="contact"`) est détecté automatiquement au build (présent
dans le HTML statique, avec `form-name` caché et honeypot `bot-field`). Les
soumissions apparaissent dans **Netlify → Forms**. Pour recevoir un e-mail à
chaque envoi : Netlify → Forms → Notifications.

## Structure

```
src/
  app/[locale]/        # layout (html/lang, thème, SEO), page d’accueil, pages légales
  components/
    layout/            # Header, Footer, MobileNav, ThemeToggle, LocaleSwitcher, CommandPalette…
    sections/          # une section par bloc de la page
    projects/          # carte, filtres, modal, galerie, skeleton, empty state
    motion/            # Reveal, StaggerContainer, AnimatedCard/Button, ParallaxLayer
    ui/                # primitives shadcn (button, card, badge, accordion, input…)
  data/{fr,en}/        # contenu éditable
  lib/                 # i18n, getDictionary, getProjects, filtres, validations Zod
  types/               # types dérivés des schémas Zod
```

## Accessibilité & performance

- Sections en Server Components par défaut, `"use client"` uniquement là où c’est utile.
- Animations désactivées sous `prefers-reduced-motion`.
- Focus visible, navigation clavier, modal avec piège de focus, formulaire labellisé.
- Palette de commandes : `⌘K` / `Ctrl+K`.
