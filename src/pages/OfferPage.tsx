import { Check } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Link } from '@tanstack/react-router';
import { OFFER, offerIsLive } from '@/constants/offer';
import { SITE } from '@/constants/site';
import { icon } from '@/components/home/icons';
import { Section, SectionHeading } from '@/components/home/Section';
import EnquiryForm from '@/components/EnquiryForm';
import PageHero from '@/components/PageHero';
import { usePageMeta } from '@/hooks/usePageMeta';

/** Landing page for the New Year ads. */
export default function OfferPage() {
  usePageMeta({
    title: 'New Year Offer: 30% OFF + Free SEO + Free Hosting',
    description:
      'Start your website, app or software project with 30% OFF, free SEO and free hosting. Offer ends 10 January 2027. See the terms.',
    path: OFFER.path,
  });

  if (!offerIsLive()) {
    return (
      <PageHero
        title="This offer has ended"
        subtitle={`The New Year offer closed on ${OFFER.endsLabel}. We still send a written quote within two working days.`}
        crumbs={[{ label: OFFER.name }]}
      >
        <Link to="/contact" className="btn-white text-base px-8 py-3.5">
          Get a Free Consultation
        </Link>
      </PageHero>
    );
  }

  return (
    <div>
      <PageHero
        title={OFFER.headline}
        subtitle={`On your new website, app or software project. Offer ends ${OFFER.endsLabel}.`}
        crumbs={[{ label: OFFER.name }]}
      >
        <a href={OFFER.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-white text-base px-8 py-3.5">
          <SiWhatsapp className="h-5 w-5" />
          Claim on WhatsApp
        </a>
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/10 transition-colors text-base"
        >
          {`Call ${SITE.phone}`}
        </a>
      </PageHero>

      <Section band="surface">
        <SectionHeading title="What the offer includes" />
        <ul className="grid sm:grid-cols-3 gap-6">
          {OFFER.includes.map((item) => {
            const Icon = icon(item.icon);
            return (
              <li key={item.title} className="surface-card p-6">
                <Icon className="h-9 w-9 text-primary" />
                <h3 className="mt-4 text-xl font-bold text-text-main">{item.title}</h3>
                <p className="mt-2 text-text-sub leading-relaxed">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section band="canvas">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div id="terms">
            <SectionHeading align="left" title="Offer terms" />
            <ul className="space-y-3">
              {OFFER.terms.map((t) => (
                <li key={t} className="flex items-start gap-3 text-text-main">
                  <Check className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-text-sub">
              Our <Link to="/terms-conditions" className="text-primary font-semibold hover:underline">terms</Link> and{' '}
              <Link to="/refund-policy" className="text-primary font-semibold hover:underline">refund policy</Link> also apply.
            </p>
          </div>
          <EnquiryForm source="new-year-offer" />
        </div>
      </Section>
    </div>
  );
}
