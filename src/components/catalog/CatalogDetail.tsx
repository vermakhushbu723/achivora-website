import { ArrowRight, Check, X } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SECTION_LABEL, entriesIn, entryPath, type CatalogEntry } from '@/data/catalog';
import Art from '@/components/media/Art';
import OfferSection from '@/components/offer/OfferSection';
import { icon } from '@/components/home/icons';
import { Reveal, Section, SectionHeading } from '@/components/home/Section';
import PageHero from '@/components/PageHero';
import ReachOut from '@/components/home/ReachOut';
import { ProjectScreensSection } from '@/components/showcase/ProjectShowcase';
import { projectsFor } from '@/data/projects';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useJsonLd, serviceLd } from '@/lib/jsonLd';

/** One template for every service, solution and industry page. */
export default function CatalogDetail({ entry }: { entry: CatalogEntry }) {
  const sectionLabel = SECTION_LABEL[entry.section];
  const related = entriesIn(entry.section).filter((e) => e.slug !== entry.slug);
  const path = entryPath(entry);

  usePageMeta({
    title: entry.metaTitle ?? entry.title,
    description: entry.metaDescription ?? entry.description,
    path,
  });

  // Service schema for service and solution pages (industries are not a
  // single service, so they are left to the page's BreadcrumbList only).
  const isService = entry.section === 'services' || entry.section === 'solutions';
  useJsonLd(
    'ld-service',
    isService
      ? serviceLd({
          name: entry.title,
          serviceType: entry.label,
          description: entry.metaDescription ?? entry.description,
          path,
        })
      : null,
  );

  return (
    <div>
      <PageHero
        title={entry.title}
        subtitle={entry.description}
        crumbs={[{ label: sectionLabel, to: `/${entry.section}` }, { label: entry.label }]}
        visual={
          <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[16/10]">
            <Art scene={entry.scene} label={`Illustration for ${entry.title}`} />
          </div>
        }
      >
        <Link to="/contact" className="btn-white text-base px-8 py-3.5">
          Get a Free Consultation
          <ArrowRight className="h-5 w-5" />
        </Link>
      </PageHero>

      {/* Overview and what is included */}
      <Section band="surface">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 mb-10">
          <Reveal variant="left">
            <h2 className="text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] font-extrabold text-text-main leading-tight">
              {`${entry.label} by Achivora`}
            </h2>
            {entry.merged.length > 0 && (
              <p className="mt-5 text-sm text-text-sub leading-relaxed">
                <span className="font-semibold text-text-main">Also covers: </span>
                {entry.merged.map((x) => x.label).join(' · ')}
              </p>
            )}
          </Reveal>

          <Reveal variant="right">
            <p className="text-text-body lg:text-lg leading-relaxed">{entry.intro}</p>
            {/* Wide screens show this picture in the banner instead. */}
            <div className="lg:hidden mt-6 rounded-2xl overflow-hidden shadow-card-hover aspect-[16/10]">
              <Art scene={entry.scene} label={`Illustration for ${entry.title}`} />
            </div>
          </Reveal>
        </div>

        {entry.problems && (
          <div className="mb-10 rounded-2xl bg-tint-blue border border-border p-6 sm:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-text-main">Does this sound familiar?</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {entry.problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-text-main leading-relaxed">
                  <X className="h-5 w-5 text-error shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {entry.offerings.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="surface-card h-full p-5 group">
                <span className="icon-tile mb-4">
                  <Check className="h-5 w-5 text-primary" />
                </span>
                <h3 className="font-bold text-text-main text-base mb-2">{item.title}</h3>
                <p className="text-text-sub text-[15px] leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-8">
          <span className="text-sm font-semibold text-text-main mr-1">Built with:</span>
          {entry.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full bg-tint-blue border border-border text-text-sub text-xs font-semibold"
            >
              {t}
            </span>
          ))}
        </div>
      </Section>

      <OfferSection service={entry.label} />

      {/* Screens from real projects shipped in this space */}
      <ProjectScreensSection projects={projectsFor(entry.slug)} />

      {/* FAQ + related pages */}
      <Section band="canvas">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title={`${entry.label} — common questions`} />
            <Accordion type="single" collapsible className="space-y-3">
              {entry.faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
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

          <div>
            <SectionHeading align="left" eyebrow="Explore" title={`More ${sectionLabel.toLowerCase()}`} />
            <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {related.map((item) => {
                const RelIcon = icon(item.icon);
                return (
                  <li key={item.slug}>
                    <Link
                      to={entryPath(item)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-border text-sm font-semibold text-text-main hover:text-primary hover:border-primary/40 transition-colors"
                    >
                      <RelIcon className="h-4 w-4 text-primary shrink-0" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <ReachOut />
    </div>
  );
}
