export type Review = {
	id: string
	bookId: string
	userId: number
	userName: string
	userAvatar?: string
	rating: number // 1-5 stars
	comment: string
	createdAt: string
	updatedAt: string
	helpful: number // helpful count
	verified: boolean // verified purchase
}

export type CreateReviewDto = {
	bookId: string
	/**
	 * Required by vision (verified purchase). Optional until BE requires it.
	 */
	orderId?: string
	rating: number
	comment: string
}

export type UpdateReviewDto = {
	rating?: number
	comment?: string
}

export type ReviewResponse = {
	code: number
	message: string
	result: Review
}

export type ReviewsListResponse = {
	code: number
	message: string
	result: {
		reviews: Review[]
		stats: {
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
	}
}
