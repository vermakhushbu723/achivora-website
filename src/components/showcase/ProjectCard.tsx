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
 * 16:10 cover made from the project's own screenshots. With both kinds it
 * shows the web screen and a phone together; an app without a web screen
 * shows three phones, and a website without phone screens stands alone. An
 * app with a single screen has two parts of that screen enlarged beside it.
 */
export function ProjectCover({ project, index = 0 }: { project: Project; index?: number }) {
  // Splash screens say nothing about the product, so they never lead a cover.
  const phones = project.screens
    .filter((s) => !/splash/i.test(s.label))
    .slice(0, project.desktop ? 1 : 3);
  const single = !project.desktop && phones.length === 1 ? phones[0] : undefined;
  const priority = index ? 'low' : 'auto';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${COVER[index % COVER.length]}`}>
      {project.desktop && (
        <div
          className={`absolute left-[5%] top-1/2 -translate-y-1/2 aspect-[1400/750] overflow-hidden rounded-md border border-black/10 shadow-lg bg-[#dfe8f5] ${
            phones.length ? 'w-[80%] lg:w-[74%]' : 'w-[90%] lg:w-[84%] lg:left-[8%]'
          }`}
        >
          <img
            src={smallShot(project.desktop.src)}
            fetchPriority={priority}
            alt={`${project.name}: ${project.desktop.label} screen`}
            width={1400}
            height={project.desktop.height}
            className="w-full h-full object-cover object-left-top"
          />
        </div>
      )}
      {single &&
        (
          [
            ['left-[5%] top-[16%] aspect-[480/420]', '50% 14%'],
            ['right-[5%] bottom-[14%] aspect-[480/350]', '50% 86%'],
          ] as const
        ).map(([place, objectPosition]) => (
          <img
            key={objectPosition}
            src={single.src}
            alt=""
            fetchPriority="low"
            style={{ objectPosition }}
            className={`absolute w-[36%] object-cover rounded-lg border border-black/10 shadow-lg bg-[#dfe8f5] ${place}`}
          />
        ))}
      <div
        className={
          project.desktop
            ? 'absolute right-[4%] bottom-[6%] w-[23%] lg:w-[21%]'
            : 'absolute inset-x-0 top-[12%] flex justify-center gap-[4%]'
        }
      >
        {phones.map((s, i) => (
          <img
            key={s.src}
            src={smallShot(s.src)}
            fetchPriority={priority}
            alt={`${project.name}: ${s.label} screen`}
            width={480}
            height={940}
            className={`h-auto rounded-[8%/4%] border-[3px] border-[#111827] shadow-xl bg-[#dfe8f5] ${
              project.desktop ? 'w-full' : 'w-[25%]'
            } ${phones.length === 3 && i !== 1 ? 'mt-[6%]' : ''}`}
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
      <span className="block aspect-[16/10] lg:aspect-[2/1]">
        <ProjectCover project={project} index={index} />
      </span>
      <span className="p-5 flex-1 flex flex-col">
        <span className="tag bg-job-tag-bg text-job-tag-txt self-start mb-3">{project.industry}</span>
        <span className="block font-display font-bold text-text-main text-lg mb-1.5 group-hover:text-primary transition-colors">
          {project.name}
        </span>
        <span className="block text-text-sub text-sm leading-relaxed flex-1">{project.summary}</span>
        <span className="inline-flex items-center gap-1.5 text-primary text-sm font-bold mt-3">
          View case study
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </span>
    </Link>
  );
}
