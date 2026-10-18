import GetYourGuideLogo from '#lib/assets/images/partners/getyourguide.webp';
import TripadvisorLogo from '#lib/assets/images/partners/tripadvisor.webp';
import ViatorLogo from '#lib/assets/images/partners/viator.webp';
import TempleGateImg from '#lib/assets/images/banners/traditional-temple-gate.webp';
import GreetingImg from '#lib/assets/images/banners/greeting.webp';
import UbudTourImg from '#lib/assets/images/tours/ubud-day-tour-2/hero.webp';

export interface MediaPartner {
	id: string;
	name: string;
	alt: string;
	logo: string;
	heightClass: string;
}

export const mediaPartners: MediaPartner[] = [
	{
		id: 'getyourguide',
		name: 'GetYourGuide',
		alt: 'get your guide',
		logo: GetYourGuideLogo,
		heightClass: 'h-[1.5rem] md:h-[3rem]'
	},
	{
		id: 'tripadvisor',
		name: 'TripAdvisor',
		alt: 'tripadvisor logo',
		logo: TripadvisorLogo,
		heightClass: 'h-[1.3rem] md:h-[2rem]'
	},
	{
		id: 'viator',
		name: 'Viator',
		alt: 'viator logo',
		logo: ViatorLogo,
		heightClass: 'h-[1.4rem] md:h-[2rem]'
	}
];

export interface ThirdPartyListing {
	id: string;
	platform: 'TripAdvisor' | 'Viator';
	platformName: string;
	platformLogo: string;
	badge: string;
	title: string;
	description: string;
	image: string;
	url: string;
	highlights: string[];
	actionLabel: string;
	ratingText: string;
}

export const thirdPartyListings: ThirdPartyListing[] = [
	{
		id: 'tripadvisor-listing',
		platform: 'TripAdvisor',
		platformName: 'TripAdvisor',
		platformLogo: TripadvisorLogo,
		badge: 'Guest Reviews & Ratings',
		title: 'Surya Bali Tour on TripAdvisor',
		description:
			'Read authentic traveler feedback, ratings, and guest stories from visitors who explored Bali with our native drivers.',
		image: TempleGateImg,
		url: 'https://www.tripadvisor.com/Attraction_Review-g297694-d34673922-Reviews-Surya_Bali_Tour-Denpasar_Bali.html',
		highlights: [
			'Authentic Traveler Reviews & Ratings',
			'Verified Local Balinese Tour Operator',
			'Direct Traveler Recommendations'
		],
		actionLabel: 'View on TripAdvisor',
		ratingText: '5.0 ★ Rated'
	},
	{
		id: 'viator-airport-transfer',
		platform: 'Viator',
		platformName: 'Viator',
		platformLogo: ViatorLogo,
		badge: 'DPS Airport Transfer',
		title: 'Bali Ngurah Rai Airport Private Transfer',
		description:
			'Hassle-free private airport arrival and departure pick-up and drop-off with flight tracking and meet & greet.',
		image: GreetingImg,
		url: 'https://www.viator.com/tours/Seminyak/Bali-Ngurah-Rai-Airport-DPS-Private-Transfer-Pick-Up-and-Drop-Off/d34198-5697540P6',
		highlights: [
			'Direct DPS Airport Meet & Greet with Name Sign',
			'Flight Delay Tracking & 24/7 Dispatch',
			'Air-Conditioned Private Vehicle & Luggage Care'
		],
		actionLabel: 'Book on Viator',
		ratingText: 'Instant Booking'
	},
	{
		id: 'viator-ubud-cultural-tour',
		platform: 'Viator',
		platformName: 'Viator',
		platformLogo: ViatorLogo,
		badge: 'Featured Day Tour',
		title: 'Ubud Full Day Cultural Tour',
		description:
			'Experience Ubud’s cultural heartbeat with traditional batik craftsmanship, sacred temples, waterfall, and terrace swing.',
		image: UbudTourImg,
		url: 'https://www.viator.com/tours/Seminyak/Ubud-Full-Day-Cultural-Tour-Batik-Temples-Waterfall-and-Swing/d34198-5697540P5',
		highlights: [
			'10-Hour Private Guided Cultural Trip',
			'Tohpati Batik, Batuan Temple & Waterfall',
			'Terrace Swing & Coffee Plantation Visit'
		],
		actionLabel: 'Book on Viator',
		ratingText: 'Best Seller'
	}
];
