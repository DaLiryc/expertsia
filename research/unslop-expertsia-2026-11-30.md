# Dr. Unslopovich — diagnostic ExpertsIA (www.expertsia.dev)

Audit UI/UX `unslop-anything` flow `review`. **Aucune modification de code.** Répo `main` @ `fd89973`, arbre propre.
Date de l'audit : 2026-12-01 (CET). Page prioritaire : `/fr/atelier-audit-ia` (campagne du 2026-12-02 12:30).

## Verdict

The mobile header has no menu on any page, the FR home nav runs off-screen below 1191 px, the English nav leads to French pages, and the atelier page renders without a `lang` — but the atelier hero itself is clean: one goal, 52 words above the fold, real prices, no slop.

## Stack

Next.js 16.4.6 (App Router, Turbopack), React 19.3.1, Tailwind v4 (`@tailwindcss/postcss`), lucide-react, posthog-js (EU), Resend, next-mdx-remote. Déployé sur Vercel. Site web responsive (pas d'app), FR par défaut + EN.

## Reviewed

Éxecuté en prod (Chromium headless, Playwright) à 320 / 375 / 640 / 768 / 1024 / 1100 / 1180 / 1280 / 1920 :
home FR + EN, `/fr/atelier-audit-ia`, blog FR + EN, article de blog FR (`assistant-ia-syndic-copropriete-2026`), about FR + EN, `/fr/book`.
Passages clavier (45 Tab, 1280 px) sur atelier / home FR / home EN / blog FR / about FR. axe-core 4.10.2 (tags WCAG 2.x AA + best-practice) à 375 et 1280. Performance : 3 passes/page à 1280, sans throttling.
Code lu : `app/globals.css`, `app/layout.tsx`, `app/[locale]/layout.tsx`, home, atelier, about, book, blog, `[slug]`, `lib/dictionaries.ts`, `lib/blog.ts`, `SiteNav`, `SiteFooter`, `Logo`, `AtelierForm`, `ContactForm`, `NewsletterCapture`, `PostHogProvider`, `api/atelier/route.ts`, `next.config.ts`.
Détecteur : 33 règles sur 43 fichiers → 58 signaux (hover-scale 18, tracked-caps-label 13, gradient-text 9, status-dot 5, glow-shadow 5, transition-all 2, decorative-pulse 2, reduced-motion 2, emoji-icon 2). **0 signal dans `app/fr/atelier-audit-ia/page.tsx`.**

## Score

**Site : 14/24 — Admitted.** Task path 2 · Truth 3 · Native fit 2 · States ~2 · Access 2 · Specificity 3
**Page atelier seule : 18/24 — Outpatient.** Task path 4 · Truth 3 · Native fit 2 · States ~3 · Access 2 · Specificity 4
(`~` = évalué sur le code seulement : aucun formulaire soumis en prod.)

Raisons des notes : Task path 2 — tâches money directes (s'inscrire, écrire) mais navigation mobile inexistante et 4 navigations différentes. Truth 3 — prix cohérents partout, mais « 48h » vs « 24h ouvrées » et délai d'audit contredit. Native fit 2 — vrais liens/boutons, focus visible, zoom OK ; mais `lang` absent, scroll horizontal sur home, nav qui déborde, 404 par défaut. Access 2 — contrastes sous 4.5:1 dans tous les footers, formulaire atelier sans label visible, pas de `<main>` sur home/blog/about. Specificity 3 — copie FR précise (PME, BPI, n8n, 1 200 € HT) et palette reconnaissable ; home EN = positionnement générique « startups to big corporations ».

## Performance

Profilé partiellement — Chromium headless **desktop, sans throttling**, depuis le VPS, 3 passes/page (1280 px) : TTFB ≈ 25 ms, LCP 130–300 ms, CLS 0, long tasks 56–187 ms par chargement, JS 261–265 Ko gzip en 6 scripts (chunk 122 Ko = runtime Next/React ; 46 Ko probablement PostHog, non vérifié). **Mobile throttlé non profilé.** Pistes statiques : PostHog initialisé eagerly sur chaque page (`components/PostHogProvider.tsx`) ; blog FR rend 32 posts sans pagination (18 759 px de haut à 375 px, ~1 980 mots) ; aucune image de post (`imgs: []`) donc pas de CLS image.

---

## Findings (sévérité + page + règle + preuve + fix)

Légende gel : **GEL** = touche un fichier rendu par `/fr/atelier-audit-ia` (`page.tsx`, `SiteNav`, `SiteFooter`, `Logo`, `AtelierForm`, `app/layout.tsx`, `globals.css`, `PostHogProvider`) ou nécessite un deploy de `main` avant le 02/12 → à geler jusqu'au 2 déc sauf validation explicite. **Hors gel** = fichier spécifique à une autre page ; le fix reste à déployer après la session du 02/12.

### Critical

| # | Page | Où | Règle / tell | Problème et preuve | Fix proposé | Gel |
|---|------|----|--------------|--------------------|-------------|-----|
| C1 | Toutes les pages (atelier inclus) | `components/SiteNav.tsx:33` (`hidden md:flex`), `app/[locale]/page.tsx:95` | Web floor · Navigation | **Pas de navigation mobile.** À 320/375/640 px, le header n'affiche que le logo + le CTA (Playwright : 1 lien visible sur home, 2 sur atelier/blog/about ; aucun `<button>`, aucun `aria-expanded`). Services, Tarifs, Blog, Financement IA sont injoignables depuis le header sur mobile — il faut aller au footer. | Menu `<details>`/`<summary>` sans JS ou burger minimal ; en attendant, une rangée de liens scrollable sous le header à `<md`. | GEL (SiteNav) pour atelier/blog ; home = hors gel |

### Noticeable

| # | Page | Où | Règle | Problème et preuve | Fix proposé | Gel |
|---|------|----|------|--------------------|-------------|-----|
| N1 | `/fr/atelier-audit-ia`, `/fr/tarifs`, tous `/fr/*` et `/en/*` hors `[locale]` | `app/layout.tsx` (aucun `<html lang>`) ; `app/[locale]/layout.tsx:113` ne couvre que `[locale]` | Web floor · Access | **`<html>` sans `lang`** sur la page atelier (Playwright `documentElement.lang === ''` à toutes les largeurs ; axe `html-has-lang` serious). Un lecteur d'écran lit le français avec la voix par défaut. | `app/fr/layout.tsx` + `app/en/layout.tsx` rendant `<html lang="fr">`/`<html lang="en">` (la racine n'en rend pas). | **GEL** (change le HTML de la page atelier) — priorité n°1 après le 02/12 |
| N2 | Atelier (formulaire) | `components/AtelierForm.tsx:60-76` | Web floor · Labels | **Labels = placeholder uniquement** (`aria-label` + `placeholder`, 0 `<label>` dans le HTML en prod). Le label disparaît dès la première frappe ; « Votre prénom (optionnel) » n'est plus lisible une fois rempli. | `<label>` visible au-dessus de chaque champ (garder `aria-label` ou le retirer). | **GEL** |
| N3 | Atelier + toutes les pages avec `SiteFooter` | `components/SiteFooter.tsx:17` (`.mt-4`) et `:53-54` (©) | Access · Contraste | **`#7a756d` sur `#0a0f0a` = 4.23:1** (< 4.5:1 ; axe `color-contrast` serious sur atelier, blog, article). | `#8a857d` (5.28:1 sur `#0a0f0a`, 4.86:1 sur `#111a11`). | **GEL** |
| N4 | Atelier à 768 px (iPad portrait) | `components/SiteNav.tsx:33` (`md:flex gap-7`) + CTA `:45-50` | Web floor · Reflow | **Le CTA « Audit gratuit » est rogné de 16 px** : `scrollWidth` 784 > 768 (mesuré) ; disparition du CTA nav entre 768 et ~790 px. | Passer la rangée de liens à `lg:flex` (1024) ou réduire `gap-7` → `gap-5` + `whitespace-nowrap`. | **GEL** |
| N5 | Home FR + EN | `app/[locale]/page.tsx:301-303` (section `#contact` sans `overflow-hidden`, blob `w-[600px]`) | Web floor · Reflow | **Scroll horizontal sur mobile** : `scrollWidth` 488 à 375 px, 460 à 320 px (FR et EN). Le hero (ligne 122) a bien `overflow-hidden`, pas la section contact. | Ajouter `overflow-hidden` à la section `#contact`. | Hors gel |
| N6 | Home FR (1024–1190 px) | `app/[locale]/page.tsx:95-115` | Web floor · Reflow | **La nav home FR déborde sous 1191 px** : 9 liens + pastille EN + « Discutons » en `gap-8` ; à 1024/1100/1180 le CTA sort de l'écran (`scrollWidth` 1191) ; à 1280 « Financement IA », « Commerce agentique », « Agentic-ready » passent sur 2 lignes. Home EN : déborde sous 954 px. | Réduire aux 6 liens de `SiteNav` (ou `lg:flex` + menu), `gap-6`. | Hors gel |
| N7 | EN : blog EN et toute page EN avec `SiteNav`/`SiteFooter` | `components/SiteNav.tsx:15,17,18` (pas d'`enHref`) ; `components/SiteFooter.tsx:30-33,41-42` | Truth · « Buttons that go somewhere other than their label says » | **La nav EN mène vers des pages FR** : Blog → `/fr/blog`, Funding → `/fr/financer-son-projet-ia`, Agentic commerce → `/fr/commerce-agentique` (alors que `/en/agentic-commerce` existe) ; footer EN : About → `/fr/about`, Our book → `/fr/livre`, « Consultant IA Bordeaux » en anglais. `/#approach`, `/#services` n'ont pas de locale (redirection géo-IP décide). | Ajouter `enHref` (`/en/blog`, `/en/agentic-commerce`), lier `/en/about`, et préfixer `/${locale}`. | GEL par fichier (SiteNav/SiteFooter) — branche EN seulement |
| N8 | Atelier (upsell) vs tarifs | `app/fr/atelier-audit-ia/page.tsx:311` ; `app/fr/tarifs/page.tsx:88` | Truth | **Délai de l'audit contredit** : atelier « L'audit IA … livré en 2 à 4 semaines » ; tarifs « 1 journée terrain + rapport sous 1 semaine » (les 2–4 semaines concernent Starter/Growth). | « Audit en 1 semaine, automatisation en 2 à 4 semaines ». | **GEL** |
| N9 | Home FR | `lib/dictionaries.ts` (badge `Réponse sous 48h`) ; `app/[locale]/page.tsx` trustBadges ; sous-titre contact « 24h ouvrées » | Truth | **« Réponse sous 48h » (badge hero + eyebrow « Disponible sous 48h ») vs « 24h ouvrées »** (contact, tarifs, financer, CTA blog). Deux promesses pour le même engagement. | Une seule : « 24h ouvrées ». | Hors gel |
| N10 | Toutes les pages | aucun `app/not-found.tsx` / `app/[locale]/not-found.tsx` | States · Dead end | **404 par défaut de Next** : « 404 — This page could not be found. », sans `lang`, sans nav, sans lien de retour. Vérifié : `/fr/atelier`, `/fr/atelier-ia`, `/fr/atelier-audit`, `/fr/atelier-audit-IA` → 404 (une faute de frappe dans l'URL campagne = impasse). | `app/not-found.tsx` + `app/[locale]/not-found.tsx` marqués (nav + lien contact) ; redirection `/fr/atelier` → `/fr/atelier-audit-ia`. | Déploy = GEL (nouveau fichier, risque nul pour la page atelier) |
| N11 | Blog FR/EN | `app/[locale]/blog/page.tsx:91-97` (commentaire « Category filter ») | Friction · Contrôles factices | **Les 9 chips de catégorie ont l'air cliquables** (pilules bordées) mais sont des `<span>` statiques — aucun filtre, aucun état actif. | Soit de vrais filtres (`?categorie=`, liens réels), soit un rendu « tags » sans bordure. | Hors gel |
| N12 | Home FR/EN, blog, about, article | `app/[locale]/page.tsx`, `blog/page.tsx:78`, `about/page.tsx`, `[slug]/page.tsx` | Access · Landmarks | **Pas de `<main>`** (axe `landmark-one-main` + `region` ×50 sur l'article). La page atelier en a un. | Encadrer le contenu dans `<main>`. | Hors gel |
| N13 | Article de blog, book | `app/globals.css:350-354` (`.prose-custom a` sans soulignement) ; `app/[locale]/book/page.tsx:133,141` (`#6f6a62` = 3.6:1) | Access · Liens / contraste | **Liens dans le texte distinguishables par la couleur seule** : orange `#e07b39` vs texte `#d4cfc7` = 1.92:1, `text-decoration: none` (axe `link-in-text-block` ×6). | `text-decoration: underline; text-underline-offset: 3px` sur `.prose-custom p a` ; `#8a857d` sur book. | globals.css = GEL par fichier (règle `.prose-custom` non utilisée par atelier) |
| N14 | Home EN | `lib/dictionaries.ts:4-5,19,65-67,89` | Specificity | **Positionnement générique** : « AI Business Transformation for Startups & Corporations », « Grounded in business, powered by technology », secteurs « Startups / Corporations ». La home FR parle aux PME ; la EN pourrait être n'importe quel cabinet IA. | Réécrire sur le positionnement PME (comme la FR), secteurs réellement servis. | Hors gel |
| N15 | Home FR | `lib/dictionaries.ts` industries | Specificity · « everything for everyone » | « Nous aidons les PME » mais les 8 tuiles Secteurs listent **Startups, PME, Grandes Entreprises, Fintech, E-commerce, Industrie, Santé, Logistique** — tout le monde. | Réduire aux segments servis (PME, commerce/artisanat, syndic/copropriété, e-commerce…). | Hors gel |

### Minor

| # | Page | Où | Règle | Problème | Fix | Gel |
|---|------|----|------|----------|-----|-----|
| M1 | Home FR/EN (contact, newsletter) | `app/globals.css:116,307` (`.form-input` 0.9375rem) ; `.nav-link` idem | Web floor · Inputs | **Champs à 15 px** → iOS Safari zoome à la mise en focus (mesuré 15 px ; atelier = 16 px, OK). | `font-size: 1rem` sur `.form-input` et inputs. | Hors gel (globals.css partagé, mais règle non utilisée par atelier) |
| M2 | Tous les formulaires | `AtelierForm.tsx`, `ContactForm.tsx`, `NewsletterCapture.tsx` | Web floor · Forms | Aucun `autocomplete` (`email`, `given-name`, `organization`) — seule l' honeypot a `autoComplete="off"`. | Ajouter les attributs. | Atelier = GEL |
| M3 | Home, livre | `app/[locale]/page.tsx:131` (`animate-pulse` + status dot) ; `app/[locale]/livre/page.tsx:96` ; `app/globals.css:32` (`scroll-behavior: smooth`) | `decorative-pulse`, `status-dot`, `reduced-motion` | Aucune règle `prefers-reduced-motion` (0) ; sous `reduce`, l'animation du point « Disponible » tourne encore et le scroll reste smooth (mesuré). Le point pulse sur un badge qui n'a pas de statut. | Bloc `@media (prefers-reduced-motion: reduce)` (scroll auto, animations none) ; retirer le pulse. | globals.css = GEL par fichier |
| M4 | Home FR/EN | `app/[locale]/page.tsx:393-395` (`#5a554d`, 2.62:1) | Truth · Filler | « CONÇU AVEC PRÉCISION » / « Crafted with precision » — filler, et contraste 2.6:1. | Supprimer la ligne. | Hors gel |
| M5 | Article de blog | `app/[locale]/blog/[slug]/page.tsx:122` | « Shows a hand-drawn fake » | **Avatar = cercle dégradé orange→or** à la place d'une photo d'auteur. | Vraie photo ou initiales « CM ». | Hors gel |
| M6 | Blog, SiteNav CTA, `.btn-primary` | `blog/page.tsx:120,130` (`hover:-translate-y-0.5`, `transition-all`), `[slug]:201`, `SiteNav.tsx:47`, `globals.css:162-167` (hover translate + halo 60 px) | `hover-scale`, `transition-all`, `glow-shadow` | Translation au survol sur liens d'article, cartes et CTA ; halo orange 60 px au survol du bouton principal. Sur tactile, le hover reste collé. | `transition-colors` seul ; garder le halo seulement si la marque le revendique. | SiteNav/globals = GEL par fichier |
| M7 | Home FR/EN, blog FR | `app/[locale]/page.tsx` FAQ ; `globals.css:307` | States | FAQ home : flèche « → » statique, marqueur natif masqué → aucun indicateur d'état ouvert/fermé (la FAQ atelier en `<details>` garde son ▸, OK). Bouton « Envoyer » vague. | Afficher ▸/▾ selon `[open]` ; « Envoyer mon message ». | Hors gel |
| M8 | Footers, eyebrow blog | `SiteFooter.tsx:25,37`, `page.tsx:393`, `blog/page.tsx:79` | `tracked-caps-label` | Libellés CAPITALES espacées (SERVICES / EXPLORER / NAVIGATION / RESSOURCES / RESSOURCES) — tell généré, répété 5×. | Casse normale, `font-medium` ; garder au plus un eyebrow. | SiteFooter = GEL par fichier |

### Ask first

- **Atelier · CTA header « Audit gratuit » → `/fr/book` (cal.com)** (`SiteNav.tsx:45-50`) — sur mobile c'est le seul élément du header : un deuxième parcours gratuit (audit individuel 30 min) entre en concurrence avec « Réserver ma place gratuite » au moment de l'action. Volontaire (filet pour ceux qui ne veulent pas d'une session de groupe) ou parasite ? Option : masquer ou relabeler « Audit individuel » sur `/fr/atelier-audit-ia`. GEL.
- **Unifier les 4 navigations** (home 9 liens + « Discutons » ; SiteNav 6 liens + « Audit gratuit » ; about `about/page.tsx:152-157` Accueil/Blog/Chiffres clés/Contact + « Discutons » ; book sans nav) — change la navigation de tout le site ; à faire après le 02/12.
- **Home EN** : réécrire le positionnement (N14) — change l'identité EN.
- **Chips de catégorie** : vrais filtres ou tags simples (N11) — change la navigation du blog.
- **`/fr/atelier` → redirection** vers la page atelier (N10) — changement d'URL, risque nul.

### Waived

- `gradient-text` / `glow-shadow` sur les pages money (`tarifs:230,240`, `agentic-ready`, `pricing`, `consultant-ia-bordeaux`) : dégradé orange→or `.text-gradient-gold` (`globals.css:179`) dérivé du logo (points orange + or). Garde brand — pas passé au navigateur dans cet audit.
- Dégradé 10 % orange sur les cartes d'articles liés (`[slug]:163,176`) — teinte brand, discret.
- Stack système (`-apple-system…`), pas de web font : pas un tell ici, et CLS 0.

### Worth keeping

- Hero atelier : badge → H1 (2 lignes) → 2 CTA, **52 mots** dans le fold à 1280 comme à 375, CTA à 550–598 px sur mobile (pouce atteignable), aucune fioriture.
- FAQ atelier en `<details>` natifs avec marqueur ▸ (5 questions, `FAQPage` JSON-LD cohérent).
- Copie FR précise et chiffrée : 1 200 € HT, « devis livré en 3 semaines », 25 participants, BPI/Osez l'IA ; `Event` JSON-LD `2026-12-02T12:30:00+01:00`.
- Palette vert-noir + orange/or, une seule couleur d'action ; boutons 6.5:1.
- `:focus-visible` global 2 px orange : **tous les liens et boutons montrent un outline au clavier** (passage Tab mesuré).
- Formulaire contact home : labels visibles, honeypot, états succès/erreur en code ; blog : état vide prévu (`posts.length === 0`).
- `viewport` sans blocage de zoom ; `canonical` + `hreflang` + `mcp-actions.json` ; redirection 308 sur slash final.

### Not checked

- Performance mobile throttle (Lighthouse/CPU ×4) — non profilée ; identité du chunk 46 Ko (PostHog ?) non vérifiée.
- États loading / succès / erreur des formulaires — lus dans le code, **aucune soumission en prod** (lien visio promis « la veille », `api/atelier/route.ts` non sollicité).
- Rendu autofill / contrôles natifs avec `color-scheme: normal` (calculé) sur fond sombre — non observé.
- Message d'erreur newsletter en `absolute` dans une forme flex (`NewsletterCapture.tsx:71`) — chevauchement possible, non observé.
- Pages money FR (`tarifs`, `commerce-agentique`, `consultant-ia-bordeaux`, `agentic-ready`, `livre`, `financer-son-projet-ia`) et EN (`pricing`, `agentic-*`) : détecteur seul, pas de passage navigateur.
- Emoji dans `lib/dictionaries.ts` (⚡ 🚀 🏢 …) : non vus dans le DOM rendu sur home ; usage réel non vérifié.
- Parcours cal.com (`/fr/book` → `cal.com/expertsia-audit`, répond 200) et lecteur d'écran réel.
- iOS réel (zoom au focus des champs 15 px) — déduit de la taille de police, pas mesuré sur device.

---

## Top 10 (pour le résumé)

1. **C1 — Aucune navigation mobile** sur aucune page (`SiteNav.tsx:33`, `page.tsx:95`) ; à 375 px le header n'a que logo + CTA. GEL (SiteNav).
2. **N1 — `<html>` sans `lang`** sur `/fr/atelier-audit-ia` et toutes les routes hors `[locale]` (`app/layout.tsx`). axe serious. GEL — priorité après le 02/12.
3. **N2 — Formulaire atelier sans label visible** (placeholder + `aria-label`, 0 `<label>` ; `AtelierForm.tsx:60-76`). GEL.
4. **N3 — Contraste footer 4.23:1** (`#7a756d`, `SiteFooter.tsx:17,53`) sur atelier et toutes les pages SiteFooter ; fix `#8a857d`. GEL.
5. **N4 — À 768 px le CTA « Audit gratuit » est rogné de 16 px** sur la page atelier (`SiteNav.tsx:33`). GEL.
6. **N5 — Scroll horizontal sur home mobile** (blob de la section contact, `page.tsx:301-303` ; `scrollWidth` 488 à 375 px). Hors gel.
7. **N6 — Nav home FR hors écran sous 1191 px** (9 liens + EN + CTA, `page.tsx:95-115`). Hors gel.
8. **N7 — Nav et footer EN mènent vers des pages FR** (`SiteNav.tsx:15,17,18`, `SiteFooter.tsx:30-42`). GEL par fichier.
9. **N8 — Délai d'audit contredit** : atelier « 2 à 4 semaines » vs tarifs « rapport sous 1 semaine » (+ N9 « 48h » vs « 24h ouvrées »). GEL pour la ligne atelier.
10. **N10 — 404 par défaut sans issue** ; `/fr/atelier`, `/fr/atelier-ia`… → 404 nu. Déploy = GEL (nouveau fichier, risque nul).

## Plan proposé

- **Avant le 02/12 12:30 : ne rien déployer** (règle posée). Si un seul fix était validé : N1 (`lang`) — 2 fichiers de layout nouveaux, zéro changement visuel, vérifiable en preview.
- **02/12 après la session (même jour)** : N1, N2, N3, N4, N8, M2 (atelier) en un seul PR + capture avant/après à 375/768/1280.
- **Ensuite** : C1 (menu mobile, un composant `SiteNav` pour tout le site → règle N6 et les 4 navigations), N5, N7, N10, N9, N12, N11, puis Minor.

---

## Traitement (01/12/2026, branche `fix/unslop-expertsia`, non déployé)

Passe « treat » sur C1, N1, N3, N4, N5, N6, N7, N10. Tout est en local sur la branche ; **rien n'est poussé ni déployé** (gel jusqu'au 02/12 12h30). La page `/fr/atelier-audit-ia` (contenu, copy, `AtelierForm`) n'est pas touchée : elle hérite seulement des composants partagés `SiteNav`, `SiteFooter`, `Logo` et du layout `app/fr/layout.tsx`.

Mesures du 01/12/2026, `next build` + `next start` local, Chromium Playwright (375 / 768 / 1024 / 1280, plus 320 en contrôle). Script : `research/screens/unslop-after-2026-12-01/gate-playwright.py`, captures dans le même dossier (local, non commité).

| # | Statut | Ce qui a changé | Preuve après |
|---|--------|-----------------|--------------|
| C1 | Corrigé | Nouveau `components/MobileMenu.tsx` (bouton `aria-expanded`/`aria-controls`, panneau sous le header, Échap, clic extérieur, focus rendu au bouton, reset au passage en bureau) branché dans `SiteNav` (9 pages + blog) et dans la nav home FR/EN. | Mobile 320/375/768 : bouton 44×44 (89×44 avec libellé dès 640), panneau à 6 liens (7 sur home, avec « English version »), cible de lien 48 px ; ouverture clavier (Tab puis Entrée), fermeture par Échap, clic extérieur, clic sur un lien. Libellé « Menu » → « Fermer » (« Close » en EN). |
| N1 | Corrigé | Nouveaux `app/fr/layout.tsx` (`<html lang="fr">`) et `app/en/layout.tsx` (`<html lang="en">`). | `documentElement.lang` = `fr` sur `/fr/atelier-audit-ia`, `/fr/tarifs`, `/fr/*` ; `en` sur `/en/pricing`, `/en/*`. `[locale]` inchangé. |
| N3 | Corrigé | `#7a756d` → `#8a857d` sur le © et la ligne « Fondé par » de `SiteFooter`, et sur le footer home. | 5.28:1 sur `#0a0f0a` (home FR/EN, atelier, tarifs, pricing), contre 4.23:1 avant. |
| N4 | Corrigé | Rangée de liens de `SiteNav` en `lg:flex` + `whitespace-nowrap`, wordmark masqué sous 640 px. | À 768 : bord droit du CTA à 744 px (0 px rogné, `scrollWidth` 768 ; avant 784). À 1024 et 1280 : 6 liens sur une seule ligne, aucun chevauchement avec le CTA, sur les 8 pages `SiteNav`. |
| N5 | Corrigé | `overflow-hidden` sur la section `#contact` de la home. | `scrollWidth` = 320 / 375 / 768 / 1024 / 1280 sur home FR et EN (avant 488 à 375). |
| N6 | Corrigé | Nav home FR/EN réduite à 6 liens + pastille langue, `lg:flex gap-6 whitespace-nowrap`, `MobileMenu` sous 1024. | Home FR/EN : aucun débordement de 320 à 1280, CTA « Discutons » entièrement visible partout, 7 liens sur une ligne à 1024 et 1280. |
| N7 | Corrigé | `SiteNav`/`SiteFooter` : chemins stockés sans locale, préfixe `/${locale}` au rendu, `enHref` pour `/pricing` et `/en/agentic-commerce`, « Consultant IA Bordeaux » masqué en EN. | Sur `/en/pricing`, `/en/blog`, `/en/agentic-*` : tous les liens internes nav + footer en `/en/...` ; FR inchangé ; les 11 cibles répondent 200. |
| N10 | Corrigé | Nouveaux `components/NotFound.tsx` + `app/not-found.tsx` (404 aux couleurs du site : nav, « Erreur 404 », « Page introuvable », 4 liens de sortie, ligne EN, `noindex`, titre « Page introuvable · ExpertsIA ») ; redirection 308 `/fr/atelier` → `/fr/atelier-audit-ia`. | `/fr/atelier-ia`, `/xx/foo` : 404, `lang="fr"`, h1 « Page introuvable ». `/en/blog/unknown-slug` : 404, `lang` présent après hydratation. `/fr/atelier` : 308 → 200, h1 de la page atelier. |

Fichiers : `components/MobileMenu.tsx`, `components/NotFound.tsx`, `app/not-found.tsx`, `app/fr/layout.tsx`, `app/en/layout.tsx` (nouveaux) ; `components/SiteNav.tsx`, `components/SiteFooter.tsx` (réécrits), `components/Logo.tsx` (prop `wordmarkClass`, défaut inchangé), `app/[locale]/page.tsx` (nav, `#contact`, footer), `next.config.ts` (redirect).

Gates : `npx tsc --noEmit` 0 erreur ; `npm run lint` 46 problèmes (41 erreurs, 5 avertissements) contre 63 (57 / 6) sur `main`, 0 dans les fichiers créés ou modifiés ; `npm run build` OK (68 pages, `/_not-found` et `/fr/atelier-audit-ia` statiques) ; aucune suite de tests dans le dépôt (scripts : dev, build, start, lint). En navigateur : 16 routes à 375 et 1280, toutes 200, `lang` correct, aucun scroll horizontal, aucune erreur d'hydratation.

Re-review détecteur : 58 signaux avant, 58 après (`research/unslop-detector-before-2026-12-01.json`, `...-after-...`). Aucun signal du détecteur n'entrait dans cette passe (hover-scale du CTA, tracked-caps-label, status-dot, pulse : pages money, atelier, M3/M6/M8, gelés ou reportés) ; seules les lignes bougent. Captures avant : mesures de l'audit ci-dessus ; captures après : `research/screens/unslop-after-2026-12-01/`.

### Reporté (pas appliqué)

- GEL page atelier, après la session du 02/12 : N2 (labels visibles `AtelierForm`), M2 (`autocomplete`), N8 (délai de l'audit contredit entre atelier et tarifs).
- Ask first : unifier les 4 navigations (`about`, `livre`, `book`, `financer-son-projet-ia` gardent leur nav inline de 1 à 3 liens, sans menu mobile) ; CTA « Audit gratuit » du header sur la page atelier.
- Contenu : N9 (« 48h » vs « 24h ouvrées »), N14 (positionnement home EN), N15 (secteurs), M4 (filler « Conçu avec précision »), M5 (avatar dégradé).
- Structure et accès : N12 (balise `<main>`), N13 (soulignement des liens prose, contraste `book`), M1 (inputs 15 px), M3 (`prefers-reduced-motion`, pulse), M6 (translate au survol, halo), M7 (état ouvert/fermé de la FAQ home), M8 (libellés en capitales espacées), N11 (chips de catégorie du blog).
- Technique : 404 levée à l'exécution par une route dynamique (`[locale]/blog/[slug]`), Next 16 sert un shell `<html id="__next_error__">` sans `lang` dans le HTML brut (préexistant, corrigé après hydratation) ; piste `app/global-not-found.tsx` (expérimental), à tester après le 02/12. Deux erreurs lint préexistantes en `[locale]/page.tsx:402` (`<a>` → `<Link>`).
- Déploiement : push, PR et mise en prod après le 02/12 12h30.
