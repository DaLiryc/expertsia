import Link from 'next/link';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

const EXIT_LINK_CLASS =
  'inline-flex min-h-11 items-center text-[#b8b3ab] transition-colors hover:text-[#e07b39]';

// Page 404 en français (locale par défaut du site).
// bilingual = true ajoute une issue vers la version anglaise, pour les URL sans locale.
export default function NotFound({ bilingual = false }: { bilingual?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0f0a] text-[#f5f0e8]">
      <SiteNav locale="fr" />
      <main className="mx-auto w-full max-w-2xl px-6 py-20">
        <p className="text-sm font-medium text-[#e07b39]">Erreur 404</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Page introuvable</h1>
        <p className="mt-4 text-lg text-[#b8b3ab]">Cette page n&rsquo;existe pas ou a été déplacée.</p>
        <ul className="mt-8 flex list-none flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li>
            <Link href="/fr" className="inline-flex min-h-11 items-center font-semibold text-[#e07b39] underline underline-offset-4">
              Retour à l&rsquo;accueil
            </Link>
          </li>
          <li><Link href="/fr/blog" className={EXIT_LINK_CLASS}>Blog</Link></li>
          <li><Link href="/fr/tarifs" className={EXIT_LINK_CLASS}>Tarifs</Link></li>
          <li><Link href="/fr/book" className={EXIT_LINK_CLASS}>Audit gratuit</Link></li>
          <li><Link href="/fr/#contact" className={EXIT_LINK_CLASS}>Contact</Link></li>
        </ul>
        {bilingual && (
          <p className="mt-10 border-t border-[#1e2a1e]/60 pt-6 text-sm text-[#b8b3ab]">
            This page does not exist.{' '}
            <Link href="/en" className="text-[#e07b39] underline underline-offset-4">
              Back to the English site
            </Link>
            .
          </p>
        )}
      </main>
      <SiteFooter locale="fr" />
    </div>
  );
}
