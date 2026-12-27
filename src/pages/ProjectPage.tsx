import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from '@tanstack/react-router';
import { CATALOG, entryPath } from '@/data/catalog';
import { PROJECTS } from '@/data/projects';
import { whatsappLink } from '@/constants/site';
import { Section, SectionHeading } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/showcase/ProjectCard';
import { ProjectBlock } from '@/components/showcase/ProjectShowcase';
import { usePageMeta } from '@/hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

/** Shown on every case study, in the owner's own words. */
const PRIVACY_NOTE =
  'Client privacy ke kaaran is project ka live link share nahi kiya gaya hai. Project ki detail aur screenshots yahin diye gaye hain.';

/** Case study for one shipped project. */
export default function ProjectPage() {
  const { slug } = useParams({ strict: false }) as { slug?: string };
  const project = PROJECTS.find((p) => p.key === slug);

  usePageMeta({
    title: project ? `${project.name} Case Study — ${project.industry}` : 'Project not found',
    description: project?.summary ?? '',
    path: `/portfolio/${slug ?? ''}`,
  });

  if (!project) return <NotFoundPage />;

  const related = CATALOG.filter((e) => project.slugs.includes(e.slug));
  // The next two in the list, wrapping round, so every project gets linked.
  const at = PROJECTS.indexOf(project);
  const more = [...PROJECTS.slice(at + 1), ...PROJECTS.slice(0, at)].slice(0, 2);
  const story = [
    { title: 'Client', text: project.client },
    { title: 'The problem', text: project.problem },
    { title: 'The result', text: project.result },
  ].filter((s) => s.text);

  return (
    <div>
      <PageHero
        title={project.name}
        subtitle={project.summary}
        note={!project.liveUrl && <span lang="hi-Latn">{PRIVACY_NOTE}</span>}
        crumbs={[{ label: 'Portfolio', to: '/portfolio' }, { label: project.name }]}
      >
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-white text-base px-8 py-3.5">
            Open live project
            <ArrowUpRight className="h-5 w-5" />
          </a>
        )}
        <a
          href={whatsappLink(`Hi Achivora, I saw your ${project.name} project and want something similar.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-white text-base px-8 py-3.5"
        >
          I want something like this
          <ArrowRight className="h-5 w-5" />
        </a>
      </PageHero>

      {story.length > 0 && (
        <Section band="surface">
          <div className="grid md:grid-cols-3 gap-6">
            {story.map((s) => (
              <div key={s.title} className="surface-card p-6">
                <h2 className="text-lg font-bold text-text-main mb-2">{s.title}</h2>
                <p className="text-text-sub leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section band="canvas">
        <SectionHeading title="What we built" subtitle="Open any screen to see it full size." />
        <ProjectBlock project={project} />

        {related.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-text-main mr-1">Services used here:</span>
            {related.map((e) => (
              <Link
                key={e.slug}
                to={entryPath(e)}
                className="px-4 py-2 rounded-full bg-surface border border-border text-text-sub text-sm font-semibold hover:text-primary hover:border-primary/40 transition-colors"
              >
                {e.label}
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section band="surface">
        <SectionHeading title="More projects" />
        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {more.map((p) => (
            <ProjectCard key={p.key} project={p} index={PROJECTS.indexOf(p)} />
          ))}
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
