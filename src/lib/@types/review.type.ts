/**
 * Review types — Vision 2.0
 */

// ─────────────────────────────────────────────────────────────────────────────
// Review Entity
// ─────────────────────────────────────────────────────────────────────────────

export interface Review {
	id: number
	user: {
		id: number
		username: string
		avatar?: string
	}
	rating: number
	comment: string
	helpfulCount: number
	verifiedPurchase: boolean
	createdAt: string
	updatedAt: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Review Stats (for listing/book pages)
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

export interface CreateReviewDto {
	listingId: number
	orderId: number
	rating: number
	comment: string
}

export interface UpdateReviewDto {
	rating?: number
	comment?: string
}

// Aliases for backwards compatibility with existing code
export type CreateReviewRequest = CreateReviewDto
export type UpdateReviewRequest = UpdateReviewDto

// ─────────────────────────────────────────────────────────────────────────────
// API Responses
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewResponse {
	code: number
	result: Review
}

export interface ReviewsListResponse {
	code: number
	result: {
		reviews: Review[]
		stats: ReviewStats
	}
}
