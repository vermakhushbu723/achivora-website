import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Mail, Phone } from '@/components/ColorIcon';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { MEGA_MENUS, NAV_LINKS, type MegaMenu } from '@/constants/megaMenu';
import { SITE } from '@/constants/site';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

/** One-line pitch shown in the intro column of each dropdown panel. */
const MENU_INTRO: Record<string, string> = {
  Services: 'Websites, mobile apps, AI and custom software, designed, built and supported by one in-house team.',
  Industries: 'Software shaped around how your industry actually works, from first sketch to scale.',
};

/** Utility links in the slim strip above the main bar. */
const UTILITY_LINKS = [
  { label: 'Careers', path: '/career' },
  { label: 'Locations', path: '/locations' },
  { label: 'FAQ', path: '/faq' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  const navigate = useNavigate();
  const currentPath = useRouterState().location.pathname;

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setMobileSection(null);
  }, [currentPath]);

  // Close the panel on Escape, for keyboard users.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenMenu(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // The bar picks up a shadow once the page moves under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A click outside the header dismisses an open dropdown.
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [openMenu]);

  const go = (path: string) => {
    navigate({ to: path });
    setMobileOpen(false);
    setOpenMenu(null);
  };

  /* Dropdowns open on click, not hover: a pointer crossing the bar should
     never take over the screen. */
  const toggleMenu = (label: string) =>
    setOpenMenu((current) => (current === label ? null : label));

  const isActive = (path: string) =>
    currentPath === path || currentPath.startsWith(`${path}/`);
  const menuActive = (menu: MegaMenu) =>
    menu.columns.some((c) => c.path && isActive(c.path)) || isActive(menu.path);

  // Dark, bold labels with a brand underline that draws in on hover and
  // stays put on the active page.
  const linkClass = (active: boolean) =>
    `relative h-full px-3 inline-flex items-center gap-1 text-[15px] font-semibold transition-colors duration-150
     after:absolute after:left-3 after:right-3 after:bottom-0 after:h-[3px] after:rounded-t after:bg-primary
     after:origin-left after:transition-transform after:duration-300 ${
       active
         ? 'text-primary after:scale-x-100'
         : 'text-text-main hover:text-primary after:scale-x-0 hover:after:scale-x-100'
     }`;

  const mobileLinkClass = (active: boolean) =>
    `w-full flex items-center justify-between text-left px-3 py-2.5 rounded-lg text-[15px] font-semibold transition-colors ${
      active ? 'text-primary bg-job-tag-bg' : 'text-text-main hover:text-primary hover:bg-job-tag-bg'
    }`;

  return (
    <header ref={navRef} className="sticky top-0 z-50">
      {/* ── Utility strip ── */}
      <div className="hidden lg:block bg-[rgb(var(--c-band-dark))] text-white/85 text-[13px]">
        <div className="max-w-7xl mx-auto px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a href={SITE.phoneAltHref} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              Call / WhatsApp {SITE.phoneAlt}
            </a>
            <a href={SITE.emailHref} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              {SITE.email}
            </a>
          </div>
          <div className="flex items-center gap-5 font-medium">
            {UTILITY_LINKS.map((link) => (
              <button key={link.path} onClick={() => go(link.path)} className="hover:text-white transition-colors">
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main bar ── */}
      <div
        className={`bg-surface/95 backdrop-blur-md border-b border-border transition-shadow duration-300 ${
          scrolled || openMenu ? 'shadow-[0_6px_24px_-12px_rgba(16,24,40,0.25)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
            <button onClick={() => go('/')} className="group" aria-label="Achivora home">
              <Logo markClassName="h-9 lg:h-11 group-hover:scale-105 transition-transform" />
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-stretch h-full">
              <button onClick={() => go('/')} className={linkClass(currentPath === '/')}>
                Home
              </button>

              {MEGA_MENUS.map((menu) => (
                <button
                  key={menu.label}
                  onClick={() => toggleMenu(menu.label)}
                  className={linkClass(menuActive(menu) || openMenu === menu.label)}
                  aria-expanded={openMenu === menu.label}
                  aria-haspopup="true"
                >
                  {menu.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openMenu === menu.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ))}

              {NAV_LINKS.map((link) => (
                <button key={link.path} onClick={() => go(link.path)} className={linkClass(isActive(link.path))}>
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />
              <span className="w-px h-6 bg-border" />
              <button onClick={() => go('/contact')} className="btn-primary px-4 py-2 group">
                Get a Quote
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                className="p-2 rounded-lg text-text-main hover:bg-bg-soft transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Dropdown panels ── */}
        {MEGA_MENUS.map((menu) => (
          <div
            key={menu.label}
            className={`hidden lg:block absolute left-0 right-0 top-full origin-top transition-all duration-200 ${
              openMenu === menu.label
                ? 'opacity-100 visible translate-y-0'
                : 'opacity-0 invisible -translate-y-2 pointer-events-none'
            }`}
          >
            <div className="bg-surface border-y border-border shadow-[0_24px_48px_-24px_rgba(16,24,40,0.35)]">
              <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-[17rem_1fr] gap-10">
                {/* Intro column */}
                <div className="pr-8 border-r border-border">
                  <p className="font-display text-xl font-bold text-text-main">{menu.label}</p>
                  <p className="mt-2 text-sm text-text-body leading-relaxed">{MENU_INTRO[menu.label]}</p>
                  <button
                    onClick={() => go(menu.path)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary group"
                  >
                    View all {menu.label.toLowerCase()}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div
                  className="grid gap-x-8 gap-y-5"
                  style={{ gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr))` }}
                >
                  {menu.columns.map((column, i) => (
                    <div key={column.title ?? i}>
                      {column.title && (
                        <button
                          onClick={() => column.path && go(column.path)}
                          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-text-sub mb-3 pb-2 border-b border-border w-full text-left hover:text-primary transition-colors"
                        >
                          {column.title}
                        </button>
                      )}
                      <ul className="space-y-0.5">
                        {column.links.map((link) => (
                          <li key={link.path}>
                            <button
                              onClick={() => go(link.path)}
                              className={`group/link w-full flex items-center justify-between gap-2 py-1.5 text-sm font-medium text-left transition-colors ${
                                isActive(link.path) ? 'text-primary' : 'text-text-main hover:text-primary'
                              }`}
                            >
                              {link.label}
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface border-b border-border shadow-card-hover max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-0.5">
            <button onClick={() => go('/')} className={mobileLinkClass(currentPath === '/')}>
              Home
            </button>

            {MEGA_MENUS.map((menu) => {
              const open = mobileSection === menu.label;
              return (
                <div key={menu.label}>
                  <button
                    onClick={() => setMobileSection(open ? null : menu.label)}
                    className={mobileLinkClass(menuActive(menu))}
                    aria-expanded={open}
                  >
                    {menu.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </button>

                  {open && (
                    <div className="pl-3 ml-3 mt-1 mb-2 border-l-2 border-primary/30 flex flex-col">
                      {menu.columns.flatMap((c) => c.links).map((link) => (
                        <button
                          key={link.path}
                          onClick={() => go(link.path)}
                          className="block w-full px-3 py-2 rounded-lg text-text-body text-sm font-medium text-left hover:text-primary hover:bg-job-tag-bg transition-colors"
                        >
                          {link.label}
                        </button>
                      ))}
                      <button
                        onClick={() => go(menu.path)}
                        className="mx-3 my-1 text-primary text-sm font-bold text-left inline-flex items-center gap-1.5"
                      >
                        View all {menu.label.toLowerCase()}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {NAV_LINKS.map((link) => (
              <button key={link.path} onClick={() => go(link.path)} className={mobileLinkClass(isActive(link.path))}>
                {link.label}
              </button>
            ))}

            <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
              <a href={SITE.phoneAltHref} className="inline-flex items-center gap-2 px-3 text-sm font-semibold text-text-main">
                <Phone className="h-4 w-4 text-primary" /> Call / WhatsApp {SITE.phoneAlt}
              </a>
              <button onClick={() => go('/contact')} className="btn-primary mt-1">
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
