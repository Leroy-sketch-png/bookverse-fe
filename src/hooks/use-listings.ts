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
		queryKey: [queryKeys.listings.all, params],
		queryFn: () => getListings(params),
		placeholderData: (previousData) => previousData, // Keep previous data while fetching new
	})

	return {
		listings: data?.data ?? [],
		pagination: data?.pagination ?? {
			total: 0,
			page: 0,
			limit: 20,
			hasNext: false,
			totalPages: 0,
		},
		isLoading,
		isFetching,
		error,
		refetch,
	}
}
