import { entriesIn, entryPath, type CatalogEntry } from '@/data/catalog';
import { PROJECTS, projectPath, type Project } from '@/data/projects';

/**
 * Primary navigation. The dropdowns are built from the catalogue and the
 * project list, so a page added there appears here without a second edit.
 */

export interface MegaLink {
  label: string;
  path: string;
}

export interface MegaColumn {
  title?: string;
  path?: string;
  links: MegaLink[];
}

export interface MegaMenu {
  label: string;
  /** The "view all" destination behind the top-level nav item. */
  path: string;
  /** Wording of that link. Defaults to "View all <label>". */
  viewAll?: string;
  columns: MegaColumn[];
}

const links = (entries: readonly CatalogEntry[]) =>
  entries.map((e) => ({ label: e.label, path: entryPath(e) }));

/** The first few projects of a kind; the rest are behind "See more". */
const isStore = (p: Project) => p.slugs.includes('e-commerce-development');
const projectLinks = (projects: Project[]) =>
  projects.slice(0, 3).map((p) => ({ label: p.name, path: projectPath(p) }));

const industries = links(entriesIn('industries'));
const third = Math.ceil(industries.length / 3);

export const MEGA_MENUS: MegaMenu[] = [
  {
    label: 'Services',
    path: '/services',
    columns: [
      { title: 'Services', path: '/services', links: links(entriesIn('services')) },
      { title: 'Business Solutions', path: '/solutions', links: links(entriesIn('solutions')) },
    ],
  },
  {
    label: 'Industries',
    path: '/industries',
    columns: [0, 1, 2].map((i) => ({ links: industries.slice(i * third, (i + 1) * third) })),
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    viewAll: 'See more projects',
    columns: [
      { title: 'Online Stores', path: '/portfolio', links: projectLinks(PROJECTS.filter(isStore)) },
      { title: 'Apps & Software', path: '/portfolio', links: projectLinks(PROJECTS.filter((p) => !isStore(p))) },
    ],
  },
];

/** Plain links that sit after the dropdowns. */
export const NAV_LINKS: MegaLink[] = [
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];
