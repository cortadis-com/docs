// Read at build time: the page is prerendered, so the reference is whatever
// schemas/openapi.json held when the site was built: the cortadis-com/schemas tag pinned in
// SCHEMAS_VERSION (scripts/sync-schemas). Without the file the page says so.
import { buildReference, type OpenApi } from '#lib/openapi.js';
import type { PageServerLoad } from './$types';

const found = import.meta.glob<OpenApi>('../../../../schemas/openapi.json', { eager: true, import: 'default' });

export const load: PageServerLoad = () => {
	const doc = Object.values(found)[0];
	return { reference: doc ? buildReference(doc) : null };
};
