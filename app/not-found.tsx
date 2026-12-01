import type { Metadata } from 'next';
import NotFound from '@/components/NotFound';

export const metadata: Metadata = {
  title: 'Page introuvable · ExpertsIA',
  description: "Cette page n'existe pas ou a été déplacée.",
};

// 404 global : URL sans route (ex. /fr/atelier-ia) et notFound() sans boundary de segment.
// Le layout racine ne rend pas <html> : ce fichier fournit <html lang="fr"> lui-même.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body>
        <NotFound bilingual />
      </body>
    </html>
  );
}
