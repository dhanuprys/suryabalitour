<script lang="ts">
	import { thirdPartyListings } from '#lib/data';
	import { ArrowUpRightIcon } from '@lucide/svelte';
	import { trackEvent } from '#lib/analytics';
</script>

<section id="verified-partners" class="px-6 pt-12 sm:px-12 sm:pt-16 md:px-16 lg:px-24">
	<!-- Clean Minimalist Header -->
	<div
		class="mx-auto flex flex-col justify-between gap-4 border-b border-neutral-200/80 pb-6 sm:flex-row sm:items-end"
	>
		<div>
			<span class="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
				- Official Global Listings
			</span>
			<h2 class="mt-1 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
				Book & Review on Global Platforms
			</h2>
		</div>
		<p class="max-w-md text-xs font-light text-neutral-500 sm:text-sm">
			Officially verified on TripAdvisor and Viator with international payment guarantees.
		</p>
	</div>

	<!-- 3 Minimalist Cards Grid -->
	<div class="grid grid-cols-1 gap-4 pt-6 sm:gap-6 md:grid-cols-3">
		{#each thirdPartyListings as item (item.id)}
			<a
				href={item.url}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() =>
					trackEvent('partner_listing_click', {
						platform: item.platform,
						item_title: item.title,
						target_url: item.url
					})}
				class="group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:shadow-sm sm:p-7"
			>
				<div class="space-y-4">
					<div class="flex items-center justify-between gap-3">
						<img
							src={item.platformLogo}
							alt={item.platformName}
							class="h-4.5 w-auto max-w-[100px] object-contain opacity-90 transition-opacity group-hover:opacity-100"
						/>
						<span
							class="rounded-full bg-neutral-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-600 transition-colors group-hover:bg-black group-hover:text-white"
						>
							{item.ratingText}
						</span>
					</div>

					<div class="space-y-1.5">
						<p class="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
							{item.badge}
						</p>
						<h3
							class="text-base font-bold tracking-tight text-neutral-900 transition-colors group-hover:text-black sm:text-lg"
						>
							{item.title}
						</h3>
						<p class="text-xs leading-relaxed font-light text-neutral-500 sm:text-sm">
							{item.description}
						</p>
					</div>
				</div>

				<div class="pt-6">
					<span
						class="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 transition-colors group-hover:text-black"
					>
						<span>{item.actionLabel}</span>
						<ArrowUpRightIcon
							class="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						/>
					</span>
				</div>
			</a>
		{/each}
	</div>
</section>
