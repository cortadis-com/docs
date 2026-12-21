<script lang="ts">
	import AltArrowRight from '~icons/solar/alt-arrow-right-linear';
	import DocsHeading from '#lib/components/docs/DocsHeading.svelte';
	import DocsPage from '#lib/components/docs/DocsPage.svelte';
	import { DOCS_HOME, docGroups } from '#lib/docs-nav.js';

	// The same groups as the sidebar, less this page.
	const lists = docGroups.map((group) => ({ ...group, items: group.items.filter((item) => item !== DOCS_HOME) }));
</script>

<DocsPage title="Docs" lede={DOCS_HOME.lede}>
	<div class="space-y-12">
		{#each lists as list (list.id)}
			<section>
				<DocsHeading id={list.id} class="display text-3xl">{list.label}</DocsHeading>
				<ul class="mt-4 divide-y divide-line border-y border-line">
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
</DocsPage>
