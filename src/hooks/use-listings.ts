import { useQuery, useInfiniteQuery } from '@tanstack/react-query'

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

/**
 * Hook for infinite scroll listings with automatic pagination.
 * Accumulates results across pages for seamless scrolling experience.
 *
 * @param params - Filter and sorting parameters (page is managed internally)
 * @returns Query result with accumulated listings and load more functionality
 */
export function useInfiniteListings(params?: Omit<GetListingsParams, 'page'>) {
	const {
		data,
		isLoading,
		isFetching,
		isFetchingNextPage,
		error,
		fetchNextPage,
		hasNextPage,
		refetch,
	} = useInfiniteQuery({
		queryKey: [...queryKeys.listings.all, 'infinite', params],
		queryFn: ({ pageParam = 1 }) => getListings({ ...params, page: pageParam }),
		getNextPageParam: (lastPage) => {
			if (lastPage.meta.hasNext) {
				return lastPage.meta.page + 1
			}
			return undefined
		},
		initialPageParam: 1,
	})

	// Flatten all pages into a single listings array
	const listings = data?.pages.flatMap(page => page.data) ?? []
	
	// Get meta from the last page (most current pagination info)
	const lastPage = data?.pages[data.pages.length - 1]
	const meta = lastPage?.meta ?? {
		page: 0,
		totalPages: 0,
		totalItems: 0,
		limit: 20,
		hasNext: false,
		hasPrev: false,
	}

	return {
		listings,
		meta,
		isLoading,
		isFetching,
		isFetchingNextPage,
		error,
		fetchNextPage,
		hasNextPage: hasNextPage ?? false,
		refetch,
	}
}
