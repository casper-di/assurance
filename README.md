# Site — assurance construction

Site vitrine d'un cabinet de courtage en assurance construction et caution GFA.
Next.js (App Router), React, TypeScript strict. Pages générées en statique, une seule route serveur : `/api/lead`.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis compléter
npm run dev                  # http://localhost:3000
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Site en local, rechargement automatique |
| `npm run build` puis `npm start` | Version de production |
| `npm run check` | Types, ESLint (dont les règles d'import entre dossiers), compilation |
| `npm run check:links` | Avec le site lancé : liens internes, un seul H1 par page, JSON-LD valide |
| `npm run format` | Mise en forme Prettier |

## Organisation

```
src/
├── app/        Adresses du site uniquement. Chaque page.tsx affiche une page de modules/.
├── modules/    Une page = un dossier : la page, ses textes SEO (*.content.ts), ses styles, ses components/ et hooks/.
└── common/     Tout ce qui sert à deux pages ou plus.
    ├── ui/         Icônes et champs de formulaire (Input, Select, Consent, ChoiceGroup, Steps…)
    ├── layout/     PageShell, Header, Footer, HeaderOnPhoto, JsonLd, animations de page
    ├── blocks/     LeadForm (tous les formulaires du site)
    ├── hooks/      useLeadForm, useReveal, useReducedMotion
    ├── content/    Coordonnées du cabinet, menu, garanties, métiers
    ├── lib/        SEO (métadonnées, JSON-LD) et demandes (validation, envoi, anti-abus)
    ├── config/     Adresses (routes.ts), domaine et indexation (site.ts), variables d'environnement
    └── styles/     base.css (commun), interactions.css (formulaires, animations), global.css
```

Règles, vérifiées par ESLint :

- les imports vont dans un seul sens : `common` → `modules` → `app` ;
- deux pages ne s'importent jamais : un composant utile à une deuxième page monte dans `common` ;
- les styles d'une page sont limités à sa classe (`.pg-contact`…) : aucune fuite d'une page à l'autre.

## Modifier les contenus

- **Coordonnées, nom, ORIAS** : `src/common/content/brand.ts` (repris par le header, le footer et les sections).
- **Menu** : `src/common/content/navigation.ts`.
- **Garanties et métiers** : `src/common/content/garanties.ts` et `metiers.ts`. Une entrée passée de `brouillon` à `publiee`
  apparaît dans le sitemap ; sa page se branche dans `app/garanties/[garantie]/page.tsx` ou `app/metiers/[metier]/page.tsx`.
- **Titre et description SEO d'une page** : `src/modules/<page>/<page>.content.ts`.
- **Textes d'une section** : le composant de la section, dans `src/modules/<page>/components/`.

Les mentions entre crochets (`[MARQUE]`, `[à valider]`, `[01 00 00 00 00]`…) sont des contenus à confirmer.

## Formulaires

Les six formulaires passent par `LeadForm` : vérification des champs, résumé des erreurs, chargement, confirmation.
Ils envoient à `/api/lead`, qui vérifie la demande (zod), filtre les robots (champ piège), limite à 5 envois par minute
et par adresse, puis transmet au webhook `LEAD_WEBHOOK_URL` (e-mail, Make, Zapier, CRM…).
Sans webhook configuré, le site fonctionne en **mode démonstration** : la confirmation l'indique et rien n'est transmis.

## SEO

- Titres, descriptions, canonical, Open Graph : `buildMetadata()` dans chaque route.
- `sitemap.xml`, `robots.txt`, `llms.txt` : générés depuis les contenus (`app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts`).
- L'indexation reste **fermée** tant que `NEXT_PUBLIC_ALLOW_INDEXING` n'est pas à `true` (à n'activer qu'en production).
- Les anciennes adresses `.html` du prototype redirigent définitivement vers les nouvelles (`next.config.ts`).

## Mise en ligne

Hébergement prévu : Vercel (aucune configuration supplémentaire). Variables à définir :
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING`, `LEAD_WEBHOOK_URL` (et `LEAD_WEBHOOK_SECRET` si le service le demande).

### GitHub Pages

Le workflow `.github/workflows/deploy-pages.yml` publie `main` en site statique (`NEXT_PUBLIC_STATIC_EXPORT=true`, dossier `out/`).
Dans ce mode, `/api/lead`, les redirections `.html` et les en-têtes de sécurité n'existent pas. Pour recevoir les demandes,
définir la variable de dépôt `NEXT_PUBLIC_LEAD_ENDPOINT` (adresse publique, sans secret) ; sinon les formulaires restent en mode démonstration.

## Reste à faire

- Remplacer `[MARQUE]`, le domaine, les coordonnées et l'ORIAS ; relire les mentions `[à valider]`.
- Brancher le service qui reçoit les demandes (`LEAD_WEBHOOK_URL`).
- Écrire les pages CNR, TRC, RCMO, RC Pro et les autres métiers avant de les publier.
- Mesure d'audience : à ajouter après consentement, quand l'outil sera choisi.
