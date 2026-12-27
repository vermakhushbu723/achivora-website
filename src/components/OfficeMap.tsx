import { MapPin } from '@/components/BrandIcon';
import { SITE } from '@/constants/site';

/**
 * Google map of the office. It starts loading with the page, and the address
 * shows in its place until the map has drawn.
 */
export default function OfficeMap({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-tint-blue ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-sm font-medium text-text-main">
        <MapPin className="h-6 w-6 text-primary" />
        {SITE.address}
      </div>
      <iframe
        title="Map of Achivora, Sector 62, Noida"
        src={SITE.mapEmbed}
        className="absolute inset-0 w-full h-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
