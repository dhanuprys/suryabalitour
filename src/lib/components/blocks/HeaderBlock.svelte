<script lang="ts">
	import { page } from '$app/state';
	import { headerNavItems } from '#lib/data';
	import BrandLogo from '#lib/assets/images/branding/logo.webp';
	import { trackWhatsAppClick } from '#lib/analytics';

	const pathname = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname.startsWith(href);
	}
</script>

<header class="absolute top-0 left-0 z-30 w-full text-white">
	<!-- Skip to main content for keyboard users -->
	<a
		href="#main-content"
		class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-black"
	>
		Skip to main content
	</a>

	<div
		class="pointer-events-none absolute top-0 left-0 h-32 w-full bg-linear-to-b from-black/80 via-black/40 to-transparent"
	></div>

	<div
		class="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-16"
	>
		<a href="/" class="z-40 inline-flex items-center">
			<img
				alt="Surya Bali Tour Logo"
				src={BrandLogo}
				class="w-[120px] brightness-0 invert-100 transition-opacity hover:opacity-90 sm:w-[140px]"
			/>
		</a>

		<!-- Desktop Navigation -->
		<nav class="hidden md:block" aria-label="Primary">
			<ul class="flex items-center gap-10 text-sm font-light tracking-wider uppercase">
				{#each headerNavItems as item (item.href)}
					<li>
						<a
							href={item.href}
							target={item.href.startsWith('http') ? '_blank' : undefined}
							rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
							aria-current={isActive(item.href) ? 'page' : undefined}
							onclick={() => {
								if (item.href.includes('wa.me')) {
									trackWhatsAppClick('header_nav');
								}
							}}
							class="text-white/90 transition-colors hover:text-white"
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>
