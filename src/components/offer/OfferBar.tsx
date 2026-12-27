import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { OFFER, offerIsLive } from '@/constants/offer';

/** Slim strip at the very top of every page while the offer runs. */
export default function OfferBar() {
  if (!offerIsLive()) return null;
  return (
    <Link
      to={OFFER.path}
      className="block bg-[#f6b73c] text-[#13213f] text-center text-[13px] sm:text-sm font-bold px-3 py-2 hover:bg-[#ffc65a] transition-colors"
    >
      {`${OFFER.name}: ${OFFER.headline}. `}
      <span className="whitespace-nowrap underline underline-offset-2">
        {`Ends ${OFFER.endsShort}`}
        <ArrowRight className="inline h-3.5 w-3.5 ml-1 -mt-0.5" />
      </span>
    </Link>
  );
}
