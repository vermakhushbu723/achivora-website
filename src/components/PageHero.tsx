import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import HeroBackdrop from '@/components/media/HeroBackdrop';

/** The banner at the top of every inner page. */
export default function PageHero({
  title,
  subtitle,
  crumbs,
  children,
  note,
  visual,
}: {
  title: ReactNode;
  subtitle?: string;
  /** Trail between "Home" and the current page, which is not linked. */
  crumbs?: { label: string; to?: string }[];
  /** CTAs under the subtitle. */
  children?: ReactNode;
  /** Small print directly under the subtitle. */
  note?: ReactNode;
  /** Picture beside the title on wide screens. */
  visual?: ReactNode;
}) {
  return (
    <section className="relative py-10 lg:py-12 overflow-hidden bg-hero-gradient">
      <HeroBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-4">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-2">
                <ChevronRight className="h-3.5 w-3.5" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className={visual ? 'lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:items-center' : undefined}>
        <div className="max-w-3xl">
          <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[3.25rem] font-extrabold text-white leading-[1.1]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base md:text-[1.1875rem] text-white/85 leading-relaxed">{subtitle}</p>
          )}
          {note && (
            <p className="mt-4 border-l-2 border-[#4fd1a0] pl-3.5 text-sm md:text-[15px] text-white/80 leading-relaxed">{note}</p>
          )}
          {children && <div className="flex flex-wrap gap-2.5 mt-6">{children}</div>}
        </div>
        {visual && <div className="hidden lg:block">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
