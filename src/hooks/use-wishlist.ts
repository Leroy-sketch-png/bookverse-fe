import { getWishlist } from '@/services/wishlist'
import { useQuery } from '@tanstack/react-query'

export const useWishlist = (userId: number) => {
	return useQuery({
		queryKey: ['wishlist', userId],
		queryFn: getWishlist,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		enabled: userId > 0,
	})
}
