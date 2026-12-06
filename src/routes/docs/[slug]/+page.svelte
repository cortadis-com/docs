<script lang="ts">
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { guides } from '#lib/catalog.js';
	import TabNav from '#lib/ui/TabNav.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const guide = $derived(data.guide);
</script>

<PublicFrame title={guide.title} lede={guide.lede}>
	<article class="space-y-8">
		{#each guide.sections as section (section.heading)}
			<section>
				<h2 class="display text-3xl">{section.heading}</h2>
				{#each section.paragraphs as paragraph, i (i)}
					<p class="mt-3 text-muted">{paragraph}</p>
				{/each}
			</section>
		{/each}
	</article>
	<div class="mt-12">
		<TabNav
			label="Guides"
			current="/docs/{guide.slug}"
			tabs={guides.map((item) => ({ href: `/docs/${item.slug}`, label: item.title }))}
		/>
	</div>
</PublicFrame>
