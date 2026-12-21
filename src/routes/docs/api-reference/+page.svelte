<script lang="ts">
	import DocsHeading from '#lib/components/docs/DocsHeading.svelte';
	import DocsPage from '#lib/components/docs/DocsPage.svelte';
	import Callout from '#lib/ui/Callout.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const reference = $derived(data.reference);
</script>

{#snippet shape(label: string, type: string)}
	<p class="mt-3 text-xs text-muted">{label}</p>
	<pre class="mt-1.5 overflow-x-auto rounded-md bg-tint px-3 py-1.5 font-mono text-xs leading-5 text-muted"><code>{type}</code></pre>
{/snippet}

<DocsPage
	title="REST reference"
	lede="Every endpoint under https://api.cortadis.com/v1, generated from schemas/openapi.json when the site is built."
>
	{#if !reference}
		<Callout tone="neutral" title="Reference coming with #178 P0">
			The OpenAPI contract (schemas/openapi.json) has not landed yet. This page renders from it as soon as it does. Until
			then, Authentication and Realtime socket document the endpoints you need to run an agent.
		</Callout>
	{:else}
		<p class="text-sm text-muted">
			{reference.title}{#if reference.version}, version {reference.version}{/if}. Send your token as Authorization: Bearer.
			Errors use the body described in Authentication.
		</p>
		<nav aria-label="Endpoint groups" class="mt-6 flex flex-wrap gap-2">
			{#each reference.groups as group (group.tag)}
				<a href="#tag-{group.tag}" class="rounded-full bg-tint px-3 py-1 text-sm text-muted hover:text-fg">{group.tag}</a>
			{/each}
			{#if reference.schemas.length}
				<a href="#schemas" class="rounded-full bg-tint px-3 py-1 text-sm text-muted hover:text-fg">Schemas</a>
			{/if}
		</nav>

		<div class="mt-10 space-y-12">
			{#each reference.groups as group (group.tag)}
				<section>
					<DocsHeading id="tag-{group.tag}" class="display text-3xl">{group.tag}</DocsHeading>
					{#if group.description}<p class="mt-2 text-muted">{group.description}</p>{/if}
					<div class="mt-4 divide-y divide-line border-y border-line">
						{#each group.endpoints as endpoint (endpoint.id)}
							<article id={endpoint.id} class="min-w-0 scroll-mt-24 py-5">
								<h3 class="flex min-w-0 flex-wrap items-baseline gap-x-2 font-mono text-sm">
									<span class="font-semibold text-fg">{endpoint.method}</span>
									<span class="min-w-0 break-all text-fg">{endpoint.path}</span>
								</h3>
								{#if endpoint.summary}<p class="mt-1.5 text-fg">{endpoint.summary}</p>{/if}
								{#if endpoint.description}<p class="mt-1.5 text-sm text-muted">{endpoint.description}</p>{/if}

								{#if endpoint.params.length}
									<p class="mt-3 text-xs text-muted">Parameters</p>
									<ul class="mt-1.5 space-y-1 text-sm">
										{#each endpoint.params as param (param.in + param.name)}
											<li class="min-w-0 break-words">
												<span class="font-mono text-[13px] text-fg">{param.name}{param.required ? '' : '?'}: {param.type}</span>
												<span class="text-muted"> ({param.in}){param.description ? `: ${param.description}` : ''}</span>
											</li>
										{/each}
									</ul>
								{/if}

								{#if endpoint.request}{@render shape('Request body', endpoint.request)}{/if}

								{#each endpoint.responses as response (response.status)}
									{#if response.type}
										{@render shape(`${response.status}${response.description ? `: ${response.description}` : ''}`, response.type)}
									{:else}
										<p class="mt-3 text-xs text-muted">
											{response.status}{response.description ? `: ${response.description}` : ''}
										</p>
									{/if}
								{/each}
							</article>
						{/each}
					</div>
				</section>
			{/each}

			{#if reference.schemas.length}
				<section>
					<DocsHeading id="schemas" class="display text-3xl">Schemas</DocsHeading>
					<div class="mt-4 space-y-6">
						{#each reference.schemas as schema (schema.name)}
							<div id="schema-{schema.name}" class="min-w-0 scroll-mt-24">
								<h3 class="font-mono text-sm font-semibold text-fg">{schema.name}</h3>
								{#if schema.description}<p class="mt-1 text-sm text-muted">{schema.description}</p>{/if}
								<pre class="mt-1.5 overflow-x-auto rounded-md bg-tint px-3 py-1.5 font-mono text-xs leading-5 text-muted"><code
										>{schema.type}</code
									></pre>
							</div>
						{/each}
					</div>
				</section>
			{/if}
		</div>
	{/if}
</DocsPage>
