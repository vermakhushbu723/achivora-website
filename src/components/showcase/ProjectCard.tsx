import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { projectPath, smallShot, type Project } from '@/data/projects';

/** Backdrops for the covers, in order, so neighbouring cards differ. */
const COVER = [
  'from-[#c9f0dc] to-[#a9dcf3]',
  'from-[#ffe9d1] to-[#f7cfd0]',
  'from-[#d9e6ff] to-[#c4d3fb]',
  'from-[#d3ecd9] to-[#b7e8d0]',
  'from-[#dff1fb] to-[#bfe3f7]',
];

/**
 * 16:10 cover made from the project's own screenshots: the admin screen when
 * there is one, with up to three phone screens standing in front of it.
 */
export function ProjectCover({ project, index = 0 }: { project: Project; index?: number }) {
  // A website is best shown by its own page, uncovered.
  // Splash screens say nothing about the product, so they never lead a cover.
  const phones = project.screens
    .filter((s) => !/splash/i.test(s.label))
    .slice(0, project.webScreens ? 0 : project.desktop ? 2 : 3);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${COVER[index % COVER.length]}`}>
      {project.desktop && (
        <img
          src={smallShot(project.desktop.src)}
          fetchPriority={index ? 'low' : 'auto'}
          alt={`${project.name}: ${project.desktop.label} screen`}
          className="absolute left-[5%] top-[12%] w-[90%] h-auto rounded-md border border-black/10 shadow-lg bg-[#dfe8f5]"
        />
      )}
      <div className={`absolute inset-x-0 flex justify-center gap-[4%] ${project.desktop ? 'top-[40%]' : 'top-[12%]'}`}>
        {phones.map((s, i) => (
          <img
            key={s.src}
            src={smallShot(s.src)}
            fetchPriority={index ? 'low' : 'auto'}
            alt={`${project.name}: ${s.label} screen`}
            width={480}
            height={940}
            className={`w-[25%] h-auto rounded-[8%/4%] border-[3px] border-[#111827] shadow-xl bg-[#dfe8f5] ${
              phones.length === 3 && i !== 1 ? 'mt-[6%]' : ''
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** Portfolio card. The whole card is one link to the project's case study. */
export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <Link to={projectPath(project)} className="surface-card h-full overflow-hidden flex flex-col group">
      <span className="block aspect-[16/10]">
        <ProjectCover project={project} index={index} />
      </span>
      <span className="p-6 flex-1 flex flex-col">
        <span className="tag bg-job-tag-bg text-job-tag-txt self-start mb-3">{project.industry}</span>
        <span className="block font-display font-bold text-text-main text-[1.25rem] mb-2 group-hover:text-primary transition-colors">
          {project.name}
        </span>
        <span className="block text-text-sub text-[15px] leading-relaxed flex-1">{project.summary}</span>
        <span className="inline-flex items-center gap-1.5 text-primary text-sm font-bold mt-4">
          View case study
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </span>
    </Link>
  );
}
