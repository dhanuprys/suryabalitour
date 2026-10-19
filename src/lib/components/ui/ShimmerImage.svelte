<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		src: string;
		alt: string;
		class?: string;
		imgClass?: string;
		containerClass?: string;
		wrapperClass?: string;
		theme?: 'dark' | 'light';
		loading?: 'lazy' | 'eager';
		decoding?: 'async' | 'sync' | 'auto';
		fetchpriority?: 'high' | 'low' | 'auto';
		children?: Snippet;
	}

	let {
		src,
		alt,
		class: imageClass = 'h-full w-full object-cover',
		imgClass,
		containerClass = 'relative overflow-hidden',
		wrapperClass,
		theme = 'dark',
		loading = 'lazy',
		decoding = 'async',
		fetchpriority = 'auto',
		children
	}: Props = $props();

	const finalImgClass = $derived(imgClass ?? imageClass);
	const finalContainerClass = $derived(
		wrapperClass
			? `${wrapperClass} ${wrapperClass.includes('overflow-hidden') ? '' : 'overflow-hidden'}`
			: containerClass
	);

	let isLoaded = $state(false);
	let hasError = $state(false);

	function checkCache(node: HTMLImageElement) {
		if (node.complete && node.naturalWidth > 0) {
			isLoaded = true;
		}
	}
</script>

<div class={finalContainerClass}>
	<!-- Shimmer Skeleton Placeholder -->
	{#if !isLoaded && !hasError}
		<div
			class="absolute inset-0 overflow-hidden {theme === 'dark'
				? 'bg-neutral-900'
				: 'bg-neutral-200'}"
			aria-hidden="true"
		>
			<div
				class="animate-shimmer absolute inset-0 -translate-x-full {theme === 'dark'
					? 'bg-linear-to-r from-transparent via-white/10 to-transparent'
					: 'bg-linear-to-r from-transparent via-white/70 to-transparent'}"
			></div>
		</div>
	{/if}

	<!-- Error Fallback -->
	{#if hasError}
		<div
			class="absolute inset-0 flex items-center justify-center p-4 text-center {theme === 'dark'
				? 'bg-neutral-900 text-white/40'
				: 'bg-neutral-200 text-neutral-400'}"
		>
			<span class="text-xs">Image unavailable</span>
		</div>
	{/if}

	<!-- Image Element -->
	<img
		{@attach checkCache}
		{src}
		{alt}
		{loading}
		{decoding}
		{fetchpriority}
		onload={() => (isLoaded = true)}
		onerror={() => (hasError = true)}
		class="{finalImgClass} transition-opacity duration-500 ease-out {isLoaded
			? 'opacity-100'
			: 'opacity-0'}"
	/>

	<!-- Optional Container Children (overlays, badges, gradients) -->
	{#if children}
		{@render children()}
	{/if}
</div>
