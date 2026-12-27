import { brandIcon, type BrandIconComponent } from '@/components/BrandIcon';

/**
 * Lets the catalogue data files reference icons by name. Names follow the
 * Lucide set; each resolves to the site's one icon style.
 */
export function icon(name: string): BrandIconComponent {
  return brandIcon(name);
}
