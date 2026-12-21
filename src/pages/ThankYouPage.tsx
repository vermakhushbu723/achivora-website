import { useEffect } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { SITE } from '@/constants/site';
import { usePageMeta } from '@/hooks/usePageMeta';

/**
 * Where the enquiry form lands after a successful submit. It confirms the
 * message went through and gives the visitor a couple of next steps. It is
 * kept out of the search index — a thank-you page has no business ranking.
 */
export default function ThankYouPage() {
  usePageMeta({
    title: 'Thank You | Achivora',
    description: 'Thanks for your enquiry. The Achivora team will get back to you within two working days.',
    path: '/thank-you',
  });

  useEffect(() => {
    const el = document.createElement('meta');
    el.name = 'robots';
    el.content = 'noindex, follow';
    document.head.appendChild(el);
    return () => el.remove();
  }, []);

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-xl mx-auto px-4 text-center animate-fade-in">
        <span className="inline-flex w-16 h-16 rounded-full bg-job-tag-bg items-center justify-center shadow-card mb-6">
          <CheckCircle2 className="h-9 w-9 text-success" />
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main leading-tight">
          Thank you — we’ve got your enquiry
        </h1>
        <p className="mt-4 text-text-sub leading-relaxed">
          Our team will review your details and get back to you with a written
          estimate within two working days. Need us sooner? Call or WhatsApp us
          and we’ll help straight away.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">
            Chat on WhatsApp
            <ArrowRight className="h-5 w-5" />
          </a>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-border text-text-main font-semibold hover:border-primary/40 hover:text-primary transition-colors"
          >
            Back to home
          </Link>
        </div>

        <p className="mt-8 text-sm text-text-hint">
          Prefer to talk now? Call{' '}
          <a href={SITE.phoneHref} className="font-semibold text-primary hover:underline">
            {SITE.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
