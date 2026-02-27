<script lang="ts">
	import * as m from '$lib/paraglide/messages.js';
	import { allConversions } from '$lib/conversions';
	import ConverterCard from '$lib/components/ConverterCard.svelte';
</script>

<div class="mb-6 text-center">
	<h1 class="text-3xl font-bold">{m.app_title()}</h1>
	<p class="mt-1 opacity-70">{m.app_description()}</p>
</div>

<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
	{#each allConversions as pair (pair.id)}
		<ConverterCard {pair} />
	{/each}
</div>
