/**
 * Review Service — Transaction-Based (Marketplace Model)
 *
 * Reviews are on ORDER ITEMS (verified purchases), NOT on books.
 * They build SELLER TRUST in the marketplace.
 *
 * See: vision/API_CONTRACTS.md §7 Reviews (Transaction-Based)
 */

import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type {
	CreateReviewDto,
	Review,
	ReviewResponse,
	ReviewsListResponse,
	ReviewStats,
	ReviewStatsResponse,
	UpdateReviewDto,
} from '@/lib/@types/review.type'

// ─────────────────────────────────────────────────────────────────────────────
// Create Review (for delivered order items only)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create a review for a delivered order item.
 *
 * Requirements:
 * - Order must be in DELIVERED status
 * - User must own the order
 * - Cannot review same order item twice
 */
export const createReview = async (
	orderId: number,
	orderItemId: number,
	data: CreateReviewDto
): Promise<Review> => {
	const response = await api.post<ReviewResponse>(
		apiEndpoints.reviews.create(orderId, orderItemId),
		data
	)
	return response.data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Fetch Reviews
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewsQueryParams {
	page?: number
	limit?: number
	sortBy?: 'recent' | 'helpful' | 'highest' | 'lowest'
}

/**
 * Get reviews for a specific listing.
 */
export const getListingReviews = async (
	listingId: number,
	params?: ReviewsQueryParams
): Promise<ReviewsListResponse['result']> => {
	const response = await api.get<ReviewsListResponse>(
		apiEndpoints.reviews.listByListing(listingId),
		{ params }
	)
	return response.data.result
}

/**
 * Get reviews for a specific seller (across all their listings).
 */
export const getSellerReviews = async (
	sellerId: number,
	params?: ReviewsQueryParams
): Promise<ReviewsListResponse['result']> => {
	const response = await api.get<ReviewsListResponse>(
		apiEndpoints.reviews.listBySeller(sellerId),
		{ params }
	)
	return response.data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Rating Stats
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get rating statistics for a listing.
 */
export const getListingRatingStats = async (
	listingId: number
): Promise<ReviewStats> => {
	const response = await api.get<ReviewStatsResponse>(
		apiEndpoints.reviews.listingStats(listingId)
	)
	return response.data.result
}

/**
 * Get rating statistics for a seller (aggregate across all listings).
 */
export const getSellerRatingStats = async (
	sellerId: number
): Promise<ReviewStats> => {
	const response = await api.get<ReviewStatsResponse>(
		apiEndpoints.reviews.sellerStats(sellerId)
	)
	return response.data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Update/Delete Reviews
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Update own review.
 */
export const updateReview = async (
	reviewId: number,
	data: UpdateReviewDto
): Promise<Review> => {
	const response = await api.patch<ReviewResponse>(
		apiEndpoints.reviews.update(reviewId),
		data
	)
	return response.data.result
}

/**
 * Delete own review.
 */
export const deleteReview = async (reviewId: number): Promise<void> => {
	await api.delete(apiEndpoints.reviews.delete(reviewId))
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpful Votes
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Mark a review as helpful.
 * Returns updated helpful count.
 */
export const markReviewHelpful = async (
	reviewId: number
): Promise<{ helpfulCount: number }> => {
	const response = await api.post<{
		code: number
		result: { helpfulCount: number }
	}>(apiEndpoints.reviews.helpful(reviewId))
	return response.data.result
}

/**
 * Remove helpful vote from a review.
 * Returns updated helpful count.
 */
export const removeHelpfulVote = async (
	reviewId: number
): Promise<{ helpfulCount: number }> => {
	const response = await api.delete<{
		code: number
		result: { helpfulCount: number }
	}>(apiEndpoints.reviews.helpful(reviewId))
	return response.data.result
}
