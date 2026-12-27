import { PROJECTS } from '@/data/projects';
import { Section } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import GridFiller from '@/components/home/GridFiller';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/showcase/ProjectCard';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function PortfolioPage() {
  usePageMeta({
    title: 'Portfolio — Websites, Apps & Software We Have Built',
    description:
      'Achivora projects shown with their own screenshots: online stores, a room and flatmate finder, an employee portal and CRM, a jobs marketplace, order management and a WhatsApp tool.',
    path: '/portfolio',
  });

  return (
    <div>
      <PageHero
        title="Our Portfolio"
        subtitle="Websites, apps and software we have built, shown with their own screens. Open any project for its case study."
        crumbs={[{ label: 'Portfolio' }]}
      />

      <Section band="canvas">
        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.key} project={project} index={i} />
          ))}
          <GridFiller count={PROJECTS.length} columns={2} />
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
