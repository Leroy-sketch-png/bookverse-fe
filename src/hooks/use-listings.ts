import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/configs/query-keys'
import { getListings, GetListingsParams } from '@/services/listings'

/**
 * Hook to fetch paginated listings with filters and sorting.
 * Used for the search/browse page where users find books for sale.
 *
 * @param params - Filter and pagination parameters
 * @returns Query result with listings data and pagination info
 */
export function useListings(params?: GetListingsParams) {
	const {
		data,
		isLoading,
		isFetching,
		error,
		refetch,
	} = useQuery({
		queryKey: [...queryKeys.listings.all, params],
		queryFn: () => getListings(params),
		placeholderData: (previousData) => previousData, // Keep previous data while fetching new
	})

	return {
		listings: data?.data ?? [],
		meta: data?.meta ?? {
			page: 0,
			totalPages: 0,
			totalItems: 0,
			limit: 20,
			hasNext: false,
			hasPrev: false,
		},
		isLoading,
		isFetching,
		error,
		refetch,
	}
}
