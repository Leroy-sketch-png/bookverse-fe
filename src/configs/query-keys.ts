export const queryKeys = {
	me: ['me'],
	cart: ['cart'],
	book: {
		detail: (id: string) => ['book-detail', id],
		reviews: (bookId: string) => ['book-reviews', bookId],
	},
	seller: {
		listings: 'seller-listings',
		listing: 'seller-listing',
		orders: 'seller-orders',
		promotions: 'seller-promotions',
		promotion: 'seller-promotion',
		profile: (sellerSlug: string) => ['seller-profile', sellerSlug],
		profileListings: (sellerSlug: string) => [
			'seller-profile-listings',
			sellerSlug,
		],
		profileReviews: (sellerSlug: string) => [
			'seller-profile-reviews',
			sellerSlug,
		],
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
		detail: (orderId: string) => ['order', orderId],
		list: ['orders'],
		myOrders: (params?: Record<string, unknown>) => ['my-orders', params],
	},
	listings: {
		all: 'listings',
		newReleases: 'listings-new-releases',
		trending: 'listings-trending',
		popular: 'listings-popular',
		recommended: 'listings-recommended',
		byCategory: (categoryId: number) => ['listings-category', categoryId],
	},
	authors: {
		all: 'authors',
		detail: (id: string) => ['author', id],
		search: (query: string) => ['authors-search', query],
	},
	shippingAddresses: ['shipping-addresses'],
}

export default queryKeys
