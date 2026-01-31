/**
 * Promotion types — Vision 2.0
 */

// ─────────────────────────────────────────────────────────────────────────────
// Promotion Status
// ─────────────────────────────────────────────────────────────────────────────

export type PromotionStatus = 'ACTIVE' | 'SCHEDULED' | 'EXPIRED' | 'PAUSED'
export type PromotionType = 'PERCENTAGE' | 'FIXED'

// ─────────────────────────────────────────────────────────────────────────────
// Promotion Entity
// ─────────────────────────────────────────────────────────────────────────────

export interface Promotion {
	id: number
	name: string
	/** @deprecated Use 'type' instead */
	discountType?: PromotionType
	type: PromotionType
	/** @deprecated Use 'value' instead - backend sends 'discountPercentage' */
	discountValue?: number
	discountPercentage?: number
	value: number
	startDate: string
	endDate: string
	status: PromotionStatus
	/** @deprecated Use 'applicableListingIds' instead */
	listingIds?: number[]
	/** Backend sends 'appliedBooks' - kept for compatibility */
	appliedBooks?: number[]
	applicableListingIds?: number[]
	createdAt: string
	updatedAt?: string
	// Analytics fields
	totalRevenue?: number
	itemsSold?: number
	usageCount?: number
	usageLimit?: number
}

// ─────────────────────────────────────────────────────────────────────────────
// API Requests
// ─────────────────────────────────────────────────────────────────────────────

export interface CreatePromotionRequest {
	name: string
	type: PromotionType
	value: number
	startDate: string
	endDate: string
	applicableListingIds: number[]
}

export interface UpdatePromotionRequest {
	name?: string
	type?: PromotionType
	value?: number
	startDate?: string
	endDate?: string
	applicableListingIds?: number[]
	status?: PromotionStatus
}

// ─────────────────────────────────────────────────────────────────────────────
// API Responses
// ─────────────────────────────────────────────────────────────────────────────

export interface PromotionResponse {
	code: number
	result: Promotion
}

export interface PromotionsListResponse {
	code: number
	result: {
		data: Promotion[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
		}
	}
}
