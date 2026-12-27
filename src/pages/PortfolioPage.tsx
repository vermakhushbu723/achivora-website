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
      'Real Achivora projects with real screenshots: an employee portal and CRM, a shopping app, a jobs marketplace, dealer order management and a WhatsApp campaign tool.',
    path: '/portfolio',
  });

  return (
    <div>
      <PageHero
        title="Our Portfolio"
        subtitle="Apps and software we have built, shown with their own screens. Open any project for its case study."
        crumbs={[{ label: 'Portfolio' }]}
      />

      <Section band="canvas">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.key} project={project} index={i} />
          ))}
          <GridFiller count={PROJECTS.length} />
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
