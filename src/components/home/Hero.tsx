import { useNavigate } from '@tanstack/react-router';
import { HERO } from '@/constants/site';
import HeroSlider from './HeroSlider';
import HeroShowcase from './HeroShowcase';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[56vh] lg:min-h-[66vh] flex items-center overflow-hidden py-10 lg:py-12 bg-[rgb(var(--c-band-dark))]">
      {/* Sliding photography; the dark band underneath shows while the first
          image loads, so the section never flashes empty. */}
      <HeroSlider />

      {/* Readability scrim — darker on the left where the copy sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220]/80 via-[#0b1220]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1220]/45 to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          {/* Copy */}
          <div>
            <p className="inline-flex items-center gap-2 uppercase text-white/90 font-bold tracking-[0.1em] sm:tracking-[0.16em] text-[10.5px] sm:text-xs animate-fade-in-up">
              <span className="w-6 h-0.5 bg-primary rounded-full" />
              {HERO.eyebrow}
            </p>

            <h1 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.6rem] font-extrabold text-white leading-[1.08] [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] animate-fade-in-up animation-delay-200">
              Web, App &amp; Software
              <span className="block text-primary-light">Development Company in India</span>
            </h1>

            <p className="hidden md:block mt-5 text-[1.1875rem] leading-[1.6] text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.4)] max-w-xl animate-fade-in-up animation-delay-400">
              {HERO.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 animate-fade-in-up animation-delay-600">
              <button onClick={() => navigate({ to: HERO.primaryCta.path })} className="btn-primary">
                {HERO.primaryCta.label}
              </button>
              <button
                onClick={() => navigate({ to: HERO.secondaryCta.path })}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-white/50 text-white text-sm font-semibold rounded-full backdrop-blur-sm bg-white/5 hover:bg-white hover:text-text-main transition-all duration-200"
              >
                {HERO.secondaryCta.label}
              </button>
            </div>
          </div>

          {/* Live project dashboard */}
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
