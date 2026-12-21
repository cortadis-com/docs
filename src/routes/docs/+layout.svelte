<!-- The docs' frame: the site shell exactly as on the home page, and in its column the article
     at the home page's left edge and measure (42rem). From 1280px, where home shows its
     section rail, one quiet rail sits on the right: search and "On this page". The docs
     sections sit in the site sidebar (and the phone menu). Nav data: #lib/docs-nav. -->
<script lang="ts">
	import { onMount } from 'svelte';
	import SiteShell from '#lib/components/SiteShell.svelte';
	import DocsOutline from '#lib/components/docs/DocsOutline.svelte';
	import DocsSearch, { docsSearch } from '#lib/components/docs/DocsSearch.svelte';
	import { docGroups } from '#lib/docs-nav.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const sections = docGroups.map((group) => ({ heading: group.label, items: group.items }));

	let article = $state<HTMLElement>();
	let scroller = $state<HTMLDivElement>();
	let mod = $state('Ctrl+');

	onMount(() => {
		if (/Mac|iPhone|iPad/.test(navigator.platform)) mod = '⌘';
	});

	function onkeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			docsSearch.open = !docsSearch.open;
		}
	}
</script>

<svelte:window {onkeydown} />

<SiteShell bind:scroller {sections} join={false} rail={false}>
	<div class="grid xl:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] xl:gap-12">
		<div bind:this={article} class="max-w-[42rem] min-w-0">
			{@render children()}
		</div>

		<aside class="hidden xl:block" aria-label="Docs">
			<div class="sticky top-23 flex max-h-[calc(100dvh-9rem)] flex-col gap-8 overflow-y-auto overscroll-contain">
				<button
					type="button"
					onclick={() => (docsSearch.open = true)}
					class="flex w-fit items-center gap-2 pt-0.5 rounded-sm text-sm text-muted transition-colors duration-150 hover:text-fg"
					aria-haspopup="dialog"
				>
					Search docs
					<span class="text-xs leading-none" aria-hidden="true">{mod}K</span>
				</button>
				<DocsOutline root={article} {scroller} />
			</div>
		</aside>
	</div>
</SiteShell>

<DocsSearch />
