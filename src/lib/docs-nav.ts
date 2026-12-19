// The docs' one map. The sidebar, the drawer, breadcrumbs, previous/next links, search and
// the /docs index all read from here, and it reads from the catalog, so a guide added there
// shows up everywhere at once.

import { guides } from './catalog.js';
import { developerNav } from './developers.js';
import { WAITLIST_URL } from './site.js';

export type DocLink = { href: string; label: string; lede: string };
export type DocGroup = { id: string; label: string; items: DocLink[] };

/** A heading's anchor id. Pages and the search index both use it, so links always land. */
export function slugify(text: string) {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export const DOCS_HOME: DocLink = {
	href: '/docs',
	label: 'Introduction',
	lede: 'Connect an app, install the CLI, or run your own agent from code.'
};

export const docGroups: DocGroup[] = [
	{
		id: 'getting-started',
		label: 'Getting started',
		items: [
			DOCS_HOME,
			...guides
				.filter((guide) => !guide.group)
				.map((guide) => ({ href: `/docs/${guide.slug}`, label: guide.title, lede: guide.lede }))
		]
	},
	{ id: 'developers', label: 'Developers', items: developerNav }
];

/** Every page in reading order, for previous and next. */
export const docPages = docGroups.flatMap((group) => group.items.map((item) => ({ ...item, group })));

export function docPage(path: string) {
	const clean = path.length > 1 ? path.replace(/\/$/, '') : path;
	const index = docPages.findIndex((item) => item.href === clean);
	if (index === -1) return null;
	return { page: docPages[index], prev: docPages[index - 1], next: docPages[index + 1] };
}

/** What search looks through: each page's title, and each of its section headings. */
export type SearchEntry = { href: string; title: string; page: string; group: string; heading: boolean };

export const searchIndex: SearchEntry[] = docPages.flatMap((item) => {
	const entry = { href: item.href, title: item.label, page: item.label, group: item.group.label, heading: false };
	const guide = guides.find((g) => `/docs/${g.slug}` === item.href);
	const sections = (guide?.sections ?? []).map((section) => ({
		href: `${item.href}#${slugify(section.heading)}`,
		title: section.heading,
		page: item.label,
		group: item.group.label,
		heading: true
	}));
	return [entry, ...sections];
});

/** The rest of the site, in the docs' top bar and drawer. */
export const siteLinks = [
	{ href: '/', label: 'Home' },
	{ href: '/pricing', label: 'Pricing' },
	{ href: '/changelog', label: 'Changelog' }
];

export { WAITLIST_URL };
