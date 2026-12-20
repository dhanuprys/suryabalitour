<script lang="ts">
	import { page } from '$app/state';
	import { WHATSAPP_DIRECT_URL } from '#lib/data';
	import { trackWhatsAppClick } from '#lib/analytics';
	import { Home, Compass, Info, FileText, MessageCircle } from '@lucide/svelte';

	const pathname = $derived(page.url.pathname);

	const navItems = [
		{ label: 'Home', href: '/', icon: Home },
		{ label: 'Tours', href: '/packages', icon: Compass },
		{ label: 'About', href: '/about', icon: Info },
		{ label: 'Terms', href: '/terms', icon: FileText }
	];

	function isActive(href: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname.startsWith(href);
	}
</script>

<!-- Floating WhatsApp FAB (Mobile) -->
<a
	href={WHATSAPP_DIRECT_URL}
	target="_blank"
	rel="noopener noreferrer"
	aria-label="Contact us on WhatsApp"
	onclick={() => trackWhatsAppClick('mobile_floating_fab')}
	class="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105 active:scale-95 md:hidden"
>
	<MessageCircle class="size-7" strokeWidth={2.25} aria-hidden="true" />
</a>

<nav
	aria-label="Mobile navigation"
	class="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
>
	<ul class="grid grid-cols-4 items-center">
		{#each navItems as item (item.href)}
			{@const active = isActive(item.href)}
			{@const Icon = item.icon}
			<li>
				<a
					href={item.href}
					aria-current={active ? 'page' : undefined}
					class="relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium tracking-wide transition-colors {active
						? 'text-white'
						: 'text-white/50 hover:text-white/80'}"
				>
					{#if active}
						<span class="absolute top-0 h-0.5 w-8 rounded-full bg-white"></span>
					{/if}
					<Icon class="size-5" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true" />
					<span>{item.label}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>
