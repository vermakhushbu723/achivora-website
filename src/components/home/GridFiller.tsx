import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { CTA_LABEL } from '@/constants/site';

/**
 * Invitation card that completes the last row of a 2-column (tablet) and
 * 3-column (desktop) card grid, or of one that stays at 2 `columns`. It renders only at the widths where `count`
 * cards would otherwise leave an empty cell.
 */
export default function GridFiller({ count, columns = 3 }: { count: number; columns?: 2 | 3 }) {
  const tablet = count % 2 ? 'sm:flex' : '';
  const desktop = columns === 2 ? '' : ['lg:hidden', 'lg:flex lg:col-span-2', 'lg:flex'][count % 3];

  return (
    <Link
      to="/contact"
      className={`hidden ${tablet} ${desktop} h-full min-h-56 flex-col justify-center rounded-2xl bg-[#0f2450] p-8 group`}
    >
      <span className="font-display text-2xl font-bold text-white leading-snug">Your project could be next</span>
      <span className="mt-3 text-white/85 leading-relaxed">
        Tell us what you need and get a written estimate within 2 working days.
      </span>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#ffd071]">
        {CTA_LABEL}
        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}
