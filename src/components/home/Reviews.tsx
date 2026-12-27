import { ArrowUpRight, Star } from 'lucide-react';
import { SITE } from '@/constants/site';
import { REVIEWS } from '@/data/reviews';
import { Section, SectionHeading } from './Section';

/** Real Google reviews once there are any; until then, only the invitation. */
export default function Reviews() {
  return (
    <Section id="reviews" band="surface">
      {REVIEWS.length > 0 && (
        <>
          <SectionHeading title="What our clients say" />
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {REVIEWS.map((r) => (
              <li key={r.name + r.text} className="surface-card p-6">
                <p className="flex gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }, (_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#f6b73c] text-[#f6b73c]" />
                  ))}
                </p>
                <blockquote className="mt-3 text-text-main leading-relaxed">{r.text}</blockquote>
                <p className="mt-4 font-bold text-text-main">{r.name}</p>
                {r.detail && <p className="text-sm text-text-sub">{r.detail}</p>}
              </li>
            ))}
          </ul>
        </>
      )}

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
