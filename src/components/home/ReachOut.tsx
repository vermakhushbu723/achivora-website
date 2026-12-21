import { MapPin, ShieldCheck } from '@/components/ColorIcon';
import { SITE } from '@/constants/site';
import EnquiryForm from '@/components/EnquiryForm';
import { Reveal, Section } from './Section';

export default function ReachOut() {
  return (
    <Section id="reach-out" band="surface">
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Reveal variant="left">
          <span className="eyebrow">Reach Out</span>
          <h2 className="mt-2.5 text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] font-extrabold text-text-main leading-tight">
            Partnering for Business Success
          </h2>
          <p className="mt-4 text-base text-text-sub leading-relaxed">
            Let our experts discover the right solution for you. Share a brief and
            you will have a written estimate and timeline within two working days.
          </p>

          <div className="mt-6 space-y-3">
            {SITE.offices.map((office) => (
              <div key={office.country} className="surface-card p-5 flex gap-4 group">
                <span className="icon-tile">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <p className="font-bold text-text-main text-sm">{office.country}</p>
                  <p className="text-text-sub text-sm mt-0.5">{office.address}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-remote-bg">
            <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" />
            <p className="text-sm text-text-main">
              Your ideas are fully protected under our Non-Disclosure Agreement.
            </p>
          </div>
        </Reveal>

        <Reveal variant="right">
          <EnquiryForm source="home-reach-out" />
        </Reveal>
      </div>
    </Section>
  );
}
