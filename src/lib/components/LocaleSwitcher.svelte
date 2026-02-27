<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { locales, getLocale, localizeHref } from '$lib/paraglide/runtime';
	import * as m from '$lib/paraglide/messages.js';

	const localeNames: Record<string, string> = {
		en: 'English',
		cy: 'Cymraeg',
		es: 'Español',
		ar: 'العربية',
		zh: '中文',
		fr: 'Français',
		ru: 'Русский'
	};
</script>

<div class="dropdown dropdown-end">
	<div tabindex="0" role="button" class="btn btn-ghost btn-sm">
		{m.language()}: {localeNames[getLocale()] ?? getLocale()}
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<ul tabindex="0" class="menu dropdown-content bg-base-200 rounded-box z-10 w-44 p-2 shadow">
		{#each locales as locale (locale)}
			<li>
				<a
					href={resolve(localizeHref(page.url.pathname, { locale }))}
					class:active={getLocale() === locale}
				>
					{localeNames[locale] ?? locale}
				</a>
			</li>
		{/each}
	</ul>
</div>
