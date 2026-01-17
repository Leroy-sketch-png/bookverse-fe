export const queryKeys = {
	me: ['me'],
	cart: ['cart'],
	publicStats: 'public-stats', // Platform-wide statistics
	
	// AI-powered features
	recommendations: 'ai-recommendations',
	searchParse: 'ai-search-parse',
	reviewSummary: 'ai-review-summary',
	
	book: {
		detail: (id: string) => ['book-detail', id], // Legacy - use books.detail
		reviews: (bookId: string) => ['book-reviews', bookId], // Legacy - use listings.reviews
	},
	// MARKETPLACE: BookMeta with all listings from all sellers
	books: {
		all: ['books'],
		detail: (bookId: number) => ['books', 'detail', bookId],
	},
	seller: {
		// NORMALIZED: All keys are now arrays or functions returning arrays
		listings: ['seller-listings'],
		listing: ['seller-listing'],
		orders: ['seller-orders'],
		promotions: ['seller-promotions'],
		promotion: ['seller-promotion'],
		settings: ['seller-settings'],
		profile: (sellerSlug: string) => ['seller-profile', sellerSlug],
		profileListings: (sellerSlug: string) => [
			'seller-profile-listings',
			sellerSlug,
		],
		profileReviews: (sellerSlug: string) => [
			'seller-profile-reviews',
			sellerSlug,
		],
		// Transaction-based reviews for seller
		reviews: (sellerId: number) => ['seller-reviews', sellerId],
		rating: (sellerId: number) => ['seller-rating', sellerId],
		// Payout
		balance: ['seller-balance'],
		payoutHistoryBase: ['seller-payouts'],
		payoutHistory: (page: number, limit: number) => ['seller-payouts', page, limit],
		analytics: {
			stats: (period: string) => ['seller-stats', period],
			topProducts: (period: string) => ['seller-top-products', period],
			trafficSources: (period: string) => ['seller-traffic-sources', period],
			conversionFunnel: (period: string) => [
				'seller-conversion-funnel',
				period,
			],
			customerInsights: (period: string) => [
				'seller-customer-insights',
				period,
			],
			revenueTrend: (period: string) => ['seller-revenue-trend', period],
		},
	},
	checkout: {
		session: (sessionId: string) => ['checkout-session', sessionId],
	},
	orders: {
		all: ['orders'],
		detail: (orderId: number | string) => ['order', orderId],
		list: ['orders'],
		myOrders: (params?: object) => ['my-orders', params],
	},
	listings: {
		// NORMALIZED: All keys are now arrays or functions returning arrays
		all: ['listings'],
		detail: (listingId: number) => ['listing', 'detail', listingId],
		newReleases: ['listings-new-releases'],
		trending: ['listings-trending'],
		popular: ['listings-popular'],
		recommended: ['listings-recommended'],
		byCategory: (categoryId: number) => ['listings-category', categoryId],
		// Transaction-based reviews for listing
		reviews: (listingId: number) => ['listing-reviews', listingId],
		rating: (listingId: number) => ['listing-rating', listingId],
	},
	authors: {
		// NORMALIZED: All keys are now arrays or functions returning arrays
		all: ['authors'],
		detail: (id: string) => ['author', id],
		search: (query: string) => ['authors-search', query],
	},
	shippingAddresses: ['shipping-addresses'],
	shipping: {
		provinces: () => ['shipping', 'provinces'],
		districts: (provinceId: number) => ['shipping', 'districts', provinceId],
		wards: (districtId: number) => ['shipping', 'wards', districtId],
		fee: (params: object) => ['shipping', 'fee', params],
		services: (params: object) => ['shipping', 'services', params],
	},
	// Messaging
	conversations: {
		all: ['conversations'],
		list: (page: number) => ['conversations', 'list', page],
		detail: (id: number) => ['conversations', 'detail', id],
		messages: (id: number, page: number) => ['conversations', 'messages', id, page],
		unreadCount: ['conversations', 'unread-count'],
	},
}

export default queryKeys
