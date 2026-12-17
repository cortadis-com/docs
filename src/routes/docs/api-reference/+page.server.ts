// Read at build time: the page is prerendered, so the reference is whatever
// schemas/openapi.json held when the site was built. Without the file (before #178 P0
// lands) the glob matches nothing and the page says so instead of failing the build.
import { buildReference, type OpenApi } from '#lib/openapi.js';
import type { PageServerLoad } from './$types';

const found = import.meta.glob<OpenApi>('../../../../../schemas/openapi.json', { eager: true, import: 'default' });

export const load: PageServerLoad = () => {
	const doc = Object.values(found)[0];
	return { reference: doc ? buildReference(doc) : null };
};
