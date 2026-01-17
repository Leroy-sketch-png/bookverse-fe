import { useQuery } from '@tanstack/react-query'
import { STALE_TIMES, GC_TIMES } from '@/configs/query-client-config'
import { getOnSaleListings } from '@/services/on-sale'

/**
 * Hook to fetch listings with active promotions.
 */
export function useOnSaleListings(page: number = 1, size: number = 12) {
	return useQuery({
		queryKey: ['listings', 'on-sale', page, size],
		queryFn: () => getOnSaleListings(page, size),
		staleTime: STALE_TIMES.CATALOG,
		gcTime: GC_TIMES.CATALOG,
	})
}
