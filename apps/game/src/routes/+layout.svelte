<script lang="ts">
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';
	import './layout.css';

	const SITE_URL = 'https://keyboardpuzzle.com';
	const SITE_TITLE = 'Keyboard Puzzle Game';
	const SITE_DESCRIPTION =
		'Restore the original order of shuffled keyboard keys by swapping them into their correct positions before time runs out.';

	let { children } = $props();
	let canonicalUrl = $derived(new URL(page.url.pathname, SITE_URL).href);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{SITE_TITLE}</title>
	<meta name="description" content={SITE_DESCRIPTION} />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:title" content={SITE_TITLE} />
	<meta property="og:description" content={SITE_DESCRIPTION} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:url" content={canonicalUrl} />
	<meta name="twitter:title" content={SITE_TITLE} />
	<meta name="twitter:description" content={SITE_DESCRIPTION} />
</svelte:head>

{@render children()}
