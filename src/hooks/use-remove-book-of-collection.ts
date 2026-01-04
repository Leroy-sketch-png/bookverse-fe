import { handleAxiosError } from '@/lib/utils'
import { deleteBookOfCollection } from '@/services/wishlist'
import { useMutation } from '@tanstack/react-query'

export const useRemoveBookOfCollections = () => {
	return useMutation({
		mutationFn: deleteBookOfCollection,
		onError: (err: any) => handleAxiosError(err),
	})
}
