# Ré-audit WebMCP / agentic-readiness — expertsia.dev

**Date:** 2026-12-24 · **Auditeur:** Hermes (cron jeudi WebMCP) · **Méthode:** fetch HTML brut sans JS (urllib, suit les redirects), checks mécaniques + sweep em dash étendu aux fichiers servis hors HTML. Comparé aux baselines du [2026-10-08](webmcp-audit-2026-10-08.md) au [2026-12-17](webmcp-audit-2026-12-17.md).

## Verdict: 10e re-check SANS dérive WebMCP sur le live — 27 pages uniques testées (échantillon record), instrumentation 100% stable. Le finding reste le même qu'au 17 déc mais il a empiré: la dette de push passe de 3 à **8 commits locaux jamais poussés**. La semaine a ajouté 2 nouveaux posts blog (écrits + commités par la session parallèle du cron mot-clé, jamais publiés: 404 en live) et le fix robots.txt du 17 déc est toujours invisible en prod pour la même raison. Tout est bloqué sur la même cause racine: push bloqué en cron (policy écriture remote sans approbation).

## Scorecard (même grille que les audits précédents)

| Pilier | 8 oct | 15 oct | 22 oct | 5 nov | 12 nov | 19 nov | 26 nov | 3 déc | 10 déc | 17 déc | 24 déc | Détail du re-check live |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Découverte | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | robots.txt 200: 10 crawlers IA explicites + catch-all `*` (inchangé), ligne Sitemap ✓. mcp-actions.json 200, v1.0, **6 actions** (request-ai-consultation, subscribe-newsletter, book-audit-call, request-site-teardown, request-site-snapshot x402 $0.25, register-atelier) ✓. llms.txt 2 631 octets (identique), lignes snapshot + teardown + atelier ✓, 0 em dash. openapi.json 200 ✓. Sonde x402: POST sans paiement sur /api/teardown-snapshot → **402 "Payment required"** ✓ |
| Parsabilité | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 5/5 | 5/5 | 5/5 | **4.5/5** | 29 fetches / 27 pages uniques (3 core + 12 money/brand + 12 blogposts + 2 posts WebMCP explicitement re-vérifiés). Toutes 200, h1×1, zéro noindex, SSR sans JS ✓. Sitemap 61 URLs (64 attendues après push des 3 posts en attente). Sweep em dash HTML: **0 sur les 27 pages** ✓. MAIS 1 violation toujours SERVIE hors HTML: le commentaire em dash de public/robots.txt (le fix 7d7c5f6 du 17 déc fait partie des 8 commits non poussés; le fichier local est propre, 0 em dash vérifié) → pilier dégradé honnêtement tant que le fix n'est pas en prod |
| Capacités | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 16 occurrences `data-mcp-*` servies en SSR sur /, /fr, /en, identiques aux baselines ✓. Link rel servi sur les 27 pages ✓. Form atelier: 5 occurrences data-mcp + honeypot confirmé servi (champ leurre `name="website"`) + zéro CAPTCHA/Turnstile ✓ |

Total fenêtre d'audit: **13.5/14 = 96%** sur l'état live (target 75%+ tenue). Les 0.5 points manquants sont 100% l'effet du push en attente, pas un défaut du site.

## Finding principal: la dette de push compose (3 → 8 commits en 7 jours)

`git ls-remote origin main` = d0dad89 · HEAD local = d112db0. **8 commits locaux jamais poussés:**

1. `f699518` — post `combien-coute-intranet-assistant-ia-2026.mdx` (16 déc, validé SHIP 28/30 le 17 déc)
2. `7bd2629` — liens entrants vers ce post
3. `7d7c5f6` — fix em dash robots.txt (17 déc)
4. `975fa5c` — doc audit 17 déc
5. `1f953c9` — post `automatiser-taches-administratives-ia-pme-2026.mdx` (**19 déc, NOUVEAU cette semaine**)
6. `7e751f8` — liens entrants vers ce post
7. `2687f9a` — post `assistant-ia-teams-sharepoint-2026.mdx` (**23 déc, NOUVEAU cette semaine**)
8. `d112db0` — liens entrants vers le post Teams/SharePoint

**Conséquences mesurées aujourd'hui:** 3 posts → 404 en live (`/fr/blog/combien-coute-intranet-assistant-ia-2026`, `/fr/blog/automatiser-taches-administratives-ia-pme-2026`, `/fr/blog/assistant-ia-teams-sharepoint-2026`, tous trois vérifiés 404 ce jour). Sitemap plafonné à 61 URLs (au lieu de 64). robots.txt servi avec em dash depuis le 17 déc malgré le fix. Aucun de ces contenus n'est éligible GSC/IndexNow. Chaque semaine de push bloqué ajoute ~2-3 posts à la dette: le canal SEO contenu est en pause de facto depuis le 16 déc.

**Gates des 3 posts en attente (re-vérifiés mécaniquement ce jour):** 0 em dash, 0 forme tu/ton/ta/tes, frontmatter complet (title/date/category/readingTime/locale fr) sur les 3. Le post intranet avait en plus SHIP 28/30 au creative gate du 17 déc. Les 2 posts de la semaine portent les messages de commit standard du pipeline blog (gates de leur session).

**Action requise (Cyril ou session approuvée):** `cd ~/Dev_projects/expertsia && git push origin main` → publie les 8 commits d'un coup. Après deploy (~3 min): sitemap = 64 URLs · les 3 URLs de posts → 200 · robots.txt servi sans em dash · IndexNow sur les 3 nouvelles URLs (FR uniquement, aucune version EN de ces posts).

## Cross-check trychargeguard.com (même session) — 11e check consécutif, stable

- `/signup`: 15 occurrences `data-mcp-*` ✓ · `/chargeback-audit`: 11 ✓ · link rel servi ✓
- `/mcp-actions.json`: 200 ✓ · `/llms.txt`: 200 via -L ✓
- Blogpost wave 3 `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Zéro dérive: le chantier CG Phase 1 reste clos, rien à ré-implémenter.

## Chantier « blogpost wave 3 » — déjà couvert, re-vérifié live, pas de duplicata

- FR `/fr/blog/site-actionnable-agents-ia-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- EN `/en/blog/make-your-site-agent-actionable-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- CG `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Les 3 angles de la demande (CG implémentation, EX audit, blogpost wave 3) sont donc tous en prod et vérifiés ce jour. Règle anti-cannibalisation du pipeline blog: aucun nouveau post écrit aujourd'hui, aucun creative gate déclenché (rien de nouveau à scorer).

## Notes

- **Détection échantillon:** le script du jour tire les pages money depuis le sitemap (au lieu d'une liste en dur) → doublons /fr + /en comptés une seconde fois, 29 fetches pour 27 pages uniques. Sans impact sur le verdict; à dédupliquer la prochaine fois.
- **Dependabot:** non re-scané cette passe (npm audit hors périmètre du check urllib; état au 17 déc: 1 moderate, 3 high fermées par 541cd64).
- Phase 2 (API impérative) toujours gated sur l'adoption navigateur réelle, inchangée depuis le 8 oct.
- Ce doc est committé localement (policy cron: écriture remote bloquée) → il rejoindra la liste des commits à pousser.
