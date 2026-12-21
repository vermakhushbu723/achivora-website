import { colorIcon, type ColorIconComponent } from '@/components/ColorIcon';

/**
 * Lets the catalogue data files reference icons by name. Names follow the
 * Lucide set the data was written against; each resolves to a full-colour
 * glyph (see scripts/generate-color-icons.mjs).
 */
export function icon(name: string): ColorIconComponent {
  return colorIcon(name);
}
