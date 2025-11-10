import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import {
	registerAsSeller,
	getSellerListings,
	createBookListing,
	getBookListing,
	updateBookListing,
	deleteBookListing,
	getSellerOrders,
	updateOrderStatus,
} from '@/services/seller'
import { queryKeys } from '@/configs/query-keys'
import routes from '@/configs/routes'
import { handleAxiosError } from '@/lib/utils'
import type {
	BookListingDto,
	UpdateOrderStatusDto,
} from '@/lib/types'

export function useRegisterSeller() {
	const router = useRouter()

	return useMutation({
		mutationFn: registerAsSeller,
		onSuccess: () => {
			toast.success('Successfully registered as a seller!')
			router.push(routes.seller.dashboard)
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useGetSellerListings() {
	return useQuery({
		queryKey: [queryKeys.seller.listings],
		queryFn: getSellerListings,
	})
}

export function useCreateBookListing() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createBookListing,
		onSuccess: () => {
			toast.success('Listing created successfully!')
			queryClient.invalidateQueries({ queryKey: [queryKeys.seller.listings] })
			router.push(routes.seller.listings)
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useGetBookListing(id: string) {
	return useQuery({
		queryKey: [queryKeys.seller.listing, id],
		queryFn: () => getBookListing(id),
		enabled: !!id,
	})
}

export function useUpdateBookListing() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: BookListingDto }) =>
			updateBookListing(id, data),
		onSuccess: () => {
			toast.success('Listing updated successfully!')
			queryClient.invalidateQueries({ queryKey: [queryKeys.seller.listings] })
			router.push(routes.seller.listings)
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useDeleteBookListing() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteBookListing,
		onSuccess: () => {
			toast.success('Listing deleted successfully!')
			queryClient.invalidateQueries({ queryKey: [queryKeys.seller.listings] })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useGetSellerOrders() {
	return useQuery({
		queryKey: [queryKeys.seller.orders],
		queryFn: getSellerOrders,
	})
}

export function useUpdateOrderStatus() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: UpdateOrderStatusDto }) =>
			updateOrderStatus(id, data),
		onSuccess: () => {
			toast.success('Order status updated successfully!')
			queryClient.invalidateQueries({ queryKey: [queryKeys.seller.orders] })
		},
		onError: (error) => handleAxiosError(error),
	})
}
