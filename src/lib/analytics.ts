/**
 * Marketing analytics: Meta Pixel and Google Analytics 4.
 *
 * Both are loaded only when their id is configured, through Vite env vars:
 *
 *   VITE_META_PIXEL_ID   e.g. 123456789012345
 *   VITE_GA4_ID          e.g. G-XXXXXXXXXX
 *
 * With neither set — the current state until the marketing team hands over
 * the ids — nothing loads and every tracking call below is a safe no-op, so
 * the site runs exactly as before. Drop the ids into `.env` (and the build
 * environment) and the Pixel, GA4 and the lead events start firing with no
 * further code change.
 */

const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[] };
    _fbq?: unknown;
  }
}

let started = false;

/** Load whichever trackers are configured. Safe to call more than once. */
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

  if (PIXEL_ID) {
    /* Standard Meta Pixel bootstrap, adapted to TypeScript. */
    if (!window.fbq) {
      const n: Window['fbq'] = function (...args: unknown[]) {
        n!.callMethod ? n!.callMethod(...args) : n!.queue!.push(args);
      } as Window['fbq'];
      n!.queue = [];
      window.fbq = n;
      window._fbq = window._fbq || n;
      const t = document.createElement('script');
      t.async = true;
      t.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(t);
    }
    window.fbq!('init', PIXEL_ID);
    window.fbq!('track', 'PageView');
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
