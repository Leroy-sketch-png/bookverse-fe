import { getCollectionOfWishlist } from '@/services/wishlist'
import { useQuery } from '@tanstack/react-query'

export const useGetCollectionOfWishlist = (
	userId: number,
	collectionId: number,
) => {
	return useQuery({
		queryKey: ['wishlist/collections', collectionId, userId],
		enabled: userId > 0 && collectionId > 0,
		queryFn: () =>
			getCollectionOfWishlist({
				collectionId,
			}),
		refetchOnMount: true,
		refetchOnWindowFocus: false,
	})
}
