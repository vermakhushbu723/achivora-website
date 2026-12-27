import { useEffect, useState } from 'react';
import { ArrowUp, FileText, Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Link } from '@tanstack/react-router';
import { SITE } from '@/constants/site';

const BAR_ITEM = 'flex items-center justify-center gap-2 h-[3.75rem] text-sm font-bold';

/**
 * Quick contact. Phones and tablets get a bottom bar (the site layout pads
 * itself by the bar's height, so nothing sits underneath it); wide screens
 * keep two corner buttons and back-to-top.
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Quick contact"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-surface border-t border-border pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_-10px_rgba(16,24,40,0.3)]"
      >
        <a href={SITE.phoneHref} className={`${BAR_ITEM} text-text-main`}>
          <Phone className="h-5 w-5 text-primary" />
          Call
        </a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={`${BAR_ITEM} bg-[#0f7a43] text-white`}>
          <SiWhatsapp className="h-5 w-5" />
          WhatsApp
        </a>
        <Link to="/contact" className={`${BAR_ITEM} text-text-main`}>
          <FileText className="h-5 w-5 text-primary" />
          Get Quote
        </Link>
      </nav>

      <div className="hidden lg:flex fixed right-4 bottom-4 z-40 flex-col gap-3">
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-12 h-12 rounded-full bg-surface border border-border text-text-main shadow-card flex items-center justify-center hover:text-primary transition-colors"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
        <a
          href={SITE.phoneHref}
          aria-label="Call us"
          className="w-12 h-12 rounded-full bg-primary text-white shadow-cta flex items-center justify-center hover:bg-primary-dark transition-colors"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#0f7a43] text-white shadow-card flex items-center justify-center hover:brightness-110 transition-all"
        >
          <SiWhatsapp className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}
