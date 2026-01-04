import { handleAxiosError } from '@/lib/utils'
import { createCollection } from '@/services/wishlist'
import { useMutation } from '@tanstack/react-query'

export const useCreateCollection = () => {
	return useMutation({
		mutationFn: createCollection,
		onError: (err: any) => handleAxiosError(err),
	})
}
