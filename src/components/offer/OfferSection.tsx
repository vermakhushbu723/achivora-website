import { Link } from '@tanstack/react-router';
import { SiWhatsapp } from 'react-icons/si';
import { OFFER, offerIsLive } from '@/constants/offer';
import { whatsappLink } from '@/constants/site';
import { icon } from '@/components/home/icons';

/**
 * Offer block with the deadline and terms, on the home page and every
 * service page. `service` names the page it sits on in the WhatsApp message.
 */
export default function OfferSection({ service }: { service?: string }) {
  if (!offerIsLive()) return null;
  const chat = service
    ? whatsappLink(`Hi Achivora, I want the New Year offer (${OFFER.headline}) for ${service}.`)
    : OFFER.whatsapp;

  return (
    <section id="offer" className="py-8 lg:py-10 bg-[#fff6e2] dark:bg-surface-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.35fr] gap-7 items-center">
        <div>
          <p className="inline-block rounded-full bg-[#f6b73c] text-[#13213f] text-xs font-bold px-3 py-1">
            {`${OFFER.name}. Ends ${OFFER.endsLabel}`}
          </p>
          <h2 className="mt-3 text-[1.6rem] sm:text-[2rem] font-extrabold text-text-main leading-tight">
            {OFFER.headline}
          </h2>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={chat} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <SiWhatsapp className="h-4 w-4" />
              Claim on WhatsApp
            </a>
            <Link to={OFFER.path} className="text-sm font-bold text-text-main underline underline-offset-4 hover:text-primary">
              Read the offer terms
            </Link>
          </div>
        </div>

        <ul className="grid sm:grid-cols-3 gap-4">
          {OFFER.includes.map((item) => {
            const Icon = icon(item.icon);
            return (
              <li key={item.title} className="rounded-2xl bg-surface border border-border p-4 flex sm:block items-start gap-3">
                <Icon className="h-7 w-7 text-primary" />
                <div>
                  <h3 className="sm:mt-3 font-bold text-text-main text-base">{item.title}</h3>
                  <p className="mt-1 text-sm text-text-sub leading-relaxed">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
