# Ré-audit WebMCP / agentic-readiness — expertsia.dev

**Date:** 2026-12-17 · **Auditeur:** Hermes (cron jeudi WebMCP) · **Méthode:** fetch HTML brut sans JS (urllib, suit les redirects), checks mécaniques + sweep em dash étendu aux fichiers servis hors HTML. Comparé aux baselines du [2026-10-08](webmcp-audit-2026-10-08.md) au [2026-12-10](webmcp-audit-2026-12-10.md).

## Verdict: 9e re-check sans dérive WebMCP sur le live (14/14). MAIS drift de publication détecté: 3 commits validés restent LOCAUX, jamais poussés — dont le post « combien coûte un intranet » daté du 16 déc (inclus dans le build local, absent de GitHub, donc absent du sitemap et 404 en direct). Push bloqué en cron (policy: pas d'écriture remote sans approbation) → attend l'action de Cyril. Le sweep em dash a trouvé 1 violation servie hors HTML: le commentaire de public/robots.txt, corrigé localement le jour même (commit 7d7c5f6).

## Scorecard (même grille que les audits précédents)

| Pilier | 8 oct | 15 oct | 22 oct | 5 nov | 12 nov | 19 nov | 26 nov | 3 déc | 10 déc | 17 déc | Détail du re-check live |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Découverte | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | robots.txt 200: 10 crawlers IA explicites + catch-all `*` (inchangé), ligne Sitemap ✓. mcp-actions.json 200, v1.0, **6 actions** (request-ai-consultation, subscribe-newsletter, book-audit-call, request-site-teardown, request-site-snapshot x402 $0.25, register-atelier) — structure confirmée: method POST + url + api.endpoint + payment x402 sur l'action snapshot ✓. llms.txt 2 631 octets, lignes snapshot + teardown + atelier ✓. openapi.json 200 ✓. Sonde x402: POST sans paiement sur /api/teardown-snapshot → **402 "Payment required"** ✓ |
| Parsabilité | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 5/5 | 5/5 | 5/5 | 23 pages testées (3 [locale] + 15 money/brand + 5 blogposts), échantillon le plus large à ce jour. Toutes 200, h1×1, zéro noindex, SSR sans JS ✓. Sitemap 61 URLs (+1 depuis le 10 déc: creer-intranet-guide; +1 supplémentaire attendu après push du post combien-coute). Sweep em dash: **0 sur les 23 pages HTML** ✓, MAIS 1 violation servie hors HTML: commentaire `# AI crawlers — …` dans public/robots.txt → corrigé en `:` (7d7c5f6, local, partira au prochain push) |
| Capacités | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 16 occurrences `data-mcp-*` servies en SSR sur /, /fr, /en, identiques aux baselines ✓. Link rel servi sur les 23 pages ✓. Form atelier: `data-mcp-action="register-atelier"` (5 occurrences data-mcp) + honeypot **confirmé en source** (champ leurre `name="website"` caché tabIndex -1 aria-hidden — le mot « honeypot » n'apparaît pas dans le HTML servi, c'est le nom leurre qui est servi) + zéro CAPTCHA/Turnstile ✓. Event JSON-LD toujours absent (session passée) ✓ |

Total fenêtre d'audit: **14/14 = 100%** sur l'état live. Target 75%+ tenue.

## Le drift de publication — finding principal du jour

`git ls-remote origin main` = d0dad89 · HEAD local = 7d7c5f6. **3 commits locaux jamais poussés:**

1. `f699518` — post `combien-coute-intranet-assistant-ia-2026.mdx` (daté 2026-12-16, 71 lignes). Commité hier 09:38 par la session parallèle, jamais poussé → le post n'existe pas en prod, pas dans le sitemap (61 URLs au lieu de 62).
2. `7bd2629` — liens entrants vers ce post depuis combien-coute-agent-ia-entreprise + creer-intranet-guide (vérifié live: la page creer-guide ne porte pas encore le lien, conforme à l'état non poussé).
3. `7d7c5f6` — fix em dash robots.txt du jour.

**Gates passés sur le post avant constat de push** (je suis celui qui l'aurait publié):
- Humanizer detect scan `--fr`: **0 finding** (clean).
- Creative gate LAYER 1: **GATE_PASS**, 1 warning « no recognizable CTA » → **accepté** (canal blog; le CTA existe dans le fichier réel sous forme de lien markdown cal.com + tarifs, le script de gate ne le reconnaît pas comme CTA publicitaire).
- Creative gate LAYER 2 (canal: blogpost expertsia.dev FR): **SHIP 28/30** — Hook 5 (la fourchette 3 700-7 200 € HT dès la première ligne) | Clarity 5 (une idée: budget + remboursement; TL;DR prix) | Proof 5 (calcul complet 40 salariés × 30 min × 35 € → 36 400 €/an, payback 3,5 mois, chaque prix aligné sur la grille live) | CTA 4 (réservation 30 min + tarifs, non concurrents) | Brand 5 (vouvoiement strict, ton builder, prix réels uniquement, opinion assumée « projet arrêté au cadrage ») | Diff 4 (le format guide de coûts est courant, ce chiffrage ne l'est pas).
- Build gate: `npm run build` avec le post dans l'arbre → **compilation OK** (le MDX parse, les routes se génèrent).

**Action requise (Cyril ou session approuvée):** `cd ~/Dev_projects/expertsia && git push origin main` → publie les 3 commits d'un coup. Après deploy (~3 min): vérifier sitemap = 62 URLs, `/fr/blog/combien-coute-intranet-assistant-ia-2026` → 200 + grille propre, robots.txt servi sans em dash.

## Cross-check trychargeguard.com (même session) — 10e check consécutif, stable

- `/signup`: 15 occurrences `data-mcp-*` ✓ · `/chargeback-audit`: 11 ✓ · link rel servi ✓
- `/mcp-actions.json`: 200, version 1.0 ✓ · `/llms.txt`: 200 via -L ✓
- Blogpost wave 3 `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Zéro dérive: le chantier CG Phase 1 reste clos, rien à ré-implémenter.

## Blogposts WebMCP (chantier « blogpost ») — déjà couverts, pas de duplicata

- FR `/fr/blog/site-actionnable-agents-ia-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- EN `/en/blog/make-your-site-agent-actionable-webmcp-2026` → 200, h1×1, link rel, 0 em dash ✓
- CG `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Règle anti-cannibalisation du pipeline blog: aucun nouveau post écrit aujourd'hui. Le creative gate du jour a porté sur le post en attente de push (voir plus haut), pas sur un duplicata.

## Notes

- **Leçon 1 (périmètre du sweep):** le sweep U+2014 couvrait le HTML servi + les emails; robots.txt est servi, lu par les crawlers IA (audience wave 3), et portait un em dash depuis sa création. Extension de règle: sweep sur tout fichier servi statique (robots.txt, llms.txt, openapi.json), pas seulement les routes HTML.
- **Leçon 2 (détection honeypot):** chercher la chaîne « honeypot » dans le HTML servi est un faux négatif quand le champ leurre porte un nom anodin (`website`). Vérifier en source le nom du champ, puis tester sa présence servie. La page atelier était conforme depuis le départ.
- **Leçon 3 (drift de release):** un post commité mais non poussé est invisible de l'audit live ET du pipeline (personne ne le recherche). Le check `git ls-remote origin main` vs HEAD local entre dans la grille hebdo: 3 commits dormaient depuis hier 09:39.
- Dependabot: `npm audit --omit=dev` = **1 moderate restante** (les 3 high fermées par 541cd64, en baisse vs 4 le 10 déc). Alertes GitHub à re-vérifier côté dashboard.
- Phase 2 (API impérative) toujours gated sur l'adoption navigateur réelle, inchangée depuis le 8 oct.
- Échantillon du jour: 23 pages (18 le 10 déc).
- Ce doc est committé localement avec les 2 autres commits en attente de push (policy cron: écriture remote bloquée).
