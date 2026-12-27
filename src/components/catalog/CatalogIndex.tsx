import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { entriesIn, findEntry, entryPath, type CatalogSection } from '@/data/catalog';
import Art from '@/components/media/Art';
import { icon } from '@/components/home/icons';
import { Reveal, Section } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import { ProjectScreensSection } from '@/components/showcase/ProjectShowcase';
import { PROJECTS } from '@/data/projects';
import GridFiller from '@/components/home/GridFiller';
import PageHero from '@/components/PageHero';
import { usePageMeta } from '@/hooks/usePageMeta';

const COPY: Record<CatalogSection, { title: string; description: string }> = {
  services: {
    title: 'Web, App, CRM & Digital Marketing Services',
    description:
      'Website and mobile app development, CRM, WhatsApp CRM, custom software, UI/UX design, SEO, digital marketing and cloud for businesses across India.',
  },
  solutions: {
    title: 'Business Software & AI Solutions',
    description:
      'Custom CRM, ERP, HRMS and POS software, AI development, AI agents and SaaS products built around how your business works.',
  },
  industries: {
    title: 'Software & App Development by Industry',
    description:
      'Websites and apps for e-commerce, healthcare, real estate, education, logistics, fintech, food delivery and more.',
  },
};

/** Business software people look for under "services"; the pages live in solutions. */
const SOFTWARE_SERVICES = [
  'crm-development',
  'whatsapp-crm',
  'custom-software-development',
  'custom-erp-software',
].flatMap((slug) => findEntry('solutions', slug) ?? []);

/** Card grid listing one section of the catalogue. */
export default function CatalogIndex({ section }: { section: CatalogSection }) {
  const { title, description } = COPY[section];
  const entries =
    section === 'services' ? [...entriesIn('services'), ...SOFTWARE_SERVICES] : entriesIn(section);

  usePageMeta({ title, description, path: `/${section}` });

  return (
    <div>
      <PageHero title={title} subtitle={description} />

      <Section band="canvas">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map((entry, i) => {
            const Icon = icon(entry.icon);
            return (
              <Reveal key={entry.slug} delay={Math.min(i, 8) * 50}>
                <Link
                  to={entryPath(entry)}
                  className="media-card surface-card h-full flex flex-col overflow-hidden hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Art scene={entry.scene} label={`Illustration for ${entry.label}`} className="media-card__img" />
                  </span>

                  <span className="relative px-6 pb-6 -mt-7 flex flex-col flex-1">
                    <span className="icon-tile mb-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </span>
                    <h2 className="font-bold text-text-main text-[1.25rem] mb-2 leading-snug">{entry.label}</h2>
                    <p className="text-text-sub text-[15px] leading-relaxed flex-1">{entry.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-primary text-sm font-bold mt-4">
                      Learn more
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <GridFiller count={entries.length} />
        </div>
      </Section>

      {section === 'industries' && (
        <ProjectScreensSection
          projects={PROJECTS}
          title="Apps and websites we built across industries"
        />
      )}

      <BuildTogether />
    </div>
  );
}
