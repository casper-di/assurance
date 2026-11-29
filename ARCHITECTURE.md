# Architecture

## Couches et règles d'import

| Couche | Rôle | Peut importer |
|---|---|---|
| `design-system` | Boutons, typographie, champs, cartes, accordéons, conteneurs, grilles, icônes, modale, retours. Jetons CSS. | rien d'autre |
| `config` | URL du site, routes, variables d'environnement | `config` |
| `lib` | SEO (métadonnées, JSON-LD), validation, envoi des leads, analytics, types, utilitaires | `lib`, `config` |
| `content` | Marque, coordonnées, garanties, métiers, FAQ, mentions, navigation | `content`, `lib`, `config` |
| `site` | Header, footer, menu mobile, barre de contact, fil d'Ariane, en-tête de page, styles globaux | `design-system`, `content`, `lib`, `config` |
| `features` | Sections métier (garanties par étape, cabinet, formulaire…) | tout sauf `app` |
| `app` | Routes Next.js : assemblage uniquement | tout |

`npm run check:boundaries` fait échouer la vérification si une règle est enfreinte.

**Composants génériques.** Aucun composant du design system ne connaît l'assurance : `Chip` sélectionne, `LinkCard` affiche une vignette et un lien, `ContactPill` affiche un moyen de contact, `Steps` numérote des étapes. Le vocabulaire métier vit dans `content/` et l'assemblage dans `features/`.

## Passage en monorepo

Chaque dossier est déjà un futur package, et les alias TypeScript (`@ds`, `@site`, `@content`, `@lib`, `@config`) deviendront des noms de packages :

```
apps/
  site-assurance/      ← src/app + src/features
  espace-client/       ← nouvelle application
  back-office/
packages/
  ui/                  ← src/design-system      (@marque/ui)
  site-shell/          ← src/site               (@marque/site-shell)
  content/             ← src/content            (@marque/content, ou client CMS)
  core/                ← src/lib                (@marque/core : seo, validation, leads, analytics, types)
  config/              ← src/config + tsconfig partagé
```

Étapes : 1) créer le workspace (pnpm ou npm workspaces) ; 2) déplacer un dossier dans `packages/` avec son `package.json` ; 3) remplacer l'alias `@ds/*` par `@marque/ui` ; 4) `npm run check` doit rester vert. Les jetons CSS (`tokens.css`) et `tokens.ts` voyagent avec `ui` et peuvent être déclinés par marque.

## SEO et visibilité IA

- **Une URL par intention** : `/garanties/<garantie>`, `/metiers/<metier>`, `/cabinet`, `/questions-frequentes`, `/contact`, `/demande-de-devis`. Les routes sont centralisées dans `config/routes.ts`.
- **Métadonnées** : `lib/seo/metadata.ts` (title, description, canonical, Open Graph, robots) appelé par chaque page.
- **Sitemap** (`app/sitemap.ts`) et **robots** (`app/robots.ts`) générés ; robots fermé tant que `NEXT_PUBLIC_ALLOW_INDEXING` n'est pas `true`.
- **Données structurées** : Organization et WebSite (layout), Service (garanties, métiers), FAQPage (questions validées seulement), BreadcrumbList (fil d'Ariane). Les valeurs `[à valider]` sont automatiquement exclues.
- **llms.txt** : `/llms.txt` résume l'offre en texte brut, généré depuis les mêmes contenus.
- **Hiérarchie** : un seul H1 par page ; H2 par section ; H3 dans les cartes et accordéons.
- **Maillage interne** : garantie ↔ métiers concernés ↔ garanties liées ; chaque page se termine par la demande de devis.
- **Brouillons** : un contenu `status: 'draft'` n'a ni page, ni entrée de sitemap, ni lien.

## Formulaire et leads

`lib/validation/lead.ts` est partagé entre le formulaire (client) et `app/api/lead` (serveur). L'API ignore les robots (champ piège), valide, puis transmet au webhook `LEAD_WEBHOOK_URL`. `lib/analytics/track.ts` pousse des évènements dans `dataLayer` (GTM chargé après consentement, à brancher).

Comportement du formulaire : vérification à la sortie de chaque champ (le message disparaît dès que la saisie redevient valide), résumé cliquable des erreurs après un envoi, puis focus sur le premier champ à corriger. Pendant l'envoi, le bouton est en chargement et les champs sont verrouillés, avec un délai maximal de 15 s. En cas de succès : alerte, notification, formulaire vidé et toujours affiché. Les échecs réseau (délai dépassé compris), serveur et limite d'envoi ont chacun leur message ; les réponses sont conservées.

Codes de retour de l'API :

| Code | Cause |
|---|---|
| 400 | Corps illisible |
| 413 | Corps trop volumineux |
| 415 | Format autre que JSON |
| 422 | Champs invalides (messages en français) |
| 429 | Plus de 5 envois par minute et par adresse IP (limite en mémoire, à remplacer par un stockage partagé si le site tourne sur plusieurs instances) |
| 502 | Échec de transmission au webhook |

## Retours et erreurs

Le design system fournit `Alert` (tons info, success, warning et error), `Banner`, `Spinner`, ainsi que `ToastProvider` et `useToast` (montés dans `app/layout.tsx`). Le bouton accepte une prop `loading`. `app/error.tsx` et `app/global-error.tsx` couvrent les erreurs de rendu, `app/not-found.tsx` les pages introuvables.

## Mouvement

`Reveal` anime uniquement les blocs situés sous la ligne de flottaison, avec l'API Web Animations. Le contenu n'est jamais masqué en CSS : il reste visible et indexable sans JavaScript. Le héros n'anime que la position des cartes, jamais l'opacité du titre, ce qui préserve le LCP. Aucune animation ne joue si l'utilisateur a demandé moins de mouvement.

## Vérifications

`npm run check` lance le typage et contrôle les frontières entre couches. `npm run check:links` parcourt le site lancé et vérifie que chaque lien interne répond 200.
