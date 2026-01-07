/**
 * Review types — Transaction-Based (Marketplace Model)
 * 
 * Reviews are on ORDER ITEMS (verified purchases), NOT on books.
 * They build SELLER TRUST in the marketplace.
 * 
 * See: vision/API_CONTRACTS.md §7 Reviews (Transaction-Based)
 */

// ─────────────────────────────────────────────────────────────────────────────
// Review Entity (Transaction-Based)
// ─────────────────────────────────────────────────────────────────────────────

export interface Review {
	id: number
	rating: number
	comment: string
	verifiedPurchase: boolean // Always true - only delivered orders can review
	helpfulCount: number
	createdAt: string
	updatedAt: string

	// Reviewer info (privacy-safe)
	reviewerName: string // "John D." format
	reviewerInitials: string // "JD" for avatar placeholder
	reviewerAvatarUrl?: string

	// Links to marketplace entities
	listingId: number
	sellerId: number

	// Current user context
	isCurrentUserReview: boolean
	userHasVotedHelpful: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Review Stats (Seller/Listing ratings)
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewStats {
	averageRating: number
	totalReviews: number
	ratingDistribution: {
		5: number
		4: number
		3: number
		2: number
		1: number
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// API Requests
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create review for a delivered order item.
 * orderId and orderItemId are path params, not body.
 * 
 * Endpoint: POST /orders/:orderId/items/:orderItemId/review
 */
export interface CreateReviewDto {
	rating: number // 1-5
	comment: string // min 10, max 1000 chars
}

export interface UpdateReviewDto {
	rating?: number
	comment?: string
}

// Aliases for backwards compatibility
export type CreateReviewRequest = CreateReviewDto
export type UpdateReviewRequest = UpdateReviewDto

// ─────────────────────────────────────────────────────────────────────────────
// API Responses (wrapped in ApiResponse)
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewResponse {
	code: number
	result: Review
}

export interface ReviewsListResponse {
	code: number
	result: {
		data: Review[]
		meta: {
			page: number
			limit: number
			totalItems: number
			totalPages: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

export interface ReviewStatsResponse {
	code: number
	result: ReviewStats
}
