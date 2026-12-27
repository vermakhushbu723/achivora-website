/**
 * Backdrop for a page hero: a fine dot grid and two brand glows over the
 * section's own dark gradient. Drop it as the first child of any
 * `relative … overflow-hidden` hero section.
 */
export default function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#0a1430] via-[#0f2450] to-[#0f5a5e]" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1.4px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(100deg, transparent 25%, #000)',
          WebkitMaskImage: 'linear-gradient(100deg, transparent 25%, #000)',
        }}
      />
      <div className="absolute -top-32 right-[8%] w-96 h-96 rounded-full bg-primary/40 blur-3xl" />
      <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-[#29abe2]/20 blur-3xl" />
    </div>
  );
}
