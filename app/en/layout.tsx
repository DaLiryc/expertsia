// Layout des pages EN hors segment [locale] (pricing, agentic commerce, agent-ready).
// Le layout racine ne rend pas <html> : sans ce fichier, Next l'insère sans attribut lang.
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
