import Link from 'next/link';

// Chemins sans préfixe de locale : la locale courante est ajoutée au rendu.
// enHref = chemin anglais quand il diffère du chemin français ; enHref: null = page FR seulement.
type FooterLink = {
  href: string;
  labelFr: string;
  labelEn?: string;
  enHref?: string | null;
};

const SERVICE_LINKS: FooterLink[] = [
  { href: '/tarifs', labelFr: 'Tarifs', labelEn: 'Pricing', enHref: '/pricing' },
  { href: '/consultant-ia-bordeaux', labelFr: 'Consultant IA Bordeaux', enHref: null },
  { href: '/financer-son-projet-ia', labelFr: 'Financer son projet IA', labelEn: 'Funding' },
  { href: '/commerce-agentique', labelFr: 'Commerce agentique', labelEn: 'Agentic commerce', enHref: '/agentic-commerce' },
  { href: '/livre', labelFr: 'Notre livre', labelEn: 'Our book' },
];

const EXPLORE_LINKS: FooterLink[] = [
  { href: '/blog', labelFr: 'Blog', labelEn: 'Blog' },
  { href: '/about', labelFr: 'À propos', labelEn: 'About' },
  { href: '/book', labelFr: 'Audit gratuit', labelEn: 'Free audit' },
];

const FOOTER_LINK_CLASS = 'text-[#b8b3ab] hover:text-[#e07b39] transition-colors';

export default function SiteFooter({ locale = 'fr' }: { locale?: string }) {
  const fr = locale === 'fr';
  const localize = (link: FooterLink) => (fr ? link.href : (link.enHref ?? link.href));
  const visible = (link: FooterLink) => fr || link.enHref !== null;
  const services = SERVICE_LINKS.filter(visible);
  const explore = EXPLORE_LINKS.filter(visible);

  return (
    <footer className="border-t border-[#1e2a1e]/60 bg-[#0a0f0a]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1fr_auto]">
        <div className="max-w-md">
          <p className="text-[#f5f0e8] font-bold text-lg">
            Experts<span className="text-[#e07b39]">IA</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#b8b3ab]">
            {fr
              ? "Conseil IA pour PME et ETI. Audit, automatisation de processus, agents IA et formation. Basés à Bordeaux, interventions dans toute la France."
              : 'AI consulting for SMBs. Audits, process automation, AI agents and training. Based in Bordeaux, working across France.'}
          </p>
          <p className="mt-4 text-xs text-[#8a857d]">
            {fr
              ? 'Fondé par Cyril Marchand · Auteur de « L\'IA pour Commerçants et Artisans »'
              : 'Founded by Cyril Marchand · Author of the AI book for shop owners'}
          </p>
        </div>
        <div className="flex gap-14">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f0e8]">
              {fr ? 'Services' : 'Services'}
            </h3>
            <ul className="flex list-none flex-col gap-3 text-sm">
              {services.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${localize(link)}`} className={FOOTER_LINK_CLASS}>
                    {fr ? link.labelFr : link.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f5f0e8]">
              {fr ? 'Explorer' : 'Explore'}
            </h3>
            <ul className="flex list-none flex-col gap-3 text-sm">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${localize(link)}`} className={FOOTER_LINK_CLASS}>
                    {fr ? link.labelFr : link.labelEn}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://www.linkedin.com/in/marchandcyril/" className={FOOTER_LINK_CLASS} rel="me noopener">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1e2a1e]/50 py-5 text-center text-xs text-[#8a857d]">
        © {new Date().getFullYear()} ExpertsIA · Bordeaux, France
      </div>
    </footer>
  );
}
