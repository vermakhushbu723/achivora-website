import { useEffect, useState } from 'react';
import { ColorIcon } from '@/components/ColorIcon';

/** Weekly figures the mini dashboard cycles through. */
const WEEKS = [
  { bars: [38, 52, 46, 64, 58, 76, 88], visitors: '12.4k', leads: '+128%', speed: '98' },
  { bars: [44, 40, 58, 54, 70, 66, 92], visitors: '14.1k', leads: '+142%', speed: '99' },
  { bars: [30, 48, 60, 50, 72, 84, 80], visitors: '13.2k', leads: '+136%', speed: '97' },
];

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Small white card that drifts on its own rhythm. */
function Badge({
  icon,
  title,
  sub,
  className,
  delay,
}: {
  icon: string;
  title: string;
  sub: string;
  className: string;
  delay: string;
}) {
  return (
    <div
      className={`hero-drift absolute flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#e9f9f0] to-[#eef6ff] flex items-center justify-center">
        <ColorIcon name={icon} className="h-6 w-6" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[13px] font-bold text-[#160f14]">{title}</span>
        <span className="block text-[11px] font-medium text-[#5f5860]">{sub}</span>
      </span>
    </div>
  );
}

/**
 * Hero visual: a glass "live project" dashboard whose chart regrows every few
 * seconds, ringed by floating result badges. Purely decorative, and hidden
 * below the large breakpoint where the copy needs the full width.
 */
export default function HeroShowcase() {
  const [week, setWeek] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setWeek((w) => (w + 1) % WEEKS.length), 3600);
    return () => window.clearInterval(id);
  }, []);

  const data = WEEKS[week];

  return (
    <div className="relative hidden lg:block h-[28rem] animate-fade-in-up animation-delay-400" aria-hidden="true">
      {/* Dashboard window */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] rounded-2xl border border-white/15 bg-[#0c1630]/90 backdrop-blur-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/15 bg-white/[0.06]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 h-5 rounded-md bg-white/10 text-[10px] text-white/70 flex items-center px-2">
            yourbusiness.com/dashboard
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">Website traffic</p>
              <p className="font-display text-2xl font-extrabold text-white tabular-nums">{data.visitors}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#28c840]/20 px-2.5 py-1 text-[11px] font-bold text-[#7ff0a0]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#7ff0a0] opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7ff0a0]" />
              </span>
              Live
            </span>
          </div>

          {/* Bar chart: bars ease to each week's height */}
          <div className="mt-4 h-32 flex items-end gap-2.5">
            {data.bars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-primary to-primary-light transition-all duration-1000 ease-out"
                  style={{ height: `${h}%`, transitionDelay: `${i * 70}ms`, opacity: i === 6 ? 1 : 0.75 }}
                />
                <span className="text-[10px] font-semibold text-white/55">{DAYS[i]}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Leads', value: data.leads },
              { label: 'Page speed', value: data.speed },
              { label: 'Uptime', value: '99.9%' },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-lg bg-white/10 border border-white/10 px-2.5 py-2">
                <p className="text-[10px] font-semibold text-white/60">{kpi.label}</p>
                <p className="font-display text-sm font-bold text-white tabular-nums">{kpi.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Badge icon="Rocket" title="Website launched" sub="Delivered in 21 days" className="-left-2 top-2" delay="0s" />
      <Badge icon="Smartphone" title="App live on stores" sub="Android & iOS" className="-right-4 top-16" delay="1.2s" />
      <Badge icon="Bot" title="AI chatbot active" sub="Replies 24 × 7" className="-left-8 bottom-2" delay="2.1s" />
      <Badge icon="Star" title="4.9 client rating" sub="35+ projects" className="-right-4 -bottom-3" delay="0.6s" />
    </div>
  );
}
