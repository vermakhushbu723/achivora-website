import { ArrowRight, Check } from 'lucide-react';
import { Phone, MapPin, Clock } from '@/components/ColorIcon';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Link, useParams } from '@tanstack/react-router';
import { CITIES, citySlug } from '@/data/cities';
import { findEntry, entryPath } from '@/data/catalog';
import { SITE } from '@/constants/site';
import { icon } from '@/components/home/icons';
import { Section, SectionHeading } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import PageHero from '@/components/PageHero';
import { usePageMeta } from '@/hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

/** The services each city page points to — the keywords the old per-service city pages targeted. */
const CITY_SERVICES = [
  findEntry('services', 'web-development'),
  findEntry('services', 'web-design'),
  findEntry('services', 'mobile-app-development'),
  findEntry('industries', 'e-commerce-development'),
  findEntry('services', 'seo-services'),
  findEntry('services', 'digital-marketing'),
].filter((e) => e !== undefined);

/** Noida is our home city, so its page carries real office content. */
const NOIDA_SLUG = citySlug('Noida');

const NOIDA_FAQS = [
  {
    q: 'Where is Achivora’s office in Noida?',
    a: 'We are in A Block, Sector 62, Noida — easy to reach from across Delhi NCR. You are welcome to visit for a project discussion; a quick call or WhatsApp first helps us keep time for you.',
  },
  {
    q: 'Can we meet in person before starting?',
    a: 'Yes. For Noida and Delhi NCR clients we are happy to meet at our office or yours, walk through the brief and share a written estimate within two working days.',
  },
  {
    q: 'Do you work with small businesses and startups in Noida?',
    a: 'Absolutely. Much of our work is for Noida startups, local shops and growing businesses — from a first website to a full app or CRM — with fixed quotes agreed before work starts.',
  },
];

export default function CityDetailPage() {
  const { slug } = useParams({ strict: false }) as { slug?: string };
  const entry = CITIES.find((c) => c.slug === slug);
  const isNoida = slug === NOIDA_SLUG;

  usePageMeta({
    title: entry ? `Web Development Company in ${entry.city}` : 'Page not found',
    description: !entry
      ? ''
      : isNoida
        ? 'Website, app and software development in Noida. Meet our team in Sector 62 and get a written estimate in two working days.'
        : `Website design, web development, mobile app development, e-commerce, SEO and digital marketing for businesses in ${entry.city}, ${entry.state}.`,
    path: `/locations/${slug ?? ''}`,
  });

  if (!entry) return <NotFoundPage />;

  const others = CITIES.filter((c) => c.slug !== entry.slug);
  const reasons = [
    `Fixed quotes in rupees, agreed before work starts`,
    `In-person meetings across Delhi NCR, video calls everywhere else`,
    `Support in IST working hours after launch`,
    `You own the code, design and hosting accounts`,
  ];

  return (
    <div className="animate-fade-in">
      <PageHero
        image="cityNight"
        title={
          <>
            Web Development Company in <span className="text-primary">{entry.city}</span>
          </>
        }
        subtitle={`Achivora helps businesses in ${entry.city}, ${entry.state} with website design, mobile apps, e-commerce stores, SEO and digital marketing.`}
        crumbs={[{ label: 'Locations', to: '/locations' }, { label: entry.city }]}
      >
        <Link to="/contact" className="btn-white text-base px-8 py-3.5">
          Get a Free Quote
          <ArrowRight className="h-5 w-5" />
        </Link>
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-200 text-base"
        >
          <Phone className="h-5 w-5" />
          {SITE.phone}
        </a>
      </PageHero>

      <Section band="surface">
        <SectionHeading
          title={`Our services in ${entry.city}`}
          subtitle={`Everything a ${entry.city} business needs to get found and sell online, from one team.`}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CITY_SERVICES.map((s) => {
            const Icon = icon(s.icon);
            return (
              <Link
                key={s.slug}
                to={entryPath(s)}
                className="surface-card h-full p-5 flex gap-4 hover:-translate-y-1 transition-all duration-300 group"
              >
                <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-tint-green to-tint-blue ring-1 ring-inset ring-primary/10 flex items-center justify-center shrink-0 transition-all group-hover:ring-primary/40">
                  <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                </span>
                <span>
                  <span className="block font-bold text-text-main text-base mb-1">
                    {s.label} in {entry.city}
                  </span>
                  <span className="block text-text-sub text-[15px] leading-relaxed">{s.intro.split('. ')[0].replace(/\.$/, '')}.</span>
                </span>
              </Link>
            );
          })}
        </div>

        <ul className="grid sm:grid-cols-2 gap-3 mt-10 max-w-3xl mx-auto">
          {reasons.map((r) => (
            <li key={r} className="flex items-start gap-3 text-sm text-text-main">
              <Check className="h-5 w-5 text-success shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </Section>

      {isNoida && (
        <Section band="surface">
          <SectionHeading
            title="Meet our Noida team"
            subtitle="We are based in Sector 62 and work in person with businesses across Noida and Delhi NCR."
          />

          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            {/* Office details */}
            <div className="surface-card p-6 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-text-main">Our Noida office</h3>
              <ul className="space-y-3 text-sm text-text-main">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>A Block, Sector 62, Noida, Uttar Pradesh 201301, India</span>
                </li>
                {SITE.phones.map((p) => (
                  <li key={p.href} className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <a href={p.href} className="font-medium hover:text-primary transition-colors">
                      {p.display}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{SITE.businessHours}</span>
                </li>
              </ul>
              <p className="text-text-sub text-[15px] leading-relaxed">
                From startups and local shops to established Noida businesses, we have
                delivered websites, mobile apps, e-commerce stores and custom software —
                all built, supported and owned in-house.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <Link to="/contact" className="btn-primary px-6 py-3">
                  Get a Free Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border text-text-main font-semibold hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="surface-card overflow-hidden min-h-[320px]">
              <iframe
                title="Achivora office in Noida Sector 62"
                src="https://www.google.com/maps?q=A%20Block%2C%20Sector%2062%2C%20Noida&output=embed"
                className="w-full h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Local FAQs */}
          <div className="mt-10 max-w-3xl mx-auto">
            <SectionHeading align="center" eyebrow="FAQ" title="Noida — common questions" />
            <Accordion type="single" collapsible className="space-y-3">
              {NOIDA_FAQS.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`noida-faq-${i}`}
                  className="surface-card px-5 border border-border data-[state=open]:border-primary/40 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-text-main hover:text-primary hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-text-sub text-[15px] leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>
      )}

      <Section band="canvas">
        <SectionHeading title="Other cities we serve" />
        <div className="flex flex-wrap justify-center gap-2">
          {others.map((c) => (
            <Link
              key={c.slug}
              to="/locations/$slug"
              params={{ slug: c.slug }}
              className="px-4 py-2 rounded-full bg-surface border border-border text-text-sub text-sm font-semibold hover:text-primary hover:border-primary/40 transition-colors"
            >
              {c.city}
            </Link>
          ))}
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
