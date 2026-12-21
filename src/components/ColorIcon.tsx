import { useId, type CSSProperties, type ReactElement } from 'react';
import { COLOR_ICONS } from './colorIcons.data';

export interface ColorIconProps {
  className?: string;
  style?: CSSProperties;
  /** Accepted so call sites written for Lucide (e.g. `fill`) still compile. */
  [prop: string]: unknown;
}

export type ColorIconComponent = (props: ColorIconProps) => ReactElement;

/**
 * Full-colour icon. Takes the same names and sizing classes as the Lucide
 * glyphs it replaces; colour classes are simply ignored, since the artwork
 * carries its own palette.
 */
export function ColorIcon({ name, className = 'h-5 w-5', style }: ColorIconProps & { name: string }) {
  const icon = COLOR_ICONS[name] ?? COLOR_ICONS.Sparkles;
  // Gradient ids inside the artwork are document-global, so each instance
  // gets its own suffix or the second copy of an icon would paint the first's.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const body = icon.body
    .replace(/id="([^"]+)"/g, `id="$1-${uid}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`)
    .replace(/href="#([^"]+)"/g, `href="#$1-${uid}"`);
  return (
    <svg
      viewBox={`0 0 ${icon.w} ${icon.h}`}
      className={`shrink-0 ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

const cache: Record<string, ColorIconComponent> = {};

/** Component for a name, stable across renders. */
export function colorIcon(name: string): ColorIconComponent {
  return (cache[name] ??= (props: ColorIconProps) => <ColorIcon name={name} className={props.className} style={props.style} />);
}

/* Named exports so a page can swap `from 'lucide-react'` for this module. */
export const Award = colorIcon('Award');
export const Briefcase = colorIcon('Briefcase');
export const CalendarDays = colorIcon('CalendarDays');
export const CheckCircle2 = colorIcon('CheckCircle2');
export const Clock = colorIcon('Clock');
export const Database = colorIcon('Database');
export const FileText = colorIcon('FileText');
export const Heart = colorIcon('Heart');
export const Mail = colorIcon('Mail');
export const MapPin = colorIcon('MapPin');
export const MessageCircle = colorIcon('MessageCircle');
export const Phone = colorIcon('Phone');
export const Rocket = colorIcon('Rocket');
export const Server = colorIcon('Server');
export const Shield = colorIcon('Shield');
export const ShieldCheck = colorIcon('ShieldCheck');
export const Star = colorIcon('Star');
export const Target = colorIcon('Target');
export const TrendingUp = colorIcon('TrendingUp');
export const Users = colorIcon('Users');
