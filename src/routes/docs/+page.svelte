<script lang="ts">
	import AltArrowRight from '~icons/solar/alt-arrow-right-linear';
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { guides } from '#lib/catalog.js';
</script>

<PublicFrame title="Docs" lede="Connect an app, install the CLI, or see how the round table decides who answers.">
	<ul class="max-w-[42rem] divide-y divide-line border-y border-line">
		{#each guides as guide (guide.slug)}
			<li>
				<a href="/docs/{guide.slug}" class="group flex items-center gap-4 py-4">
					<span class="min-w-0 flex-1">
						<span class="block font-medium text-fg">{guide.title}</span>
						<span class="mt-1 block text-sm text-muted">{guide.lede}</span>
					</span>
					<AltArrowRight
						class="size-4 flex-none text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-fg"
						aria-hidden="true"
					/>
				</a>
			</li>
		{/each}
	</ul>
</PublicFrame>
