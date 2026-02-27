<script lang="ts">
	import { getLocale, getTextDirection } from '$lib/paraglide/runtime';
	import * as m from '$lib/paraglide/messages.js';
	import LocaleSwitcher from '$lib/components/LocaleSwitcher.svelte';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div dir={getTextDirection(getLocale())}>
	<div class="navbar bg-base-200 shadow-sm">
		<div class="flex-1">
			<span class="btn btn-ghost text-xl">{m.app_title()}</span>
		</div>
		<div class="flex-none">
			<LocaleSwitcher />
		</div>
	</div>

	<main class="mx-auto max-w-6xl p-4">
		{@render children()}
	</main>
</div>
