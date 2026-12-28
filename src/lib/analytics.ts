/**
 * Marketing analytics: Meta Pixel and Google Analytics 4.
 *
 * The Meta Pixel is loaded from the <head> of index.html, which also sends
 * its PageView. Do not init it here as well, or every visit counts twice.
 *
 * GA4 loads only when its id is configured, through a Vite env var:
 *
 *   VITE_GA4_ID          e.g. G-XXXXXXXXXX
 */

const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let started = false;

/** Load GA4 if it is configured. Safe to call more than once. */
export function initAnalytics(): void {
  if (started || typeof window === 'undefined') return;
  started = true;

  if (GA4_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
  }
}

/** Whether a lead came in through a specific form, for segmenting. */
export type LeadInfo = { service?: string; budget?: string; source?: string };

/**
 * Fire the lead/conversion event on both trackers. No-op when a tracker is
 * not configured, so the caller never has to check.
 */
export function trackLead(info: LeadInfo = {}): void {
  try {
    window.gtag?.('event', 'generate_lead', {
      service: info.service,
      budget: info.budget,
      source: info.source,
    });
  } catch {
    /* analytics must never break a form submit */
  }
  try {
    window.fbq?.('track', 'Lead', {
      content_category: info.service,
      content_name: info.source,
    });
  } catch {
    /* ditto */
  }
}
