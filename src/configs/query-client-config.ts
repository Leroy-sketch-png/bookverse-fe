import { QueryClientConfig } from '@tanstack/react-query'
import { AxiosError } from 'axios'

/**
 * P1 Fix: Smart retry configuration
 * 
 * Retry Logic:
 * - Transient errors (500, 502, 503, 504, network errors): Retry up to 3 times
 * - Permanent errors (400, 401, 403, 404, 409, 422, 429): No retry
 * - Default: No retry for unknown error types
 */
const TRANSIENT_ERROR_CODES = [500, 502, 503, 504]
const MAX_RETRIES = 3

function shouldRetryQuery(failureCount: number, error: unknown): boolean {
	// Don't exceed max retries
	if (failureCount >= MAX_RETRIES) return false
	
	// Check if it's an Axios error
	if (error instanceof AxiosError) {
		const status = error.response?.status
		
		// No response = network error = retry
		if (!status) return true
		
		// Only retry transient server errors
		return TRANSIENT_ERROR_CODES.includes(status)
	}
	
	// Non-Axios errors (network issues, timeouts) - retry
	if (error instanceof TypeError || (error as Error)?.message?.includes('Network')) {
		return true
	}
	
	// Unknown error types - don't retry
	return false
}

/**
 * STALE TIME TIERS - Semantic caching strategy
 * Different data types have different freshness requirements
 */
export const STALE_TIMES = {
	/** Static reference data - categories, authors, publishers */
	STATIC: 1000 * 60 * 30, // 30 minutes
	
	/** Semi-static data - popular books, trending (hourly relevance) */
	CATALOG: 1000 * 60 * 10, // 10 minutes
	
	/** Dynamic data - cart, orders, user profile */
	USER_DATA: 1000 * 60 * 2, // 2 minutes
	
	/** Real-time data - listings count, stock */
	REAL_TIME: 1000 * 30, // 30 seconds
	
	/** AI-generated content - recommendations (expensive to regenerate) */
	AI: 1000 * 60 * 15, // 15 minutes
} as const

/**
 * GC TIME TIERS - Memory retention strategy
 * Keep data in memory longer than stale to enable instant back-navigation
 */
export const GC_TIMES = {
	/** Static data - keep forever (within session) */
	STATIC: 1000 * 60 * 60, // 1 hour
	
	/** Catalog data - keep for extended browsing */
	CATALOG: 1000 * 60 * 30, // 30 minutes
	
	/** User data - shorter retention */
	USER_DATA: 1000 * 60 * 10, // 10 minutes
	
	/** AI data - expensive, keep longer */
	AI: 1000 * 60 * 30, // 30 minutes
} as const

const queryClientConfig: QueryClientConfig = {
	defaultOptions: {
		queries: {
			// PERFORMANCE: Never refetch just because window regained focus
			refetchOnWindowFocus: false,
			
			// PERFORMANCE: Don't refetch on mount if data is fresh
			refetchOnMount: 'always', // Changed: Let staleTime control this
			
			// RELIABILITY: Smart retry for transient failures only
			retry: shouldRetryQuery,
			retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
			
			// PERFORMANCE: Default 5 min stale, individual hooks can override
			staleTime: STALE_TIMES.CATALOG,
			
			// PERFORMANCE: Keep data in cache 30 min (instant back-nav)
			gcTime: GC_TIMES.CATALOG,
			
			// PERFORMANCE: Use structural sharing to minimize re-renders
			structuralSharing: true,
		},
		mutations: {
			// Mutations never auto-retry to prevent double-submits
			retry: false,
		},
	},
}

export default queryClientConfig
