import { ArrowUpRight, Star } from 'lucide-react';
import { SITE } from '@/constants/site';
import { REVIEWS } from '@/data/reviews';
import { Section, SectionHeading } from './Section';

/** Star ratings clients sent us directly, and the invitation to review on Google. */
export default function Reviews() {
  return (
    <Section id="reviews" band="surface">
      <SectionHeading title="Rated 5 stars by our clients" subtitle="Ratings our clients sent us by message." />
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-8">
        {REVIEWS.map((r) => (
          <li key={r.name} className="surface-card w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)] p-4 sm:p-6 text-center">
            <p className="font-bold text-text-main sm:text-lg">{r.name}</p>
            <p className="mt-2 flex justify-center gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }, (_, i) => (
                <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-[#f6b73c] text-[#f6b73c]" />
              ))}
            </p>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl bg-tint-green border border-primary/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-text-main">Have we worked together?</h2>
          <p className="mt-2 text-text-sub leading-relaxed">
            Tell others how your project went. It takes about a minute on Google.
          </p>
        </div>
        <a href={SITE.reviewLink} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
          Review us on Google
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}
