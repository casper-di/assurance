# Site — assurance construction et garanties financières

Site vitrine et génération de demandes de devis. Next.js (App Router) + TypeScript, CSS Modules, sans framework CSS.

## Démarrer

```bash
cp .env.example .env.local   # renseigner NEXT_PUBLIC_SITE_URL et LEAD_WEBHOOK_URL
npm install
npm run dev                   # http://localhost:3000
npm run check                 # types + frontières entre couches
npm run build
```

## Organisation

```
src/
  design-system/  composants visuels génériques + jetons (futur packages/ui)
  site/           structure commune : header, footer, menus, barre de contact, styles globaux (futur packages/site-shell)
  content/        données éditables : marque, coordonnées, garanties, métiers, FAQ, navigation (futur packages/content ou CMS)
  features/       sections métier qui assemblent design-system + contenus
  lib/            logique transversale : SEO, validation, envoi des leads, analytics, types, utilitaires (futur packages/core)
  config/         configuration technique et routes (futur packages/config)
  app/            pages Next.js : uniquement de l'assemblage
```

Voir `ARCHITECTURE.md` pour les règles et le passage en monorepo.

## Avant la mise en ligne

- Remplacer toutes les valeurs entre crochets dans `src/content/` (marque, coordonnées, statut, ORIAS, textes à valider).
- Passer les questions de FAQ validées à `validated: true` (elles entrent alors dans les données structurées).
- Fournir les visuels : portrait de l'interlocuteur, logos partenaires (avec accord écrit), image de partage `public/og/default.jpg` (1200 × 630).
- Passer `NEXT_PUBLIC_ALLOW_INDEXING=true` : le site sort du noindex et robots.txt s'ouvre.
