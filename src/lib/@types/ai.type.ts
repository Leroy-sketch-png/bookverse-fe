/**
 * AI Service Types
 * 
 * Types for AI-powered features: recommendations, search, review summaries
 */

// Response from GET /ai/recommendations
export type RecommendationsResponse = {
	code: number
	result: ListingCard[]
}

// Simplified listing card for recommendations
export type ListingCard = {
	id: number
	title: string
	price: number
	condition: string
	imageUrl: string | null
	book: {
		id: number
		title: string
		authors: Array<{ id: number; name: string }> | string[]
		coverUrl: string | null
	}
	seller: {
		id: number
		name: string
		avatarUrl: string | null
		rating: number | null
	}
	stats: {
		views: number
		soldCount: number
	}
}

// Response from GET /ai/search/parse
export type SearchFilters = {
	searchTerms: string
	categories: string[] | null
	maxPrice: number | null
	minRating: number | null
	condition: string | null
}

export type SearchFiltersResponse = {
	code: number
	result: SearchFilters
}

// Response from GET /ai/reviews/summary/{bookId}
export type ReviewSummary = {
	overallSentiment: 'positive' | 'mixed' | 'negative'
	summary: string
	strengths: string[]
	weaknesses: string[]
	recommendedFor: string | null
}

export type ReviewSummaryResponse = {
	code: number
	result: ReviewSummary | null
}
