# Ré-audit WebMCP / agentic-readiness — expertsia.dev

**Date:** 2026-12-31 · **Auditeur:** Hermes (cron jeudi WebMCP) · **Méthode:** fetch HTML brut sans JS (urllib, suit les redirects), checks mécaniques + sweep em dash étendu aux fichiers servis hors HTML. **Échantillon du jour = sitemap complet dédupliqué (64 fetches / 64 pages uniques — fin des doublons de comptage signalés au 24 déc).** Comparé aux baselines du [2026-10-08](webmcp-audit-2026-10-08.md) au [2026-12-24](webmcp-audit-2026-12-24.md).

## Verdict: 11e re-check SANS dérive WebMCP — et la dette de push de 8 commits a été poussée entre le 24 et le 31 déc. Les 3 posts du 16/19/23 déc sont live, robots.txt est servi SANS em dash, le sitemap affiche exactement les 64 URLs prédites. Scorecard remonte à **14/14 = 100%**, première note parfaite de la série (la seule perte récurrente — les 0.5 Parsabilité du robots.txt — est guérie). Nouvelle dette recomposée à 3 commits (2 posts de la semaine, 404 live), même cause racine: push = action Cyril en cron.

## Scorecard (même grille que les audits précédents)

| Pilier | 8 oct | 15 oct | 22 oct | 5 nov | 12 nov | 19 nov | 26 nov | 3 déc | 10 déc | 17 déc | 24 déc | 31 déc | Détail du re-check live |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Découverte | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | robots.txt 200: 10 crawlers IA explicites + catch-all `*`, ligne Sitemap ✓, **0 em dash (le fix 7d7c5f6 est ENFIN servi)**. mcp-actions.json 200, v1.0, **6 actions** (request-ai-consultation, subscribe-newsletter, book-audit-call, request-site-teardown $4.90, request-site-snapshot $0.25, register-atelier) ✓. llms.txt 2 631 octets (identique), 2 APIs + atelier (avec note honeypot) + booking documentés, 0 em dash. openapi.json 200 ✓. Sondes x402: POST sans paiement sur /api/teardown → **402 + header payment** ✓ et /api/teardown-snapshot → **402** ✓ |
| Parsabilité | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 5/5 | 5/5 | 5/5 | 4.5/5 | **5/5** | **64/64 pages du sitemap**: 200, h1×1, zéro noindex, SSR sans JS ✓. Sweep em dash HTML: **0 sur les 64 pages** ✓. Fichiers servis hors HTML: robots.txt 0, llms.txt 0, mcp-actions.json 0 ✓ — plus aucune violation servie sur le site. Sitemap 64 URLs (exactement le compte prédit au 24 déc après push) |
| Capacités | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 16 occurrences `data-mcp-*` servies en SSR sur /fr, /en ET sur la racine `/` (301 → /en, même contenu instrumenté) ✓, 5 sur /fr/atelier-audit-ia ✓. Link rel servi sur les 64/64 pages ✓. Honeypot confirmé servi (champ leurre `name="website"`) sur /fr, /en (newsletter) + /fr/atelier-audit-ia ✓. 0 terme CAPTCHA/Turnstile sur toutes les pages à form ✓ |

Total fenêtre d'audit: **14/14 = 100%** sur l'état live (target 75%+ tenue, première note parfaite après 11 re-checks). Le retour à 5/5 Parsabilité est 100% l'effet du push du fix robots.txt, pas un changement du site.

## Finding principal: dette de push RESET (8 → 0) puis recomposée à 3

`git ls-remote origin main` = 4790bf9 (= le doc d'audit du 24 déc) · HEAD local = 2e410eb. Le push de la dette du 24 déc a bien eu lieu cette semaine. Livrées et vérifiées live aujourd'hui:

- `/fr/blog/combien-coute-intranet-assistant-ia-2026` → **200** (était 404 depuis le 16 déc)
- `/fr/blog/automatiser-taches-administratives-ia-pme-2026` → **200** (19 déc)
- `/fr/blog/assistant-ia-teams-sharepoint-2026` → **200** (23 déc)
- robots.txt servi **sans em dash** (fix 7d7c5f6 du 17 déc)
- sitemap = **64 URLs** (compte prédit au 24 déc, au centime près)

**Nouvelle dette (3 commits locaux jamais poussés):**

1. `f8ae68b` — post `financer-projet-ia-pme-2026.mdx` (26 déc) → **404 live vérifié ce jour**
2. `fbe5455` — liens entrants vers ce post
3. `2e410eb` — post `assistant-ia-artisan-2026.mdx` (30 déc) → **404 live vérifié ce jour**

**Gates des 2 posts en attente (re-vérifiés mécaniquement ce jour):** 0 em dash, 0 forme tu/ton/ta/tes, frontmatter complet (title/date/category/readingTime/locale fr/author) sur les 2. Après push: sitemap attendu = **66 URLs**, puis IndexNow sur les 2 URLs FR (aucune version EN).

**Action requise (Cyril ou session approuvée):** `cd ~/Dev_projects/expertsia && git push origin main` → publie 4 commits d'un coup (3 ci-dessus + le doc d'audit du jour).

## Cross-check trychargeguard.com (même session) — 12e check consécutif, stable

- `/signup`: 15 occurrences `data-mcp-*` ✓ · `/chargeback-audit`: 11 ✓ + honeypot servi ✓ · link rel servi ✓
- `/mcp-actions.json`: 200 ✓ v1.0, 2 actions (create-account, request-chargeback-audit), **0 em dash** (le fix f9b388c de la semaine est servi) ✓
- `/llms.txt` 200 ✓ 0 em dash · `/robots.txt` 200 ✓ 0 em dash
- Blogpost wave 3 `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Sonde x402 `/api/teardown` sans paiement → **402 "Payment required"** ✓
- Le repo CG a bougé cette semaine (8 commits: sitemap incluant les posts Supabase cron-blog, staleness guard du monitor, title chargeflow fees) — **aucune incidence WebMCP**, instrumentation inchangée. Chantier CG Phase 1 reste clos, 12e zéro dérive consécutif.

## Chantier « blogpost wave 3 » — déjà couvert, re-vérifié live, pas de duplicata

- FR `/fr/blog/site-actionnable-agents-ia-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- EN `/en/blog/make-your-site-agent-actionable-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- CG `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Les 3 angles de la demande d'origine (CG implémentation, EX audit, blogpost wave 3) restent tous en prod et vérifiés ce jour. Règle anti-cannibalisation du pipeline blog: aucun nouveau post écrit aujourd'hui, aucun creative gate déclenché (rien de nouveau à scorer).

## Notes

- **Clarification endpoint snapshot:** `request-site-snapshot` déclare `/api/teardown-snapshot` comme endpoint (champ `url` + `api.endpoint`), pas `/api/request-site-snapshot` — une sonde sur ce dernier path renvoie 404 HTML (route inexistante, attendu). Ce n'est PAS un gap: les deux actions payantes déclarent des endpoints réels et distincts (teardown → `/api/teardown` $4.90, snapshot → `/api/teardown-snapshot` $0.25), tous deux sondés 402 aujourd'hui. Toute future grille d'audit doit sonder les endpoints déclarés dans le JSON, pas des paths devinés depuis les ids.
- **Échantillon:** couverture 100% du sitemap (64/64) cette passe, dédup effectué — le comptage double signalé au 24 déc est corrigé.
- **Dependabot:** non re-scané cette passe (npm audit hors périmètre du check urllib; état au 17 déc: 1 moderate restante, 3 high fermées par 541cd64).
- Phase 2 (API impérative) toujours gated sur l'adoption navigateur réelle, inchangée depuis le 8 oct.
- Ce doc est committé localement (policy cron: écriture remote bloquée) → il rejoindra la liste des commits à pousser.
