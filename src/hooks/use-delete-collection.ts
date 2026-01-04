import { handleAxiosError } from '@/lib/utils'
import { deleteCollection } from '@/services/wishlist'
import { useMutation } from '@tanstack/react-query'

export const useDeleteCollection = () => {
	return useMutation({
		mutationFn: deleteCollection,
		onError: (err: any) => handleAxiosError(err),
	})
}
