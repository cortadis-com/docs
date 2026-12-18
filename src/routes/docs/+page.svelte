<script lang="ts">
	import AltArrowRight from '~icons/solar/alt-arrow-right-linear';
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { guides } from '#lib/catalog.js';
	import { developerNav } from '#lib/developers.js';

	const lists = [
		{
			heading: 'Guides',
			items: guides
				.filter((guide) => !guide.group)
				.map((guide) => ({ href: `/docs/${guide.slug}`, label: guide.title, lede: guide.lede }))
		},
		{ heading: 'Developers', items: developerNav }
	];
</script>

<PublicFrame title="Docs" lede="Connect an app, install the CLI, or run your own agent from code.">
	<div class="space-y-10">
		{#each lists as list (list.heading)}
			<section>
				<h2 class="display text-3xl">{list.heading}</h2>
				<ul class="mt-4 max-w-[42rem] divide-y divide-line border-y border-line">
					{#each list.items as item (item.href)}
						<li>
							<a href={item.href} class="group flex items-center gap-4 py-4">
								<span class="min-w-0 flex-1">
									<span class="block font-medium text-fg">{item.label}</span>
									<span class="mt-1 block text-sm text-muted">{item.lede}</span>
								</span>
								<AltArrowRight
									class="size-4 flex-none text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-fg"
									aria-hidden="true"
								/>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</PublicFrame>
