import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { PROJECTS } from '@/data/projects';
import ProjectCard from '@/components/showcase/ProjectCard';
import GridFiller from '@/components/home/GridFiller';
import { Section, SectionHeading } from './Section';

/** Home page portfolio: every card is a shipped project and opens its case study. */
export default function PortfolioGrid() {
  return (
    <Section id="portfolio" band="canvas">
      <SectionHeading
        eyebrow="Our Work"
        title="Real projects, real screens"
        subtitle="Every picture below is a screenshot from an app or website we built. Open one to see how it works."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.slice(0, 6).map((project, i) => (
          <ProjectCard key={project.key} project={project} index={i} />
        ))}
        <GridFiller count={6} />
      </div>
      <div className="text-center mt-8">
        <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm">
          {`See all ${PROJECTS.length} projects`}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
