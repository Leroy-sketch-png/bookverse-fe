import { queryKeys } from '@/configs/query-keys'
import { getRecommendedListings, ListingItem } from '@/services/listings'
import { useQuery } from '@tanstack/react-query'

export const useRecommendedBooks = (enabled: boolean = true) => {
	const { data, isLoading, error } = useQuery({
		queryKey: [queryKeys.listings.recommended],
		queryFn: () => getRecommendedListings(10),
		enabled,
		staleTime: 5 * 60 * 1000, // 5 minutes
	})

	return {
		listings: data?.data ?? [],
		loading: isLoading,
		error,
	}
}

// Re-export type for convenience
export type { ListingItem }
