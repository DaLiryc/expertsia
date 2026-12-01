'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type MobileNavLink = {
  href: string;
  label: string;
};

type MobileMenuProps = {
  links: MobileNavLink[];
  openLabel: string;
  closeLabel: string;
  /** Visibilité du bouton et du panneau (ex. « lg:hidden » sur les pages dont la nav de bureau est en « lg:flex »). */
  className?: string;
};

// Doit rester aligné sur le breakpoint « lg » utilisé par className.
const DESKTOP_QUERY = '(min-width: 1024px)';

/**
 * Menu mobile : bouton « Menu » + panneau sous le header.
 * Le panneau est positionné par rapport au <nav> parent (position: sticky),
 * donc ce composant doit être rendu à l'intérieur de ce <nav>.
 */
export default function MobileMenu({ links, openLabel, closeLabel, className = '' }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Échap ferme le panneau et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  // Au passage en largeur bureau, le panneau disparaît (className) : on réinitialise l'état.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className={`${className} inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-[#2a3a2a]/60 px-0 text-sm font-medium text-[#f5f0e8] transition-colors hover:border-[#e07b39]/50 hover:text-[#e07b39] sm:px-3`}
      >
        {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
        <span className="hidden sm:inline">{open ? closeLabel.split(' ')[0] : 'Menu'}</span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className={`${className} absolute inset-x-0 top-full border-b border-[#1e2a1e]/60 bg-[#0a0f0a] px-6 pt-2 pb-4`}
      >
        <ul className="flex list-none flex-col">
          {links.map((link) => (
            <li key={link.href} className="border-b border-[#1e2a1e]/50 last:border-b-0">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center py-3 text-base text-[#d4cfc7] transition-colors hover:text-[#e07b39]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
