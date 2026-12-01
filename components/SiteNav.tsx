import Link from 'next/link';
import Logo from './Logo';
import MobileMenu from './MobileMenu';

// Chemins sans préfixe de locale : la locale courante est ajoutée au rendu.
// enHref = chemin anglais quand il diffère du chemin français.
type NavLink = {
  href: string;
  labelFr: string;
  labelEn: string;
  enHref?: string;
};

const NAV_LINKS: NavLink[] = [
  { href: '/#approach', labelFr: 'Approche', labelEn: 'Approach' },
  { href: '/#services', labelFr: 'Services', labelEn: 'Services' },
  { href: '/blog', labelFr: 'Blog', labelEn: 'Blog' },
  { href: '/tarifs', labelFr: 'Tarifs', labelEn: 'Pricing', enHref: '/pricing' },
  { href: '/financer-son-projet-ia', labelFr: 'Financement IA', labelEn: 'Funding' },
  { href: '/commerce-agentique', labelFr: 'Commerce agentique', labelEn: 'Agentic commerce', enHref: '/agentic-commerce' },
];

// Sur téléphone, le mot-mark laisse la place au bouton Menu et au CTA.
const NAV_WORDMARK_CLASS = 'hidden text-xl font-bold sm:inline';

export default function SiteNav({ locale = 'fr' }: { locale?: string }) {
  const fr = locale === 'fr';
  const homeHref = fr ? '/fr' : '/en';
  const links = NAV_LINKS.map((l) => ({
    href: `/${locale}${fr ? l.href : (l.enHref ?? l.href)}`,
    label: fr ? l.labelFr : l.labelEn,
  }));

  return (
    <nav
      className="sticky top-0 z-50 border-b border-[#1e2a1e]/60 bg-[rgba(10,15,10,0.92)] backdrop-blur-[10px]"
      aria-label={fr ? 'Navigation principale' : 'Main navigation'}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4">
        <Link href={homeHref} className="flex items-center" aria-label={fr ? 'ExpertsIA · accueil' : 'ExpertsIA · home'}>
          <Logo wordmarkClass={NAV_WORDMARK_CLASS} />
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-sm text-[#b8b3ab] hover:text-[#e07b39] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <MobileMenu
            className="lg:hidden"
            links={links}
            openLabel={fr ? 'Ouvrir le menu' : 'Open menu'}
            closeLabel={fr ? 'Fermer le menu' : 'Close menu'}
          />
          <a
            href={`/${locale}/book`}
            className="whitespace-nowrap rounded-lg bg-[#e07b39] px-5 py-2 text-sm font-semibold text-[#0a0f0a] hover:-translate-y-0.5 transition-transform"
          >
            {fr ? 'Audit gratuit' : 'Free audit'}
          </a>
        </div>
      </div>
    </nav>
  );
}
