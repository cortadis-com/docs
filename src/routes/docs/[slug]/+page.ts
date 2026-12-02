import { error } from '@sveltejs/kit';
import { guideBySlug, guides } from '#lib/catalog.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => guides.map((guide) => ({ slug: guide.slug }));

export const load: PageLoad = ({ params }) => {
	const guide = guideBySlug(params.slug);
	if (!guide) error(404, 'Not found');
	return { guide };
};
