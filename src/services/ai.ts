/**
 * AI Service — Frontend API calls for AI features
 */
import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import type { 
	RecommendationsResponse, 
	SearchFiltersResponse, 
	ReviewSummaryResponse,
	ListingCard,
	SearchFilters,
	ReviewSummary
} from '@/lib/@types/ai.type'

/**
 * Get personalized book recommendations.
 * Works for both authenticated and guest users.
 */
export async function getRecommendations(
	limit: number = 10,
	excludeIds?: number[]
): Promise<ListingCard[]> {
	const params = new URLSearchParams()
	params.set('limit', String(limit))
	if (excludeIds?.length) {
		excludeIds.forEach(id => params.append('excludeIds', String(id)))
	}
	
	const { data } = await api.get<RecommendationsResponse>(
		`${apiEndpoints.ai.recommendations}?${params.toString()}`
	)
	return data.result
}

/**
 * Parse natural language search query into structured filters.
 */
export async function parseSearchQuery(query: string): Promise<SearchFilters> {
	const { data } = await api.get<SearchFiltersResponse>(
		apiEndpoints.ai.searchParse,
		{ params: { query } }
	)
	return data.result
}

/**
 * Get AI-generated review summary for a book.
 */
export async function getReviewSummary(bookId: number): Promise<ReviewSummary | null> {
	const { data } = await api.get<ReviewSummaryResponse>(
		apiEndpoints.ai.reviewSummary(bookId)
	)
	return data.result
}
