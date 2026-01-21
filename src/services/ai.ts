/**
 * AI Service — Frontend API calls for AI features
 * 
 * Uses dedicated aiApi instance with 45-second timeout for LLM calls.
 */
import { aiApi } from '@/lib/axios'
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
	
	const { data } = await aiApi.get<RecommendationsResponse>(
		`${apiEndpoints.ai.recommendations}?${params.toString()}`
	)
	// TanStack Query requires non-undefined returns - use empty array as fallback
	return data.result ?? []
}

/**
 * Parse natural language search query into structured filters.
 */
export async function parseSearchQuery(query: string): Promise<SearchFilters> {
	const { data } = await aiApi.get<SearchFiltersResponse>(
		apiEndpoints.ai.searchParse,
		{ params: { query } }
	)
	// TanStack Query requires non-undefined returns - use empty object as fallback
	return data.result ?? { keywords: query }
}

/**
 * Get AI-generated review summary for a book.
 */
export async function getReviewSummary(bookId: number): Promise<ReviewSummary | null> {
	const { data } = await aiApi.get<ReviewSummaryResponse>(
		apiEndpoints.ai.reviewSummary(bookId)
	)
	// TanStack Query requires non-undefined returns - use null as fallback
	return data.result ?? null
}
