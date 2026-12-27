import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CheckCircle2 } from '@/components/BrandIcon';
import { smallShot, type Project } from '@/data/projects';
import { Reveal, Section, SectionHeading } from '@/components/home/Section';

type Shot = { src: string; label: string };

/** Full-screen viewer for one project's screenshots. */
function Lightbox({ shots, start, onClose }: { shots: Shot[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const n = shots.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % n);
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [n, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={shots[i].label}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-3 sm:gap-6" onClick={(e) => e.stopPropagation()}>
        {n > 1 && (
          <button
            onClick={() => setI((v) => (v - 1 + n) % n)}
            aria-label="Previous screen"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        <img
          src={shots[i].src}
          alt={shots[i].label}
          className="max-h-[80vh] max-w-[80vw] rounded-2xl shadow-2xl object-contain bg-white"
        />
        {n > 1 && (
          <button
            onClick={() => setI((v) => (v + 1) % n)}
            aria-label="Next screen"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
      <p className="mt-4 text-white font-semibold">
        {shots[i].label} <span className="text-white/50 font-medium">· {i + 1} / {n}</span>
      </p>
    </div>
  );
}

/** Screenshot inside a slim phone bezel. */
function Phone({ shot, onOpen }: { shot: Shot; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group/phone snap-start shrink-0 w-[11.5rem] sm:w-[12.5rem] text-left"
      aria-label={`View ${shot.label} full size`}
    >
      <div className="rounded-[1.75rem] bg-[#111827] p-[5px] shadow-[0_18px_40px_-18px_rgba(16,24,40,0.55)] transition-transform duration-300 group-hover/phone:-translate-y-1.5">
        <div className="relative rounded-[1.45rem] overflow-hidden bg-[#dfe8f5] aspect-[480/940]">
          <img src={shot.src} srcSet={`${smallShot(shot.src)} 320w, ${shot.src} 480w`} sizes="200px" alt={`${shot.label} screen`} loading="lazy" className="w-full h-full object-cover object-top" />
        </div>
      </div>
      <p className="mt-2.5 text-center text-sm font-semibold text-text-main">{shot.label}</p>
    </button>
  );
}

/** Wide screenshot inside a browser window frame. */
function Browser({ shot, onOpen }: { shot: Shot & { height: number }; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group/desk self-center text-left"
      aria-label={`View ${shot.label} full size`}
    >
      <div className="rounded-xl border border-border bg-[#111827] shadow-[0_18px_40px_-18px_rgba(16,24,40,0.55)] overflow-hidden transition-transform duration-300 group-hover/desk:-translate-y-1">
        <div className="flex gap-1.5 px-3 py-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <img
          src={shot.src}
          srcSet={`${smallShot(shot.src)} 800w, ${shot.src} 1400w`}
          sizes="(min-width: 1024px) 600px, 92vw"
          alt={`${shot.label} screen`}
          loading="lazy"
          width={1400}
          height={shot.height}
          className="w-full h-auto bg-[#dfe8f5]"
        />
      </div>
      <p className="mt-2.5 text-center text-sm font-semibold text-text-main">{shot.label}</p>
    </button>
  );
}

export function ProjectBlock({ project }: { project: Project }) {
  const web = project.webScreens ?? [];
  const all: Shot[] = [...(project.desktop ? [project.desktop] : []), ...web, ...project.screens];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Reveal>
      <article className="surface-card p-5 sm:p-7 hover:translate-y-0">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-10">
          <div>
            <span className="eyebrow">{project.industry}</span>
            <h3 className="mt-3 text-[1.6rem] md:text-[2rem] font-extrabold text-text-main leading-tight">
              {project.name}
            </h3>
            <p className="mt-2.5 text-text-body leading-relaxed">{project.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.platforms.map((p) => (
                <span key={p} className="tag bg-tint-blue text-text-main ring-1 ring-inset ring-border">
                  {p}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] text-text-main">
                  <CheckCircle2 className="h-5 w-5 mt-0.5" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {project.desktop && (
            <Browser shot={project.desktop} onOpen={() => setOpen(0)} />
          )}
        </div>

        {web.length > 0 && (
          <div className="mt-7 grid sm:grid-cols-2 gap-5">
            {web.map((s) => (
              <Browser key={s.src} shot={s} onOpen={() => setOpen(all.indexOf(s))} />
            ))}
          </div>
        )}

        {/* Phone screens: swipe on mobile, scroll on desktop */}
        {project.screens.length > 0 && (
          <div className="mt-7 -mx-5 sm:-mx-7 px-5 sm:px-7 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:thin]">
            {project.screens.map((s) => (
              <Phone key={s.src} shot={s} onOpen={() => setOpen(all.indexOf(s))} />
            ))}
          </div>
        )}
      </article>

      {open !== null && <Lightbox shots={all} start={open} onClose={() => setOpen(null)} />}
    </Reveal>
  );
}

/** "Projects we have built" band: one block per shipped project. */
export function ProjectScreensSection({
  projects,
  title = 'Projects we have built',
  subtitle = 'Screens from our projects. Open any screen to see it full size.',
}: {
  projects: Project[];
  title?: string;
  subtitle?: string;
}) {
  if (!projects.length) return null;
  return (
    <Section band="canvas">
      <SectionHeading eyebrow="Our Work" title={title} subtitle={subtitle} />
      <div className="space-y-8">
        {projects.map((p) => (
          <ProjectBlock key={p.key} project={p} />
        ))}
      </div>
    </Section>
  );
}
