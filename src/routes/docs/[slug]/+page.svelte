<script lang="ts">
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { guides } from '#lib/catalog.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const guide = $derived(data.guide);
</script>

<PublicFrame title={guide.title} lede={guide.lede}>
	<article class="space-y-8">
		{#each guide.sections as section (section.heading)}
			<section>
				<h2 class="text-2xl">{section.heading}</h2>
				{#each section.paragraphs as paragraph, i (i)}
					<p class="mt-3 text-muted">{paragraph}</p>
				{/each}
			</section>
		{/each}
	</article>
	<nav class="mt-12 flex flex-wrap gap-2" aria-label="Guides">
		{#each guides as item (item.slug)}
			<a
				href="/docs/{item.slug}"
				aria-current={item.slug === guide.slug ? 'page' : undefined}
				class="rounded-full px-3 py-1 text-sm {item.slug === guide.slug ? 'bg-fg text-bg' : 'bg-tint text-muted'}"
			>{item.title}</a>
		{/each}
	</nav>
</PublicFrame>
