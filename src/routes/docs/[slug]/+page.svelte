<script lang="ts">
	import GuideBlock from '#lib/components/GuideBlock.svelte';
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { docsSections, guides } from '#lib/catalog.js';
	import { developerNav } from '#lib/developers.js';
	import Callout from '#lib/ui/Callout.svelte';
	import TabNav from '#lib/ui/TabNav.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const guide = $derived(data.guide);
	const tabs = $derived(
		guide.group === 'developers'
			? developerNav.map(({ href, label }) => ({ href, label }))
			: guides.filter((item) => !item.group).map((item) => ({ href: `/docs/${item.slug}`, label: item.title }))
	);
</script>

<PublicFrame sections={docsSections} title={guide.title} lede={guide.lede}>
	{#if guide.preview}
		<div class="mb-8"><Callout tone="warn">{guide.preview}</Callout></div>
	{/if}
	<article class="space-y-8">
		{#each guide.sections as section (section.heading)}
			<section>
				<h2 class="display text-3xl">{section.heading}</h2>
				{#each section.paragraphs as block, i (i)}
					<GuideBlock {block} />
				{/each}
			</section>
		{/each}
	</article>
	<div class="mt-12">
		<TabNav label={guide.group === 'developers' ? 'Developer docs' : 'Guides'} current="/docs/{guide.slug}" {tabs} />
	</div>
</PublicFrame>
