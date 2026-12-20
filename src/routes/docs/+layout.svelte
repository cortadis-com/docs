<!-- The docs' frame: the site shell exactly as on the home page, with the docs' own furniture
     in its column. From 1024px a slim docs column (search and the page list) sits at the
     column's left edge; from 1280px "On this page" sits on the right. Narrower, the page list
     is a select above the article. Nav data: #lib/docs-nav. -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import AltArrowDown from '~icons/solar/alt-arrow-down-linear';
	import Magnifier from '~icons/solar/magnifier-linear';
	import SiteShell from '#lib/components/SiteShell.svelte';
	import DocsOutline from '#lib/components/docs/DocsOutline.svelte';
	import DocsSearch from '#lib/components/docs/DocsSearch.svelte';
	import DocsSidebar from '#lib/components/docs/DocsSidebar.svelte';
	import { docGroups } from '#lib/docs-nav.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let searchOpen = $state(false);
	let article = $state<HTMLElement>();
	let scroller = $state<HTMLDivElement>();
	let mod = $state('Ctrl');

	const path = $derived(page.url.pathname.replace(/(.)\/$/, '$1'));

	onMount(() => {
		if (/Mac|iPhone|iPad/.test(navigator.platform)) mod = '⌘';
	});

	function onkeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			searchOpen = !searchOpen;
		}
	}
</script>

<svelte:window {onkeydown} />

<SiteShell bind:scroller join={false} rail={false}>
	<div class="grid gap-10 lg:grid-cols-[9rem_minmax(0,1fr)] xl:grid-cols-[9rem_minmax(0,1fr)_9rem]">
		<aside class="hidden lg:block" aria-label="Docs">
			<div class="sticky top-24 max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain p-1 -m-1">
				<DocsSidebar {mod} onsearch={() => (searchOpen = true)} />
			</div>
		</aside>

		<div bind:this={article} class="max-w-[42rem] min-w-0">
			<!-- Below 1024px: the section's pages as a select, and search, above the article. -->
			<div class="mb-8 flex items-end gap-2 lg:hidden">
				<label class="flex min-w-0 flex-1 flex-col gap-1.5">
					<span class="text-xs text-muted">In this section</span>
					<span class="relative">
						<select
							value={path}
							onchange={(event) => goto(event.currentTarget.value)}
							class="h-10 w-full appearance-none rounded-md border border-line bg-bg pr-9 pl-3 text-base text-fg sm:text-sm"
						>
							{#each docGroups as group (group.id)}
								<optgroup label={group.label}>
									{#each group.items as item (item.href)}
										<option value={item.href}>{item.label}</option>
									{/each}
								</optgroup>
							{/each}
						</select>
						<AltArrowDown
							class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
							aria-hidden="true"
						/>
					</span>
				</label>
				<button
					type="button"
					onclick={() => (searchOpen = true)}
					class="grid size-10 flex-none place-items-center rounded-md border border-line text-muted transition-colors hover:text-fg"
					aria-label="Search docs"
					aria-haspopup="dialog"
				>
					<Magnifier class="size-4" aria-hidden="true" />
				</button>
			</div>

			{@render children()}
		</div>

		<aside class="hidden xl:block" aria-label="On this page">
			<div class="sticky top-24 max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain">
				<DocsOutline root={article} {scroller} />
			</div>
		</aside>
	</div>
</SiteShell>

<DocsSearch bind:open={searchOpen} />
