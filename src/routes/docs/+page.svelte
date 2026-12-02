<script lang="ts">
	import PublicFrame from '#lib/components/PublicFrame.svelte';
	import { guides } from '#lib/catalog.js';
</script>

<PublicFrame title="Docs" lede="Link an agent, install the CLI, or see how the round table decides who answers.">
	<ul class="space-y-3">
		{#each guides as guide (guide.slug)}
			<li>
				<a href="/docs/{guide.slug}" class="shell block transition-colors duration-150 hover:bg-subtle">
					<span class="panel block p-5">
						<span class="font-medium text-fg">{guide.title}</span>
						<span class="mt-1 block text-sm text-muted">{guide.lede}</span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</PublicFrame>
