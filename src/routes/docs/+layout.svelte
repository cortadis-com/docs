<!-- The docs' frame, in place of the marketing sidebar. A sticky top bar over three columns:
     the page list (from 1024px), the article, and "On this page" (from 1280px). Below
     1024px the page list moves into a drawer opened from the bar. Nav data: #lib/docs-nav. -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { afterNavigate } from '$app/navigation';
	import Hamburger from '~icons/solar/hamburger-menu-linear';
	import Magnifier from '~icons/solar/magnifier-linear';
	import CloseCircle from '~icons/solar/close-circle-bold';
	import Logo from '#lib/components/Logo.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import DocsOutline from '#lib/components/docs/DocsOutline.svelte';
	import DocsSearch from '#lib/components/docs/DocsSearch.svelte';
	import DocsSidebar from '#lib/components/docs/DocsSidebar.svelte';
	import { siteLinks, WAITLIST_URL } from '#lib/docs-nav.js';
	import { createProvidersQuery } from '#lib/queries.js';
	import Kbd from '#lib/ui/Kbd.svelte';
	import { scrimClass } from '#lib/ui/dialog.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Sign in shows only once the API says sign-in is open, as on the marketing pages.
	const signIn = createProvidersQuery();

	let drawerOpen = $state(false);
	let searchOpen = $state(false);
	let article = $state<HTMLElement>();
	let mod = $state('Ctrl');

	onMount(() => {
		if (/Mac|iPhone|iPad/.test(navigator.platform)) mod = '⌘';
	});

	afterNavigate(() => {
		drawerOpen = false;
	});

	function onkeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			drawerOpen = false;
			searchOpen = !searchOpen;
		}
	}
</script>

<svelte:window {onkeydown} />

{#snippet account(onpick?: () => void)}
	{#if signIn.data?.open}
		<a href="/signin" onclick={onpick} class="rounded-md px-2.5 py-1.5 text-sm text-muted hover:text-fg">Sign in</a>
	{/if}
	<a
		href={WAITLIST_URL}
		onclick={onpick}
		class="rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium whitespace-nowrap text-on-accent hover:bg-accent-hover"
		>Join the waitlist</a
	>
{/snippet}

<a
	href="#docs-content"
	class="sr-only z-50 rounded-md bg-bg px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a
>

<header class="sticky top-0 z-30 h-14 border-b border-line bg-bg/90 backdrop-blur-md">
	<div class="mx-auto flex h-full max-w-[90rem] items-center gap-4 px-4 sm:px-6">
		<a href="/docs" class="-m-1.5 flex flex-none items-center gap-2.5 rounded-md p-1.5" aria-label="Cortadis Docs">
			<Logo class="h-[1.125rem] w-auto" />
			<span class="border-l border-line pl-2.5 text-sm font-medium text-muted" aria-hidden="true">Docs</span>
		</a>

		<!-- Desktop: a search field that opens the dialog, the site links and the account links. -->
		<div class="hidden min-w-0 flex-1 items-center justify-end gap-4 lg:flex">
			<button
				type="button"
				onclick={() => (searchOpen = true)}
				class="flex h-9 w-full max-w-72 items-center gap-2.5 rounded-full border border-line bg-tint/50 pr-2 pl-3.5 text-sm text-muted transition-colors hover:bg-tint hover:text-fg"
				aria-haspopup="dialog"
			>
				<Magnifier class="size-4 flex-none" aria-hidden="true" />
				<span class="flex-1 text-left">Search docs</span>
				<span class="flex gap-0.5" aria-hidden="true"><Kbd>{mod}</Kbd><Kbd>K</Kbd></span>
			</button>
			<nav aria-label="Site" class="flex items-center gap-1">
				{#each siteLinks as link (link.href)}
					<a href={link.href} class="rounded-md px-2.5 py-1.5 text-sm text-muted hover:text-fg">{link.label}</a>
				{/each}
			</nav>
			<div class="flex items-center gap-2">{@render account()}</div>
		</div>

		<!-- Phones and tablets: search and the drawer. -->
		<div class="ml-auto flex items-center gap-1 lg:hidden">
			<button
				type="button"
				onclick={() => (searchOpen = true)}
				class="grid size-9 place-items-center rounded-full text-fg transition-colors hover:bg-tint"
				aria-label="Search docs"
				aria-haspopup="dialog"
			>
				<Magnifier class="size-5" aria-hidden="true" />
			</button>
			<button
				type="button"
				onclick={() => (drawerOpen = true)}
				class="grid size-9 place-items-center rounded-full text-fg transition-colors hover:bg-tint"
				aria-label="Open docs menu"
				aria-expanded={drawerOpen}
				aria-haspopup="dialog"
			>
				<Hamburger class="size-5" aria-hidden="true" />
			</button>
		</div>
	</div>
</header>

<div class="mx-auto flex max-w-[90rem] min-w-0">
	<aside
		class="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[260px] flex-none overflow-y-auto overscroll-contain border-r border-line px-4 py-8 lg:block"
		aria-label="Docs pages"
	>
		<DocsSidebar />
	</aside>

	<div class="flex min-w-0 flex-1 justify-center gap-12 px-4 sm:px-6 lg:px-12">
		<main id="docs-content" bind:this={article} class="w-full max-w-[44rem] min-w-0 pt-8 pb-12 lg:pt-10" tabindex="-1">
			{@render children()}
			<div class="mt-20"><SiteFooter /></div>
		</main>

		<aside
			class="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 flex-none overflow-y-auto py-10 xl:block"
			aria-label="On this page"
		>
			<DocsOutline root={article} />
		</aside>
	</div>
</div>

<DocsSearch bind:open={searchOpen} />

<Dialog.Root bind:open={drawerOpen}>
	<Dialog.Portal>
		<Dialog.Overlay class={scrimClass} />
		<Dialog.Content
			class="sheet sheet-left fixed inset-y-2 left-2 z-50 flex w-[min(20rem,calc(100%-3rem))] flex-col rounded-2xl bg-bg shadow-[var(--dialog-shadow)] outline-none"
		>
			<div class="flex items-center gap-3 border-b border-line px-4 py-3">
				<Dialog.Title class="flex-1 font-sans text-base font-medium">Docs</Dialog.Title>
				<Dialog.Close
					class="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-tint hover:text-fg"
					aria-label="Close menu"
				>
					<CloseCircle class="size-5" aria-hidden="true" />
				</Dialog.Close>
			</div>
			<div class="min-h-0 flex-1 overflow-y-auto px-3 py-4">
				<DocsSidebar onpick={() => (drawerOpen = false)} />
				<nav aria-label="Site" class="mt-6 flex flex-col gap-px border-t border-line pt-4">
					{#each siteLinks as link (link.href)}
						<a
							href={link.href}
							onclick={() => (drawerOpen = false)}
							class="rounded-md px-2.5 py-1.5 text-sm text-muted hover:bg-tint hover:text-fg">{link.label}</a
						>
					{/each}
				</nav>
				<div class="mt-4 flex flex-wrap items-center gap-2 px-1">{@render account(() => (drawerOpen = false))}</div>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
