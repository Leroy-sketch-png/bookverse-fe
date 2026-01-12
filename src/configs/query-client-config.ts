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

const queryClientConfig: QueryClientConfig = {
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: shouldRetryQuery,
			retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000), // Exponential backoff: 1s, 2s, 4s (max 10s)
			staleTime: 1000 * 60 * 5,
			refetchOnMount: true,
		},
		mutations: {
			// Mutations generally shouldn't auto-retry to avoid double-submits
			retry: false,
		},
	},
}

export default queryClientConfig
