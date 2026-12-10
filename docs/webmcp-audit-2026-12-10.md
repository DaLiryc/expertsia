# Ré-audit WebMCP / agentic-readiness — expertsia.dev

**Date:** 2026-12-10 · **Auditeur:** Hermes (cron jeudi WebMCP) · **Méthode:** fetch HTML brut sans JS (urllib, suit les redirects), checks mécaniques + sweep em dash sur le HTML servi. Comparé aux baselines du [2026-10-08](webmcp-audit-2026-10-08.md) au [2026-12-03](webmcp-audit-2026-12-03.md).

## Verdict: 8e re-check sans dérive WebMCP, MAIS le sweep em dash étendu a trouvé des violations servies. Corrigées le jour même (commit f8e734b), déployées et revérifiées live: 0 em dash sur les 8 routes contrôlées. Le chantier CG reste clos (9e check stable) et le chantier blogpost reste couvert (aucun duplicata).

## Scorecard (même grille que les audits précédents)

| Pilier | 8 oct | 15 oct | 22 oct | 5 nov | 12 nov | 19 nov | 26 nov | 3 déc | 10 déc | Détail du re-check live |
|---|---|---|---|---|---|---|---|---|---|---|
| Découverte | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | robots.txt 200: 10 crawlers IA explicites (inchangé), ligne Sitemap ✓. mcp-actions.json 200, v1.0, updated 2026-12-04, **6 actions** (nouveauté: `request-site-snapshot` x402 $0.25, teardown prix corrigé $4.90, atelier rewordé en waitlist). llms.txt 2 631 octets avec les lignes snapshot + teardown + atelier ✓. openapi.json 200 (nouveau, référencé dans les notes de l'action snapshot) ✓. Sonde x402: POST sans paiement sur /api/teardown-snapshot → **402 "Payment required"**, conforme à la doc de l'action ✓ |
| Parsabilité | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 | 4.5/5 → 5/5 corrigé | 4.5/5 → 5/5 corrigé | 18 pages testées (3 [locale] + 9 money + 6 blogposts), le plus large échantillon à ce jour. Toutes 200, h1×1 partout, zéro noindex, SSR sans JS ✓. Sitemap 60 URLs (+2 depuis le 3 déc: notaire + ressources humaines). MAIS sweep em dash: 6 occurrences servies sur /fr/consultant-ia-bordeaux (3 chaînes de titre legacy) + violations servies hors échantillon sur /fr/about, /en/about, /fr/livre, /en/livre, /fr/book, /en/book + 2 signatures email newsletter → CORRIGÉ le jour même (f8e734b), live revérifié: 0 em dash sur 8 routes |
| Capacités | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 16 occurrences `data-mcp-*` servies en SSR sur /, /fr, /en, identiques aux baselines ✓. Link rel servi sur les 18 pages de l'échantillon ✓. Form atelier: `data-mcp-action="register-atelier"` + honeypot + zéro CAPTCHA toujours servis après le switch waitlist (5 occurrences data-mcp) ✓. Event JSON-LD supprimé proprement de la page atelier (la session du 2 déc est passée; le balisage Event avec billetterie ouverte envoyait un signal faux) ✓ |

Total fenêtre d'audit: 13/14 ≈ 93% · après correction même jour: 14/14. Target 75%+ tenue dans les deux cas.

## Le sweep em dash — violation type trouvée hors des échantillons précédents

Le re-check 10 déc a ajouté un sweep du caractère U+2014 sur le HTML servi (règle maison: zéro em dash sur tout contenu publié). Résultat avant correction:

- `/fr/consultant-ia-bordeaux`: 6 occurrences servies, source = 3 chaînes de titre `Consultant IA à Bordeaux — PME et ETI | ExpertsIA` (metadata + openGraph + twitter). C'était le pattern « titre legacy » toléré jusqu'à modification; la page a été touchée cette semaine (passage unslop + liens contextuels), l'exemption n'avait plus lieu d'être.
- `/fr/about` + `/en/about`: 4 chaînes servies (2 lignes de table « Bordeaux, France — … », h3 « Cyril Marchand — fondateur », bio EN). La page avait reçu un « humanizer pass » (commit 4b1382e) qui a manqué ces chaînes.
- `/fr/livre` + `/en/livre` + `/fr/book` + `/en/book`: titre EN du livre avec em dash + sous-titre de carte EN + 2 libellés de bouton CTA.
- Templates email de confirmation newsletter (`app/api/newsletter/route.ts`): 2 lignes de signature FR/EN. Copie outbound, périmètre humanizer.

Corrections (commit f8e734b, 5 fichiers, 12 lignes): séparateurs de titres et libellés passés en `·` (convention atelier), prose réécrite sans dash (« … his own operations. Then he turned… »). Code comments et chaînes internes (lib/teardown, prompts LLM, commentaires JSX) non touchés: jamais servis.

Vérification live post-déploiement: 8 routes fetchées (consultant, about FR/EN, livre FR/EN, book FR/EN, home) → toutes 200, em dash = 0, nouvelles chaînes présentes dans le HTML servi.

## Cross-check trychargeguard.com (même session) — 9e check consécutif, stable

- `/signup`: 15 occurrences `data-mcp-*`, `<link rel="mcp-actions">` servi ✓
- `/chargeback-audit`: 11 occurrences `data-mcp-*`, link rel servi ✓
- `/mcp-actions.json`: 200 ✓ · `/llms.txt`: 200 via redirect apex→www (curler avec -L) ✓
- Blogpost wave 3 `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Zéro dérive: le chantier CG Phase 1 reste clos, rien à ré-implémenter.

## Blogposts WebMCP (chantier « blogpost ») — déjà couverts, pas de duplicata

- FR `/fr/blog/site-actionnable-agents-ia-webmcp-2026` → 200, h1×1, link rel servi, sitemap ✓
- EN `/en/blog/make-your-site-agent-actionable-webmcp-2026` → 200, h1×1, link rel servi, sitemap ✓
- CG `/blog/webmcp-let-ai-agents-complete-tasks-2026` → 200 ✓
- Les 2 nouveaux posts de la semaine (notaire 30c941e, ressources humaines eaaf1cc) sont dans le sitemap et propres (h1×1, link rel, 0 em dash servi) ✓
- Règle anti-cannibalisation du pipeline blog: aucun nouveau post écrit aujourd'hui. Aucun post publié → pas de creative gate à passer aujourd'hui.

## Notes

- **Leçon process (3e itération du même genre):** les audits précédents n'échantillonnaient jamais about/livre/book, et les templates email des routes API n'avaient jamais été sweepés. Un audit de contenu servi doit balayer le HTML rendu de routes qui tournent à chaque passe (échantillon tournant) + les surfaces outbound (emails), pas seulement les pages WebMCP. Le sweep est maintenant dans le script d'audit standard.
- Le passage « unslop » du 4 déc (71 → 0 findings) avait un périmètre différent (findings unslop, pas sweep em dash servi): aucun conflit avec son résultat, mais ses critères ne couvraient pas ces chaînes.
- **Dependabot: 4 vulnérabilités (3 high, 1 moderate) sur la branche par défaut**, en hausse vs 1 le 3 déc (alerte #36). Passe deps dédiée à prévoir, hors périmètre WebMCP.
- Phase 2 (API impérative) toujours gated sur l'adoption navigateur réelle, inchangée depuis le 8 oct.
- Échantillon du jour: 18 pages, le plus large à ce jour (15 le 3 déc).
