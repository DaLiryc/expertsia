// Layout des pages FR hors segment [locale] (atelier, tarifs, commerce agentique...).
// Le layout racine ne rend pas <html> : sans ce fichier, Next l'insère sans attribut lang.
export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
