import { queryKeys } from '@/configs/query-keys'
import { getPopularListings, ListingItem } from '@/services/listings'
import { useQuery } from '@tanstack/react-query'

export const usePopularBooks = (enabled: boolean = true) => {
	const { data, isLoading, error } = useQuery({
		queryKey: [queryKeys.listings.popular],
		queryFn: () => getPopularListings(10),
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
