<script lang="ts">
	import GuideBlock from '#lib/components/GuideBlock.svelte';
	import InlineText from '#lib/components/InlineText.svelte';
	import DocsHeading from '#lib/components/docs/DocsHeading.svelte';
	import DocsPage from '#lib/components/docs/DocsPage.svelte';
	import { slugify } from '#lib/docs-nav.js';
	import Callout from '#lib/ui/Callout.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const guide = $derived(data.guide);
</script>

<DocsPage title={guide.title} lede={guide.lede}>
	{#if guide.preview}
		<div class="mb-8"><Callout tone="neutral"><InlineText text={guide.preview} /></Callout></div>
	{/if}
	<article class="space-y-10">
		{#each guide.sections as section (section.heading)}
			<section>
				<DocsHeading id={slugify(section.heading)} class="display text-3xl">{section.heading}</DocsHeading>
				{#each section.paragraphs as block, i (i)}
					<GuideBlock {block} />
				{/each}
			</section>
		{/each}
	</article>
</DocsPage>
