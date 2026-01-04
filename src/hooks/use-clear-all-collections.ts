import { handleAxiosError } from '@/lib/utils'
import { clearAllCollections } from '@/services/wishlist'
import { useMutation } from '@tanstack/react-query'

export const useClearAllCollections = () => {
	return useMutation({
		mutationFn: clearAllCollections,
		onError: (err: any) => handleAxiosError(err),
	})
}
