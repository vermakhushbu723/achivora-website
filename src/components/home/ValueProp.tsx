import { CheckCircle2 } from '@/components/BrandIcon';
import { FACTS, VALUE_PROP } from '@/constants/site';
import { Reveal, Section } from './Section';

export default function ValueProp() {
  return (
    <Section band="canvas">
      <div className="grid lg:grid-cols-2 gap-6 items-center">
        <Reveal variant="left">
          <span className="eyebrow">{VALUE_PROP.eyebrow}</span>
          <h2 className="mt-3 text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] font-extrabold text-text-main leading-tight">
            {VALUE_PROP.title}
          </h2>
          {VALUE_PROP.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-text-sub leading-relaxed">
              {p}
            </p>
          ))}

          <ul className="mt-6 space-y-3">
            {VALUE_PROP.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                <span className="text-text-main text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Stats panel */}
        <Reveal variant="right">
          <div
            className="relative rounded-2xl bg-primary-gradient p-6 shadow-card-hover overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />

            <dl className="relative grid grid-cols-2 gap-px bg-white/15 rounded-2xl overflow-hidden">
              {FACTS.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse text-center px-2 py-7 bg-[#0c5f4a]/30">
                  <dt className="text-white/85 text-sm font-medium mt-2">{fact.label}</dt>
                  <dd className="text-3xl lg:text-4xl font-black text-white leading-none">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
