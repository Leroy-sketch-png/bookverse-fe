import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { addToCart, getCart, removeCartItem, updateCartItem } from '@/services/cart'
import { AddToCartRequest, UpdateCartItemRequest } from '@/lib/@types'
import { toast } from 'react-toastify'
import { handleAxiosError } from '@/lib/utils'

export function useCart() {
	return useQuery({
		queryKey: queryKeys.cart,
		queryFn: getCart,
	})
}

export function useAddToCart() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (data: AddToCartRequest) => addToCart(data),
		onSuccess: () => {
			toast.success('Added to cart!')
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useUpdateCartItem() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ listingId, data }: { listingId: number; data: UpdateCartItemRequest }) =>
			updateCartItem(listingId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useRemoveCartItem() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (listingId: number) => removeCartItem(listingId),
		onSuccess: () => {
			toast.success('Item removed from cart')
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}
