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

## Déploiement sur GitHub Pages

Le workflow `.github/workflows/deploy-pages.yml` publie automatiquement la branche `main`.
Dans GitHub, ouvrez **Settings > Pages** puis sélectionnez **GitHub Actions** comme source.
Le site sera publié à l'adresse `https://casper-di.github.io/assurance/`.

GitHub Pages est statique : l'API locale `/api/lead` ne peut pas y fonctionner. Pour activer
le formulaire, créez un endpoint HTTPS public (service de formulaires ou API serverless), puis
ajoutez la variable de dépôt `NEXT_PUBLIC_LEAD_ENDPOINT` dans **Settings > Secrets and variables > Actions > Variables**.
Cette valeur est visible dans le navigateur : n'y placez jamais de secret.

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
