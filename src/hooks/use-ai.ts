/**
 * AI Hooks — TanStack Query hooks for AI features
 */
import { useQuery } from '@tanstack/react-query'
import { getRecommendations, getReviewSummary, parseSearchQuery } from '@/services/ai'
import { queryKeys } from '@/configs/query-keys'

/**
 * Hook to fetch personalized recommendations
 */
export function useRecommendations(limit: number = 10, excludeIds?: number[]) {
	return useQuery({
		queryKey: [queryKeys.recommendations, limit, excludeIds],
		queryFn: () => getRecommendations(limit, excludeIds),
		staleTime: 5 * 60 * 1000, // 5 minutes
		gcTime: 10 * 60 * 1000, // 10 minutes
	})
}

/**
 * Hook to parse natural language search
 */
export function useSearchParse(query: string, enabled: boolean = true) {
	return useQuery({
		queryKey: [queryKeys.searchParse, query],
		queryFn: () => parseSearchQuery(query),
		enabled: enabled && query.length >= 5,
		staleTime: 30 * 60 * 1000, // 30 minutes (search parsing is deterministic)
	})
}

/**
 * Hook to get review summary for a book
 */
export function useReviewSummary(bookId: number | undefined) {
	return useQuery({
		queryKey: [queryKeys.reviewSummary, bookId],
		queryFn: () => getReviewSummary(bookId!),
		enabled: !!bookId,
		staleTime: 10 * 60 * 1000, // 10 minutes
	})
}
