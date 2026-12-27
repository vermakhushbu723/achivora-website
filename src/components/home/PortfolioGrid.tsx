import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { PROJECTS } from '@/data/projects';
import ProjectCard from '@/components/showcase/ProjectCard';
import { Section, SectionHeading } from './Section';

/** Shown on the home page; the portfolio page has them all. */
const FEATURED = ['iceclub', 'rai-group-erp', 'acharika', 'roomrd'].flatMap(
  (key) => PROJECTS.find((p) => p.key === key) ?? [],
);

/** Home page portfolio: every card is a shipped project and opens its case study. */
export default function PortfolioGrid() {
  return (
    <Section id="portfolio" band="canvas">
      <SectionHeading
        eyebrow="Our Work"
        title="Projects we have built"
        subtitle="Every picture below is a screenshot from an app or website we built. Open one to see how it works."
      />
      <div className="grid sm:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
        {FEATURED.map((project, i) => (
          <ProjectCard key={project.key} project={project} index={i} />
        ))}
      </div>
      <div className="text-center mt-8">
        <Link to="/portfolio" className="btn-primary px-8 py-3">
          See more projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
