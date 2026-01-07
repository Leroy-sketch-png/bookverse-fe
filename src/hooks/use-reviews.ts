/**
 * Review Hooks — Transaction-Based (Marketplace Model)
 *
 * Reviews are on ORDER ITEMS (verified purchases), NOT on books.
 * They build SELLER TRUST in the marketplace.
 *
 * See: vision/API_CONTRACTS.md §7 Reviews (Transaction-Based)
 */

import { queryKeys } from '@/configs/query-keys'
import { CreateReviewDto, UpdateReviewDto } from '@/lib/@types'
import { handleAxiosError } from '@/lib/utils'
import {
	createReview,
	deleteReview,
	getListingReviews,
	getListingRatingStats,
	getSellerReviews,
	getSellerRatingStats,
	markReviewHelpful,
	removeHelpfulVote,
	updateReview,
	ReviewsQueryParams,
} from '@/services/reviews'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

// ─────────────────────────────────────────────────────────────────────────────
// Fetch Reviews
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get reviews for a specific listing.
 */
export function useGetListingReviews(
	listingId: number,
	params?: ReviewsQueryParams
) {
	return useQuery({
		queryKey: queryKeys.listings.reviews(listingId),
		queryFn: () => getListingReviews(listingId, params),
		enabled: !!listingId,
	})
}

/**
 * Get reviews for a specific seller.
 */
export function useGetSellerReviews(
	sellerId: number,
	params?: ReviewsQueryParams
) {
	return useQuery({
		queryKey: queryKeys.seller.reviews(sellerId),
		queryFn: () => getSellerReviews(sellerId, params),
		enabled: !!sellerId,
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Rating Stats
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get rating statistics for a listing.
 */
export function useGetListingRatingStats(listingId: number) {
	return useQuery({
		queryKey: queryKeys.listings.rating(listingId),
		queryFn: () => getListingRatingStats(listingId),
		enabled: !!listingId,
	})
}

/**
 * Get rating statistics for a seller.
 */
export function useGetSellerRatingStats(sellerId: number) {
	return useQuery({
		queryKey: queryKeys.seller.rating(sellerId),
		queryFn: () => getSellerRatingStats(sellerId),
		enabled: !!sellerId,
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Create Review (for delivered order items)
// ─────────────────────────────────────────────────────────────────────────────

interface CreateReviewVariables {
	orderId: number
	orderItemId: number
	listingId: number // For cache invalidation
	sellerId: number // For cache invalidation
	data: CreateReviewDto
}

export function useCreateReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (variables: CreateReviewVariables) =>
			createReview(variables.orderId, variables.orderItemId, variables.data),
		onSuccess: (_data, variables) => {
			toast.success('Review submitted successfully!')
			// Invalidate both listing and seller reviews
			queryClient.invalidateQueries({
				queryKey: queryKeys.listings.reviews(variables.listingId),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.seller.reviews(variables.sellerId),
			})
			// Invalidate order to update review status
			queryClient.invalidateQueries({
				queryKey: queryKeys.orders.detail(variables.orderId),
			})
		},
		onError: error => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Update/Delete Reviews
// ─────────────────────────────────────────────────────────────────────────────

interface UpdateReviewVariables {
	reviewId: number
	listingId: number
	sellerId: number
	data: UpdateReviewDto
}

export function useUpdateReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (variables: UpdateReviewVariables) =>
			updateReview(variables.reviewId, variables.data),
		onSuccess: (_data, variables) => {
			toast.success('Review updated successfully!')
			queryClient.invalidateQueries({
				queryKey: queryKeys.listings.reviews(variables.listingId),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.seller.reviews(variables.sellerId),
			})
		},
		onError: error => handleAxiosError(error),
	})
}

interface DeleteReviewVariables {
	reviewId: number
	listingId: number
	sellerId: number
}

export function useDeleteReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (variables: DeleteReviewVariables) =>
			deleteReview(variables.reviewId),
		onSuccess: (_data, variables) => {
			toast.success('Review deleted successfully!')
			queryClient.invalidateQueries({
				queryKey: queryKeys.listings.reviews(variables.listingId),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.seller.reviews(variables.sellerId),
			})
		},
		onError: error => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpful Votes
// ─────────────────────────────────────────────────────────────────────────────

interface HelpfulVoteVariables {
	reviewId: number
	listingId: number
	sellerId: number
}

export function useMarkReviewHelpful() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (variables: HelpfulVoteVariables) =>
			markReviewHelpful(variables.reviewId),
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({
				queryKey: queryKeys.listings.reviews(variables.listingId),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.seller.reviews(variables.sellerId),
			})
		},
		onError: error => handleAxiosError(error),
	})
}

export function useRemoveHelpfulVote() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (variables: HelpfulVoteVariables) =>
			removeHelpfulVote(variables.reviewId),
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({
				queryKey: queryKeys.listings.reviews(variables.listingId),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.seller.reviews(variables.sellerId),
			})
		},
		onError: error => handleAxiosError(error),
	})
}
