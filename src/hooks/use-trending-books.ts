import { queryKeys } from '@/configs/query-keys'
import { getTrendingListings } from '@/services/listings'
import { useQuery } from '@tanstack/react-query'
import { listingsToBookCards } from '@/lib/transform-listings-to-books'
import { useMemo } from 'react'

/**
 * Fetch trending books (most viewed) with marketplace aggregation.
 * Returns BookCard[] - grouped by book with "from $X (N sellers)" data.
 */
export const useTrendingBooks = (enabled: boolean = true) => {
	const { data, isLoading, error } = useQuery({
		queryKey: queryKeys.listings.trending,
		queryFn: () => getTrendingListings(20), // Fetch more to ensure variety after grouping
		enabled,
		staleTime: 5 * 60 * 1000, // 5 minutes
	})

	// Transform listings to book cards (group by book, aggregate prices)
	const books = useMemo(() => {
		if (!data?.data) return []
		return listingsToBookCards(data.data)
	}, [data?.data])

	return {
		books,
		// Legacy: keep listings for backward compatibility during migration
		listings: data?.data ?? [],
		loading: isLoading,
		error,
	}
}
