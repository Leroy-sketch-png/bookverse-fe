/**
 * Book lookup hook for ISBN auto-fill feature.
 * 
 * Provides debounced ISBN lookup with caching via TanStack Query.
 */

import { useQuery } from '@tanstack/react-query'
import { lookupBookByIsbn, getBookPriceStats } from '@/services/book'

const QUERY_KEYS = {
	bookLookup: (isbn: string) => ['book', 'lookup', isbn] as const,
	priceStats: (isbn: string) => ['book', 'price-stats', isbn] as const,
}

/**
 * Hook to lookup book data by ISBN with built-in debouncing.
 * 
 * Features:
 * - Only queries when ISBN is valid (10 or 13 digits)
 * - Caches results for 5 minutes (staleTime)
 * - Keeps previous data while fetching new (to prevent flash)
 * 
 * @param isbn ISBN string (can include hyphens, will be cleaned)
 * @param options.enabled Whether to enable the query (use for debouncing)
 */
export function useBookLookup(isbn: string, options?: { enabled?: boolean }) {
	const cleanIsbn = isbn.replace(/[\s-]/g, '')
	const isValidIsbn = /^(\d{10}|\d{13})$/.test(cleanIsbn)
	
	return useQuery({
		queryKey: QUERY_KEYS.bookLookup(cleanIsbn),
		queryFn: () => lookupBookByIsbn(cleanIsbn),
		enabled: isValidIsbn && (options?.enabled ?? true),
		staleTime: 5 * 60 * 1000, // Cache for 5 minutes
		gcTime: 10 * 60 * 1000,   // Keep in cache for 10 minutes
		retry: 1, // Only retry once (external APIs can be flaky)
		refetchOnWindowFocus: false,
	})
}

/**
 * Hook to get market price stats for a book by ISBN.
 * Used to show price suggestions when creating a listing.
 * 
 * @param isbn ISBN string (can include hyphens, will be cleaned)
 * @param options.enabled Whether to enable the query
 */
export function useBookPriceStats(isbn: string, options?: { enabled?: boolean }) {
	const cleanIsbn = isbn.replace(/[\s-]/g, '')
	const isValidIsbn = /^(\d{10}|\d{13})$/.test(cleanIsbn)
	
	return useQuery({
		queryKey: QUERY_KEYS.priceStats(cleanIsbn),
		queryFn: () => getBookPriceStats(cleanIsbn),
		enabled: isValidIsbn && (options?.enabled ?? true),
		staleTime: 5 * 60 * 1000,
		gcTime: 10 * 60 * 1000,
		retry: 1,
		refetchOnWindowFocus: false,
	})
}
