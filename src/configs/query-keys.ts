export const queryKeys = {
	me: ['me'],
	seller: {
		listings: 'seller-listings',
		listing: 'seller-listing',
		orders: 'seller-orders',
		promotions: 'seller-promotions',
		promotion: 'seller-promotion',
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
}

export default queryKeys
