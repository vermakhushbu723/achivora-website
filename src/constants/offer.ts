import { whatsappLink } from './site';

/**
 * The New Year offer, worded exactly as the ads run it. Every banner, section
 * and page reads from here, and all of them switch themselves off once
 * `endsAt` passes.
 */
export const OFFER = {
  path: '/new-year-offer',
  name: 'New Year Offer',
  headline: '30% OFF + free SEO + free hosting',
  endsLabel: '10 January 2027',
  endsShort: '10 Jan 2027',
  endsAt: Date.parse('2027-01-10T23:59:59+05:30'),
  includes: [
    { icon: 'Wallet', title: '30% OFF', description: 'Taken off the price of your website, app or software project.' },
    { icon: 'TrendingUp', title: 'Free SEO', description: 'Search setup for your new site, so Google can find and read it.' },
    { icon: 'Server', title: 'Free hosting', description: 'Your site goes live without a separate hosting bill to start.' },
  ],
  terms: [
    'The offer ends on 10 January 2027.',
    'The discount applies to new projects.',
    'What you get is written in your quote before you pay anything: the discounted price, the SEO work and how long the free hosting runs.',
    'Domain names, paid ads and other third-party charges are not part of the offer.',
  ],
  whatsapp: whatsappLink('Hi Achivora, I want the New Year offer (30% OFF + free SEO + free hosting).'),
};

export const offerIsLive = () => Date.now() <= OFFER.endsAt;
