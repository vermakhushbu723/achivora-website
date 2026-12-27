import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { PROJECTS, projectPath, type Project } from '@/data/projects';
import { ProjectCover } from '@/components/showcase/ProjectCard';
import HeroBackdrop from '@/components/media/HeroBackdrop';

/** Shown on the home page; the portfolio page has them all. */
const FEATURED = ['iceclub', 'mybillwill', 'subkamyaab', 'jyotessa', 'acharika', 'rai-group-erp'].flatMap(
  (key) => PROJECTS.find((p) => p.key === key) ?? [],
);

/** Dark, compact project card used only in this band. */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      to={projectPath(project)}
      className="group snap-start shrink-0 w-[82%] sm:w-auto flex flex-col rounded-2xl p-2 bg-white/[0.07] ring-1 ring-white/15 transition duration-300 hover:-translate-y-1.5 hover:bg-white/[0.12] hover:ring-[#4fd1a0]/70 hover:shadow-[0_24px_50px_-20px_rgba(47,191,138,0.55)]"
    >
      <span className="block aspect-[16/10] rounded-xl overflow-hidden">
        <span className="block h-full transition-transform duration-500 group-hover:scale-[1.05]">
          <ProjectCover project={project} index={index} />
        </span>
      </span>
      <span className="flex items-center justify-between gap-3 px-3 pt-3.5 pb-2.5">
        <span className="min-w-0">
          <span className="block font-display text-lg font-bold text-white leading-tight">{project.name}</span>
          <span className="block mt-1 text-[13px] text-white/75">{project.industry}</span>
        </span>
        <span className="shrink-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#4fd1a0] group-hover:text-[#0b1c3f]">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </span>
    </Link>
  );
}

/**
 * Home page projects: an intro that stays in view beside a two-column grid.
 * On phones the cards become one row to swipe.
 */
export default function PortfolioGrid() {
  return (
    <section id="portfolio" className="relative bg-[#0b1c3f] py-12 lg:py-16">
      <div className="absolute inset-0 overflow-hidden">
        <HeroBackdrop />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[19rem_1fr] gap-7 lg:gap-12">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7fe3bd]">Our Work</p>
          <h2 className="mt-3 text-[1.8rem] sm:text-[2.2rem] lg:text-[2.6rem] font-extrabold text-white leading-[1.1]">
            Projects we have built
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Apps, websites and business software, shown with their own screens. Open one to see how it works.
          </p>
          <Link to="/portfolio" className="btn-white mt-6 px-7 py-3 hidden lg:inline-flex">
            See more projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 gap-4 lg:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-4 py-2 sm:py-0 [scrollbar-width:none]">
          {FEATURED.map((project, i) => (
            <FeaturedCard key={project.key} project={project} index={i} />
          ))}
        </div>

        <Link to="/portfolio" className="btn-white px-7 py-3 justify-self-center lg:hidden">
          See more projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
