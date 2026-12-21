import { redirect } from '@sveltejs/kit';

// The docs live under /docs, as they did on cortadis.com, so every link keeps working.
export const load = () => redirect(308, '/docs');
