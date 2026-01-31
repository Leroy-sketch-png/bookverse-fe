import { queryKeys } from '@/configs/query-keys'
import routes from '@/configs/routes'
import {
	AnalyticsPeriod,
	BookListingDto,
	SellerListingsParams,
	SellerOrdersParams,
	UpdateOrderStatusDto,
	UpdatePromotionDto,
} from '@/lib/@types'
import { handleAxiosError } from '@/lib/utils'
import {
	applyForProSeller,
	bulkUploadBooks,
	createBookListing,
	createPromotion,
	deleteBookListing,
	deletePromotion,
	getBookListing,
	getConversionFunnel,
	getCustomerInsights,
	getProApplicationStatus,
	getPromotion,
	getPromotions,
	getRevenueTrend,
	getSellerListings,
	getSellerListingsPaginated,
	getSellerOrders,
	getSellerOrdersPaginated,
	getSellerProfile,
	getSellerProfileListings,
	getSellerProfileReviews,
	getSellerStats,
	getTopProducts,
	getTrafficSources,
	registerAsSeller,
	updateBookListing,
	updateOrderStatus,
	updatePromotion,
} from '@/services/seller'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { useAuthStore } from '@/store/authStore'

export function useRegisterSeller() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: registerAsSeller,
		onSuccess: () => {
			// Invalidate the /me query so all components see updated accountType
			// This prevents stale "BUYER" state from persisting after registration
			queryClient.invalidateQueries({ queryKey: queryKeys.me })
			
			// Redirect to celebration page instead of plain toast
			router.push('/onboarding/seller/success')
		},
		onError: error => handleAxiosError(error),
	})
}

export function useGetSellerListings() {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.listings,
		queryFn: getSellerListings,
		enabled: isLoggedIn, // Require auth to prevent 401
	})
}

export function useGetSellerListingsPaginated(params: SellerListingsParams) {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: [...queryKeys.seller.listings, 'paginated', params],
		queryFn: () => getSellerListingsPaginated(params),
		placeholderData: previousData => previousData,
		enabled: isLoggedIn, // Require auth to prevent 401
	})
}

export function useCreateBookListing() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createBookListing,
		onSuccess: () => {
			toast.success('Listing created successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.listings })
			router.push(routes.seller.listings)
		},
		onError: error => handleAxiosError(error),
	})
}

export function useGetBookListing(id: number) {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: [...queryKeys.seller.listing, id],
		queryFn: () => getBookListing(id),
		enabled: !!id && isLoggedIn, // Require auth to prevent 401
	})
}

export function useUpdateBookListing() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: number; data: BookListingDto }) =>
			updateBookListing(id, data),
		onSuccess: () => {
			toast.success('Listing updated successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.listings })
			router.push(routes.seller.listings)
		},
		onError: error => handleAxiosError(error),
	})
}

export function useDeleteBookListing() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteBookListing,
		onSuccess: () => {
			toast.success('Listing deleted successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.listings })
		},
		onError: error => handleAxiosError(error),
	})
}

export function useGetSellerOrders() {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.orders,
		queryFn: getSellerOrders,
		enabled: isLoggedIn, // Require auth to prevent 401
	})
}

export function useGetSellerOrdersPaginated(params: SellerOrdersParams) {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: [...queryKeys.seller.orders, 'paginated', params],
		queryFn: () => getSellerOrdersPaginated(params),
		placeholderData: previousData => previousData,
		enabled: isLoggedIn, // Require auth to prevent 401
	})
}

/**
 * Update order status with optimistic updates.
 * Optimistic updates make the UI feel instant while the network request is in flight.
 * If the request fails, we rollback to the previous state.
 */
export function useUpdateOrderStatus() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: number; data: UpdateOrderStatusDto }) =>
			updateOrderStatus(id, data),
		onMutate: async ({ id, data }) => {
			// Cancel any outgoing refetches so they don't overwrite our optimistic update
			await queryClient.cancelQueries({ queryKey: queryKeys.seller.orders })

			// Snapshot the previous value for rollback on error
			const previousOrders = queryClient.getQueriesData({
				queryKey: queryKeys.seller.orders,
			})

			// Optimistically update all seller order queries
			queryClient.setQueriesData(
				{ queryKey: queryKeys.seller.orders },
				(old: unknown) => {
					if (!old || typeof old !== 'object') return old

					// Handle paginated response structure
					const oldData = old as {
						result?: {
							data?: Array<{ id: number; status: string }>
						}
					}

					if (oldData.result?.data && Array.isArray(oldData.result.data)) {
						return {
							...oldData,
							result: {
								...oldData.result,
								data: oldData.result.data.map(order =>
									order.id === id
										? {
												...order,
												status: data.status,
												...(data.trackingNumber && {
													trackingNumber: data.trackingNumber,
												}),
											}
										: order,
								),
							},
						}
					}

					return old
				},
			)

			// Return a context object with the snapshotted value
			return { previousOrders }
		},
		onSuccess: () => {
			toast.success('Order status updated successfully!')
		},
		onError: (error, _variables, context) => {
			// Rollback to the previous value on error
			if (context?.previousOrders) {
				context.previousOrders.forEach(([queryKey, data]) => {
					queryClient.setQueryData(queryKey, data)
				})
			}
			handleAxiosError(error)
		},
		onSettled: () => {
			// Always refetch after error or success to ensure server state
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.orders })
		},
	})
}

// Analytics Hooks (BE uses auth to identify seller, no sellerId needed)
// All require auth guard to prevent 401 errors for unauthenticated users
export function useGetSellerStats(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.stats(period),
		queryFn: () => getSellerStats(period),
		enabled: isLoggedIn,
	})
}

export function useGetTopProducts(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.topProducts(period),
		queryFn: () => getTopProducts(period),
		enabled: isLoggedIn,
	})
}

export function useGetTrafficSources(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.trafficSources(period),
		queryFn: () => getTrafficSources(period),
		enabled: isLoggedIn,
	})
}

export function useGetConversionFunnel(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.conversionFunnel(period),
		queryFn: () => getConversionFunnel(period),
		enabled: isLoggedIn,
	})
}

export function useGetCustomerInsights(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.customerInsights(period),
		queryFn: () => getCustomerInsights(period),
		enabled: isLoggedIn,
	})
}

export function useGetRevenueTrend(period: AnalyticsPeriod = '30d') {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.seller.analytics.revenueTrend(period),
		queryFn: () => getRevenueTrend(period),
		enabled: isLoggedIn,
	})
}

export function useApplyForProSeller() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: applyForProSeller,
		onSuccess: () => {
			toast.success(
				'PRO application submitted! We will review within 2-3 business days.',
			)
			queryClient.invalidateQueries({ queryKey: ['proApplicationStatus'] })
			router.push(routes.seller.dashboard)
		},
		onError: error => handleAxiosError(error),
	})
}

export function useGetProApplicationStatus() {
	return useQuery({
		queryKey: ['proApplicationStatus'],
		queryFn: getProApplicationStatus,
		staleTime: 1000 * 60 * 5, // 5 minutes - status doesn't change often
	})
}

/**
 * Bulk upload books mutation.
 * Returns upload results without auto-navigating - the component should handle
 * showing results and letting the user decide when to navigate.
 */
export function useBulkUploadBooks() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: bulkUploadBooks,
		onSuccess: data => {
			const successCount = data.result?.successCount || 0
			const failureCount = data.result?.failureCount || 0
			
			if (failureCount === 0) {
				// All succeeded
				toast.success(`Successfully uploaded ${successCount} books!`)
			} else if (successCount === 0) {
				// All failed
				const firstError = data.result?.errors?.[0]?.message || 'Unknown error'
				toast.error(`Upload failed. ${firstError}`)
			} else {
				// Partial success - show both counts
				toast.warn(
					`Uploaded ${successCount} books successfully. ${failureCount} failed.`,
					{ autoClose: 5000 }
				)
			}
			
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.listings })
			// NOTE: No auto-navigation - let component show results modal first
		},
		onError: error => handleAxiosError(error),
	})
}

// Promotion Hooks
export function useGetPromotions() {
	return useQuery({
		queryKey: queryKeys.seller.promotions,
		queryFn: getPromotions,
	})
}

export function useGetPromotion(id: number) {
	return useQuery({
		queryKey: [...queryKeys.seller.promotion, id],
		queryFn: () => getPromotion(id),
		enabled: !!id,
	})
}

export function useCreatePromotion() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createPromotion,
		onSuccess: () => {
			toast.success('Promotion created successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.promotions })
			router.push(routes.seller.promotions)
		},
		onError: error => handleAxiosError(error),
	})
}

export function useUpdatePromotion() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, data }: { id: number; data: UpdatePromotionDto }) =>
			updatePromotion(id, data),
		onSuccess: () => {
			toast.success('Promotion updated successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.promotions })
			router.push(routes.seller.promotions)
		},
		onError: error => handleAxiosError(error),
	})
}

/**
 * Toggle promotion status (ACTIVE ↔ PAUSED) without navigation.
 * Use this for inline pause/resume buttons on the promotions list.
 */
export function useTogglePromotionStatus() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, status }: { id: number; status: 'ACTIVE' | 'PAUSED' }) =>
			updatePromotion(id, { status }),
		onSuccess: (_data, variables) => {
			const action = variables.status === 'PAUSED' ? 'Paused' : 'Resumed'
			toast.success(`Promotion ${action.toLowerCase()} successfully!`)
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.promotions })
		},
		onError: error => handleAxiosError(error),
	})
}

export function useDeletePromotion() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deletePromotion,
		onSuccess: () => {
			toast.success('Promotion deleted successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.promotions })
		},
		onError: error => handleAxiosError(error),
	})
}

// Public seller profile hooks
export function useGetSellerProfile(sellerSlug: string) {
	return useQuery({
		queryKey: queryKeys.seller.profile(sellerSlug),
		queryFn: () => getSellerProfile(sellerSlug),
		enabled: !!sellerSlug,
	})
}

export function useGetSellerProfileListings(sellerSlug: string) {
	return useQuery({
		queryKey: queryKeys.seller.profileListings(sellerSlug),
		queryFn: () => getSellerProfileListings(sellerSlug),
		enabled: !!sellerSlug,
	})
}

export function useGetSellerProfileReviews(sellerSlug: string) {
	return useQuery({
		queryKey: queryKeys.seller.profileReviews(sellerSlug),
		queryFn: () => getSellerProfileReviews(sellerSlug),
		enabled: !!sellerSlug,
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Payout Hooks (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

import { getSellerBalance, getPayoutHistory, requestPayout } from '@/services/seller'
import type { PayoutRequest } from '@/lib/@types/seller.type'

export function useGetSellerBalance() {
	return useQuery({
		queryKey: queryKeys.seller.balance,
		queryFn: getSellerBalance,
	})
}

export function useGetPayoutHistory(page = 1, limit = 10) {
	return useQuery({
		queryKey: queryKeys.seller.payoutHistory(page, limit),
		queryFn: () => getPayoutHistory(page, limit),
	})
}

export function useRequestPayout() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (data: PayoutRequest) => requestPayout(data),
		onSuccess: () => {
			toast.success('Payout request submitted successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.balance })
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.payoutHistoryBase })
		},
		onError: error => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Settings Hooks (F2 Backend Migration - Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

import { SellerSettingsUpdateRequest } from '@/lib/@types/seller.type'
import { getSellerSettings, updateSellerSettings } from '@/services/seller'

export function useGetSellerSettings() {
	return useQuery({
		queryKey: queryKeys.seller.settings,
		queryFn: getSellerSettings,
	})
}

export function useUpdateSellerSettings() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (data: SellerSettingsUpdateRequest) => updateSellerSettings(data),
		onSuccess: () => {
			toast.success('Settings saved successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.seller.settings })
		},
		onError: error => handleAxiosError(error),
	})
}

