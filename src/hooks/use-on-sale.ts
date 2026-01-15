import { useQuery } from '@tanstack/react-query'
import { getOnSaleListings } from '@/services/on-sale'

/**
 * Hook to fetch listings with active promotions.
 */
export function useOnSaleListings(page: number = 1, size: number = 12) {
	return useQuery({
		queryKey: ['listings', 'on-sale', page, size],
		queryFn: () => getOnSaleListings(page, size),
		staleTime: 1000 * 60 * 5, // 5 minutes
	})
}
