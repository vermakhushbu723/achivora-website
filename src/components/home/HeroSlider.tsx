import { useEffect, useState } from 'react';
import { photo, type PhotoKey } from '@/constants/media';

const SLIDES: { key: PhotoKey; alt: string }[] = [
  { key: 'teamStandup', alt: 'Achivora team planning a product sprint' },
  { key: 'laptopWork', alt: 'Developer building a website on a laptop' },
  { key: 'mobileApp', alt: 'Mobile app design on a smartphone' },
  { key: 'dataChart', alt: 'Analytics dashboard with live business data' },
  { key: 'officeMeeting', alt: 'Client meeting in a modern office' },
];

const INTERVAL = 5000;

/**
 * Hero photo carousel. Each slide enters from the left and pushes the current
 * one out to the right, so the motion reads left to right. Slides are stacked
 * absolutely and only the incoming/outgoing pair animates; the rest wait off
 * screen on the left, which keeps the loop seamless without cloned slides.
 */
export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const n = SLIDES.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % n);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [n, active]);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {SLIDES.map((s, k) => {
          const pos = (k - active + n) % n;
          const isCurrent = pos === 0;
          const isLeaving = pos === n - 1;
          const x = isCurrent ? '0%' : isLeaving ? '100%' : '-100%';
          return (
            <div
              key={s.key}
              className="absolute inset-0"
              style={{
                transform: `translate3d(${x},0,0)`,
                transition: isCurrent || isLeaving ? 'transform 1100ms cubic-bezier(0.65,0,0.35,1)' : 'none',
              }}
            >
              <img
                src={photo(s.key, 2400)}
                alt={s.alt}
                loading={k === 0 ? 'eager' : 'lazy'}
                fetchPriority={k === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {SLIDES.map((s, k) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setActive(k)}
            aria-label={`Show slide ${k + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              k === active ? 'w-6 bg-primary' : 'w-1.5 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </>
  );
}
