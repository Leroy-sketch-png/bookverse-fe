import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { addToCart, getCart, removeCartItem, updateCartItem, applyVoucher, removeVoucher, getAvailableVouchers } from '@/services/cart'
import { AddToCartRequest, UpdateCartItemRequest } from '@/lib/@types'
import { toast } from 'react-toastify'
import { handleAxiosError } from '@/lib/utils'

export function useCart() {
	return useQuery({
		queryKey: queryKeys.cart,
		queryFn: getCart,
	})
}

export function useAvailableVouchers() {
	return useQuery({
		queryKey: ['vouchers', 'available'],
		queryFn: getAvailableVouchers,
		staleTime: 5 * 60 * 1000, // Cache for 5 minutes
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

export function useApplyVoucher() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (voucherCode: string) => applyVoucher(voucherCode),
		onSuccess: () => {
			toast.success('Promo code applied!')
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useRemoveVoucher() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: () => removeVoucher(),
		onSuccess: () => {
			toast.success('Promo code removed')
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}
