import type { ReactNode } from 'react';
import PageHero from '@/components/PageHero';
import { SITE } from '@/constants/site';

export interface LegalSection {
  title: string;
  content: readonly ReactNode[];
}

/** Shared layout for the terms, refund and privacy pages. */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: readonly LegalSection[];
}) {
  return (
    <div>
      <PageHero title={title} subtitle={`Last updated: ${updated}`} crumbs={[{ label: title }]} />

      <section className="py-10 lg:py-14 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-lg text-text-main leading-relaxed">{intro}</p>

          {sections.map((s, i) => (
            <div key={s.title} className="mt-9">
              <h2 className="text-xl md:text-2xl font-bold text-text-main">{`${i + 1}. ${s.title}`}</h2>
              {s.content.map((p, j) => (
                <p key={j} className="mt-3 text-text-body leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}

          <div className="mt-9">
            <h2 className="text-xl md:text-2xl font-bold text-text-main">{`${sections.length + 1}. Contact`}</h2>
            <p className="mt-3 text-text-body leading-relaxed">
              {`${SITE.legalName}, ${SITE.address}`}
              <br />
              Phone and WhatsApp:{' '}
              <a href={SITE.phoneHref} className="text-primary font-semibold hover:underline">{SITE.phone}</a>
              <br />
              Email:{' '}
              <a href={SITE.emailHref} className="text-primary font-semibold hover:underline">{SITE.email}</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
