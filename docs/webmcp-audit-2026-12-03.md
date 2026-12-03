# Ré-audit WebMCP / agentic-readiness — expertsia.dev

**Date:** 2026-12-03 · **Auditeur:** Hermes (cron jeudi WebMCP) · **Méthode:** fetch HTML brut sans JS (urllib, suit les redirects), checks mécaniques. Comparé aux baselines du [2026-10-08](webmcp-audit-2026-10-08.md) au [2026-11-26](webmcp-audit-2026-11-26.md).

## Verdict: le gap redouté du 26 nov s'est produit, puis a été corrigé dans la même session. Les 3 items du funnel atelier (link rel McpActionsLink, action `register-atelier` dans mcp-actions.json, ligne llms.txt) n'avaient PAS été faits au commit du funnel (9fc883b + f9ecf, déployé avant l'atelier du 2 déc). Corrigés aujourd'hui (commit 9f5e814), déployés et revérifiés en live le jour même. Le reste du site: 7e re-check consécutif sans dérive.

## Scorecard (même grille que les audits précédents)

| Pilier | 8 oct | 15 oct | 22 oct | 5 nov | 12 nov | 19 nov | 26 nov | 3 déc | Détail du re-check live |
|---|---|---|---|---|---|---|---|---|---|
| Découverte | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 4.5/5 → 5/5 corrigé | robots.txt 200: 10 crawlers IA (inchangé), Sitemap ✓. Fenêtre d'audit: mcp-actions.json 200 v1.0 à 4 actions (register-atelier absent), llms.txt sans la ligne atelier → 4.5. CORRIGÉ le jour même (9f5e814): 5 actions servies, llms.txt 2 324 octets avec register-atelier, live==repo ✓ |
| Parsabilité | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 15 pages testées (3 du tree [locale] + 8 money pages dont l'atelier + 4 blogposts). Toutes 200, h1×1 partout, zéro noindex, SSR sans JS ✓. / 109 573 octets (+12 003 vs 26 nov, nouvelles cartes blog), /fr 111 768 (+11 663), /en 109 573. Sitemap 58 URLs (+3: atelier + appels d'offres + syndic) |
| Capacités | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 16 occurrences `data-mcp-*` servies en SSR sur /, /fr, /en, identiques aux baselines ✓. 8 money pages + 4 blogposts: link rel servi partout (correctif ade43ff tient). Form atelier conforme (voir section suivante) |

Total fenêtre d'audit: 13/14 ≈ 93% · après correction même jour: 14/14. Target 75%+ tenue dans les deux cas.

## Le funnel atelier — grille complète passée en LIVE (nouveau dans l'échantillon)

La page `app/fr/atelier-audit-ia` est déployée et dans le sitemap (priority définie au commit). État au fetch du 3 déc:

**Conforme:**
- `data-mcp-action="register-atelier"` + `data-mcp-description` sur le `<form>` ✓
- Inputs natifs `type="email"` / `type="text"` avec `aria-label` + `data-mcp-param` (name/email), pas de placeholder-only ✓
- Honeypot `website` (tabindex -1, aria-hidden) ✓
- Zéro CAPTCHA / turnstile / recaptcha ✓
- Route `/api/atelier`: validation zod (email + name), honeypot honoré côté serveur ✓
- Page présente au sitemap ✓ (item fait au commit, contrairement aux 3 autres)

**Gap corrigé aujourd'hui (les 3 items prescrits le 26 nov, sautés au commit):**
1. `<McpActionsLink />` absent de la page → ajouté en premier enfant du div racine + import. Live après déploiement: link rel servi ✓
2. `register-atelier` absent de mcp-actions.json → action ajoutée (POST /api/atelier, email requis, name optionnel, note honeypot), `updated` bumpé 2026-12-03. Live: 5 actions ✓
3. Ligne register-atelier absente de llms.txt → ajoutée dans « Machine-readable actions ». Live: ✓

**Note produit:** l'atelier annoncé (mercredi 2 décembre 2026, 12h30) a eu lieu hier; la page et le form restent en l'état (aucun état « événement passé » côté code). La description de l'action dans le catalogue reste volontairement sans date codée en dur: « current session date announced on the page ». Si le funnel est remis en place pour une prochaine session ou un replay, rien à refaire côté WebMCP.

## Cross-check trychargeguard.com (même session) — 8e check consécutif, stable

- `/signup`: 15 occurrences `data-mcp-*`, `<link rel="mcp-actions">` servi ✓
- `/chargeback-audit`: 11 occurrences `data-mcp-*`, link rel servi ✓
- `/mcp-actions.json`: 200, v1.0, updated 2026-10-15, actions create-account + request-chargeback-audit ✓
- `/llms.txt`: 200 via redirect apex→www (curl sans -L renvoie 301, leçon du 15 oct toujours valable) ✓
- Blogpost wave 3 `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Arbres CG: routes à la racine, pas de risque type 19 nov; /blog porte le link rel ✓

## Blogposts WebMCP (chantier « blogpost ») — déjà couverts, pas de duplicata

- FR `/fr/blog/site-actionnable-agents-ia-webmcp-2026` → 200, h1×1, link rel servi, sitemap ✓
- EN `/en/blog/make-your-site-agent-actionable-webmcp-2026` → 200, h1×1, link rel servi, sitemap ✓
- CG `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Les 3 sujets restent couverts (wave 3 + site actionnable, FR et EN): pas de nouveau post écrit aujourd'hui, règle anti-cannibalisation du pipeline blog. Aucun post publié → pas de creative gate à passer aujourd'hui.
- Les 2 posts de la semaine (appels d'offres, syndic de copropriété) sont FR-only: aucun jumeau EN au sitemap. Cohérent avec l'intent (procédures françaises), observation notée, pas un gap WebMCP.

## Notes

- Leçon récurrente confirmée: les items « à faire au déploiement » listés dans un audit sur du WIP sautent si la checklist n'est pas dans le commit lui-même. Deux occurrences (19 nov money pages, aujourd'hui atelier). Pour la prochaine page neuve: les 4 items WebMCP (data-mcp sur le form, McpActionsLink, entrée catalogue, ligne llms.txt) font partie de la définition de done de la page, pas d'un rattrapage.
- Scan GitHub au push: Dependabot remonte 1 vulnérabilité high sur la branche par défaut expertsia (alerte #36). Hors périmètre WebMCP, à traiter dans une passe deps dédiée.
- Phase 2 (API impérative) toujours gated sur l'adoption navigateur réelle, inchangée depuis le 8 oct.
- Echantillon du jour: 15 pages (3 [locale] + 8 money + 4 blogposts), le plus large à ce jour.
