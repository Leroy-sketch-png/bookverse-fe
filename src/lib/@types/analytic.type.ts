/**
 * Analytics types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 * Used for seller dashboard and PRO seller analytics
 */

export type AnalyticsPeriod = '7d' | '30d' | '90d' | '1y'

export type RevenueData = {
	total: number
	trend: number
	byDay: Array<{
		date: string
		amount: number
	}>
}

export type SalesData = {
	total: number
	trend: number
	byDay: Array<{
		date: string
		count: number
	}>
}

export type OrdersBreakdown = {
	pending: number
	processing: number
	shipped: number
	delivered: number
	cancelled?: number
}

export type ListingsStats = {
	active: number
	outOfStock: number
	pending: number
	total: number
}

export type ViewsData = {
	total: number
	trend: number
	uniqueVisitors?: number
}

export type RatingData = {
	average: number
	count: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Product Performance (Vision 2.0)
// NOTE: Uses listingId because the data comes from Listing entity.
// "Product" is user-facing terminology, but the ID refers to a Listing.
// ─────────────────────────────────────────────────────────────────────────────

export type ProductPerformance = {
	listingId: string // ID of the Listing entity (not productId - there's no Product entity)
	title: string
	imageUrl?: string
	price: number
	sales: number
	revenue: number
	views: number
	conversionRate: number
}

export type TopProductsResponse = {
	code: number
	result: ProductPerformance[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Traffic Analytics (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type TrafficSource = {
	source: 'direct' | 'organic' | 'social' | 'referral' | 'email'
	percentage: number
	visits: number
}

export type TrafficSourcesData = {
	sources: TrafficSource[]
	totalTraffic: number
	bounceRate: number
}

export type TrafficSourcesResponse = {
	code: number
	result: TrafficSourcesData
}

// ─────────────────────────────────────────────────────────────────────────────
// Conversion Funnel (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type ConversionFunnelStep = {
	stage: 'views' | 'wishlist' | 'cart' | 'checkout' | 'purchase'
	count: number
	conversionRate: number
}

export type ConversionFunnelData = {
	steps: ConversionFunnelStep[]
	overallConversionRate: number
}

export type ConversionFunnelResponse = {
	code: number
	result: ConversionFunnelData
}

// ─────────────────────────────────────────────────────────────────────────────
// Customer Insights (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type CustomerInsights = {
	totalCustomers: number
	repeatCustomers: number
	repeatRate: number
	newCustomers: number
	newCustomersTrend: number
	avgLifetimeValue: number
	topRegions: Array<{
		region: string
		orders: number
		percentage: number
	}>
}

export type CustomerInsightsResponse = {
	code: number
	result: CustomerInsights
}

// ─────────────────────────────────────────────────────────────────────────────
// Revenue Trend (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type RevenueTrendDataPoint = {
	date: string // Format: "YYYY-MM-DD"
	revenue: number
	orders: number
}

export type RevenueTrend = {
	data: RevenueTrendDataPoint[]
	summary: {
		totalRevenue: number
		averageRevenue: number
		peakDay: {
			date: string
			revenue: number
		}
		trend: number // Percentage change vs previous period
	}
}

export type RevenueTrendResponse = {
	code: number
	result: RevenueTrend
}
