import { Award, Heart, Target } from '@/components/BrandIcon';
import { FACTS, SITE, VALUE_PROP } from '@/constants/site';
import { PROJECTS } from '@/data/projects';
import { ProjectCover } from '@/components/showcase/ProjectCard';
import { Reveal, Section, SectionHeading } from '@/components/home/Section';
import ProcessSteps from '@/components/home/ProcessSteps';
import ServicesGrid from '@/components/home/ServicesGrid';
import BuildTogether from '@/components/home/BuildTogether';
import PageHero from '@/components/PageHero';
import { usePageMeta } from '@/hooks/usePageMeta';

const VALUES = [
  {
    icon: Target,
    title: 'Business first',
    description: 'We start from the outcome you need and pick the technology after, not before.',
  },
  {
    icon: Award,
    title: 'Quality you can see',
    description: 'Code review, testing and a working demo every two weeks — no surprises at the end.',
  },
  {
    icon: Heart,
    title: 'Long-term partners',
    description: 'We stay on after launch for support, updates and new features.',
  },
];

export default function AboutPage() {
  usePageMeta({
    title: 'About Achivora | Software Development Team in India',
    description:
      'Meet Achivora, a web, app and software team building for startups and growing businesses across India since 2024.',
    path: '/about',
  });

  return (
    <div>
      <PageHero
        title="About Achivora"
        crumbs={[{ label: 'About' }]}
        subtitle="A web, app and software development team in Noida, building digital products for businesses across India."
        visual={
          <dl className="grid grid-cols-2 gap-4">
            {FACTS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end rounded-2xl bg-white/10 ring-1 ring-white/15 p-6">
                <dt className="mt-1.5 text-sm text-white/80">{s.label}</dt>
                <dd className="font-display text-4xl font-extrabold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section band="surface">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <Reveal variant="left">
            <div className="rounded-2xl overflow-hidden shadow-card border border-border aspect-[16/10]">
              <ProjectCover project={PROJECTS[0]} />
            </div>
          </Reveal>

          <Reveal variant="right">
            <h2 className="text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] font-extrabold text-text-main leading-tight">
              Your technology partner since 2024
            </h2>
            {VALUE_PROP.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-text-sub leading-relaxed">
                {p}
              </p>
            ))}

            <p className="mt-4 text-sm font-semibold text-text-main">{`${SITE.legalName}, ${SITE.address}`}</p>

            {/* Wide screens show these in the banner instead. */}
            <dl className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-4 mt-7">
              {FACTS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-black text-primary tabular-nums">
                    {s.value}
                  </dd>
                  <dd className="text-xs text-text-sub mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      <Section band="canvas">
        <SectionHeading title="What you can expect" />
        <div className="grid sm:grid-cols-3 gap-6">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="surface-card h-full p-5">
                <span className="w-12 h-12 bg-job-tag-bg rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="h-6 w-6 text-primary" />
                </span>
                <h3 className="text-[1.25rem] font-bold text-text-main mb-2">{v.title}</h3>
                <p className="text-text-sub text-[15px] leading-relaxed">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ProcessSteps />

      <ServicesGrid />

      <BuildTogether />
    </div>
  );
}
