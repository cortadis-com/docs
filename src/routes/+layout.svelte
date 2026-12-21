<script lang="ts">
	import '../app.css';
	import { setSite } from '@cortadis/ui';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The shared menu and footer link to the rest of the site on cortadis.com; /docs stays here.
	// No Sign in link, as on cortadis.com's docs pages.
	setSite({ origin: 'https://cortadis.com', local: ['/docs'] });

	const title = 'Cortadis Docs';
	const description = 'Connect an app, install the CLI, or run your own agent from code.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="preload" href="/fonts/Allo.woff2?v=50" as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href="/fonts/Newsreader.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href="/fonts/PaperMono.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://cortadis.com/og.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{@render children()}
