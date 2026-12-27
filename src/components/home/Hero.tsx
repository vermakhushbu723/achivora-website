import { Link } from '@tanstack/react-router';
import { HERO } from '@/constants/site';
import { OFFER, offerIsLive } from '@/constants/offer';
import { PROJECTS } from '@/data/projects';
import HeroBackdrop from '@/components/media/HeroBackdrop';

const SHOTS = {
  desktop: '/showcase/projects/employee-portal-admin.webp',
  desktopSmall: '/showcase/projects/sm/employee-portal-admin.webp',
  left: '/showcase/projects/sm/whatsapp-sender-1.webp',
  right: '/showcase/projects/sm/jyotessa-2.webp',
};

const PHONE = 'absolute h-auto rounded-[9%/4.6%] border-[3px] lg:border-4 border-[#0b1326] shadow-2xl bg-white';

/**
 * Home hero. The headline is plain text with no entrance animation, so it is
 * readable on the first paint, and the visual is made of our own products.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0f2450] py-7 lg:py-14">
      <HeroBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-7 lg:gap-12 items-center">
        <div>
          <h1 className="text-[2rem] sm:text-[2.7rem] lg:text-[3.4rem] font-extrabold text-white leading-[1.08]">{HERO.h1}</h1>
          <p className="mt-3 lg:mt-5 text-[15px] lg:text-[1.1875rem] leading-[1.55] text-white/85 max-w-xl">{HERO.body}</p>

          <div className="mt-5 lg:mt-7 flex flex-wrap gap-2.5">
            <Link to={HERO.secondaryCta.path} className="btn-primary lg:px-8 lg:py-3.5 lg:text-base">
              {HERO.secondaryCta.label}
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-6 py-2.5 lg:px-8 lg:py-3.5 border border-white/50 text-white text-sm lg:text-base font-semibold rounded-full hover:bg-white hover:text-[#13213f] transition-colors"
            >
              See our work
            </Link>
          </div>

          <p className="mt-4 text-sm text-white/85">
            {`${PROJECTS.length} real projects to open. Written estimate in 2 working days.`}
            {offerIsLive() && (
              <>
                {' '}
                <Link to={OFFER.path} className="font-bold text-[#ffd071] underline underline-offset-4">
                  30% OFF this New Year
                </Link>
              </>
            )}
          </p>
        </div>

        {/* Our own software: admin panel behind, two mobile apps in front */}
        <div className="relative w-full max-w-[34rem] mx-auto aspect-[16/8.4] lg:aspect-[16/12] overflow-hidden lg:overflow-visible">
          <img
            src={SHOTS.desktop}
            srcSet={`${SHOTS.desktopSmall} 800w, ${SHOTS.desktop} 1400w`}
            sizes="(min-width: 600px) 544px, 92vw"
            alt="Employee portal admin dashboard built by Achivora"
            width={1400}
            height={428}
            fetchPriority="high"
            className="absolute inset-x-0 top-0 lg:top-[8%] w-full h-auto rounded-lg border-2 lg:border-4 border-[#0b1326] shadow-2xl bg-white"
          />
          <img
            src={SHOTS.left}
            alt="WhatsApp campaign tool built by Achivora"
            width={480}
            height={940}
            className={`${PHONE} w-[25%] lg:w-[30%] left-[16%] lg:left-[12%] top-[30%] lg:top-[24%]`}
          />
          <img
            src={SHOTS.right}
            alt="Jyotessa shopping app built by Achivora"
            width={480}
            height={940}
            className={`${PHONE} w-[25%] lg:w-[30%] right-[16%] lg:right-[12%] top-[20%] lg:top-[32%]`}
          />
        </div>
      </div>
    </section>
  );
}
