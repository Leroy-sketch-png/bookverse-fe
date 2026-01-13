/**
 * Public platform statistics - non-sensitive data for homepage.
 */
export type PublicStats = {
	totalBooks: number
	totalSellers: number
	totalOrders: number
	totalUsers: number
	categoryCount: number
	avgRating: number
	ordersToday: number
	newListingsToday: number
}

export type PublicStatsResponse = {
	code: number
	message: string
	result: PublicStats
}
