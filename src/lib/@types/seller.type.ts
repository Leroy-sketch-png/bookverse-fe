/**
 * Seller types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import {
	BookListing,
	ListingsStats,
	OrdersBreakdown,
	Pagination,
	RatingData,
	RevenueData,
	SalesData,
	ViewsData,
} from '@/lib/@types'
import { ListingStatus } from '@/lib/enums'
import { type SellerOrder } from './order.type'

// ─────────────────────────────────────────────────────────────────────────────
// PRO Seller Application (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type ApplicationStatus = 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'

export type ProSellerApplicationDto = {
	businessName: string
	businessAddress: string
	businessPhone: string
	taxId: string
	businessLicenseNumber?: string
	businessDescription: string
	yearsInBusiness?: number
	monthlyInventory?: number
	documents?: File[]
}

export type ProSellerApplicationResponse = {
	code: number
	result: {
		applicationId: number
		status: ApplicationStatus
		submittedAt: string
	}
}

/**
 * @deprecated Use ApplicationStatus (UPPERCASE)
 */
export type ProApplicationStatus =
	| 'pending'
	| 'under_review'
	| 'approved'
	| 'rejected'
	| 'additional_info_needed'

export type ProApplicationStatusResponse = {
	code: number
	result: {
		applicationId: number
		status: ApplicationStatus
		businessName: string
		submittedAt: string
		reviewStartedAt?: string
		reviewedAt?: string
		reason?: string
		canReapplyAfter?: string
	} | null
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Listings Query
// ─────────────────────────────────────────────────────────────────────────────

export type SellerListingsParams = {
	page?: number
	limit?: number
	search?: string
	status?: 'all' | ListingStatus
	sortBy?: 'createdAt' | 'price' | 'stock' | 'sold' | 'title'
	sortOrder?: 'asc' | 'desc'
}

export type SellerListingsResult = {
	listings: BookListing[]
	pagination: Pagination
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Orders Query (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

import { OrderStatus } from './order.type'

export type SellerOrdersParams = {
	page?: number
	limit?: number
	search?: string
	status?: 'all' | OrderStatus
	sortBy?: 'createdAt' | 'total' | 'orderNumber'
	sortOrder?: 'asc' | 'desc'
	dateRange?: 'all' | 'today' | 'week' | 'month' | 'year'
}

// ─────────────────────────────────────────────────────────────────────────────
// Public Seller Profile (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type SellerProfileListing = {
	id: number
	title: string
	price: number
	image?: string
	condition: string
	rating?: number
	soldCount?: number
	category?: string
}

export type SellerProfileReview = {
	id: number
	reviewerName: string
	reviewerInitials?: string
	rating: number
	comment: string
	createdAt: string
	verifiedPurchase: boolean
}

export type SellerProfileStats = {
	totalSales: number
	averageRating: number
	totalReviews: number
	fulfillmentRate: number
	responseTime: string
	repeatBuyerRate?: number
	membershipDuration?: string
	/** True if fulfillmentRate and responseTime are calculated from actual order data */
	statsVerified?: boolean
}

export type SellerProfile = {
	id: number
	username: string
	displayName: string
	avatarUrl?: string
	bio?: string
	location?: string
	memberSince: string
	isVerified: boolean
	isProSeller: boolean
	badge?: string
	stats: SellerProfileStats
	tags?: string[]
}

export type SellerProfileResponse = {
	code: number
	result: SellerProfile
}

export type SellerProfileListingsResponse = {
	code: number
	result: SellerProfileListing[]
}

export type SellerProfileReviewsResponse = {
	code: number
	result: {
		reviews: SellerProfileReview[]
		stats: {
			averageRating: number
			totalReviews: number
			ratingDistribution: Record<'5' | '4' | '3' | '2' | '1', number>
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Dashboard Stats (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type SellerStats = {
	revenue: RevenueData
	sales: SalesData
	orders: OrdersBreakdown
	listings: ListingsStats
	views: ViewsData
	rating: RatingData
	avgOrderValue?: number
	conversionRate?: number
	wishlistAdds?: {
		total: number
		trend: number
	}
}

export type SellerStatsResponse = {
	code: number
	result: SellerStats
}

// ─────────────────────────────────────────────────────────────────────────────
// Backend API Response Types (matches ListingResponse.java)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * What the backend ACTUALLY returns for listings.
 * Uses nested structures per Vision API_CONTRACTS.md §Listings.
 * This differs from the legacy flat BookListing type used in the UI.
 */
export type ListingApiResponse = {
	id: number
	book: {
		id: number
		title: string
		authors: Array<{ id: number; name: string }>
		isbn?: string
		coverImage?: string
	}
	category?: {
		id: number
		name: string
		slug: string
	}
	seller: {
		id: number
		username: string
		name: string
		avatar?: string
		isPro: boolean
		rating?: number
	}
	price: number
	originalPrice?: number
	finalPrice?: number
	condition: string
	status: ListingStatus
	quantity: number
	photos: string[]
	stats: {
		views: number
		favorites: number
		soldCount: number
	}
	createdAt: string
}

/**
 * Paginated response wrapper for listing API responses
 */
export type PaginatedListingApiResponse = {
	code: number
	result: {
		data: ListingApiResponse[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Type Aliases (for service layer compatibility)
// ─────────────────────────────────────────────────────────────────────────────

// Listing types

/**
 * DTO for creating/updating listings. Images are File[] for upload.
 */
export type BookListingDto = {
	title: string
	author: string
	isbn?: string
	publisher?: string
	publishYear?: number
	category: string
	condition: string
	conditionNotes?: string
	price: number
	originalPrice?: number
	stock: number
	description: string
	images: File[]
	status?: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'SOLD_OUT' | 'DELETED'
}

export type BookListingResponse = {
	code: number
	result: BookListing
}
export type BookListingsResponse = {
	code: number
	result: BookListing[]
}
export type PaginatedBookListingsResponse = {
	code: number
	result: {
		data: BookListing[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

// Bulk upload types

/**
 * Single book entry for bulk upload
 */
export type BulkBookEntry = {
	title: string
	author?: string
	isbn?: string
	publisher?: string
	publishYear?: number
	category?: string
	condition: string
	price: number
	stock?: number
	quantity?: number
	description?: string
	categoryId?: number
}

/**
 * Request DTO for bulk upload (array of books)
 */
export type BulkBookUploadDto = BulkBookEntry

export type BulkBookUploadResponse = {
	code: number
	result: {
		successCount: number
		failureCount: number
		listings: BookListing[]
		errors?: Array<{
			index: number
			rowNumber: number
			title: string
			message: string
		}>
	}
}

// Promotion types — aligned with Vision 2.0
export type CreatePromotionDto = {
	name: string
	type: 'PERCENTAGE' | 'FIXED'
	value: number
	startDate: string
	endDate: string
	applicableListingIds: number[]
}
export type UpdatePromotionDto = Partial<CreatePromotionDto> & {
	status?: 'ACTIVE' | 'PAUSED'
}

// Order status update types
export type UpdateOrderStatusDto = {
	status: string
	trackingNumber?: string
	carrier?: string
	note?: string
}
export type UpdateOrderStatusResponse = {
	code: number
	message?: string
	result: {
		id: number
		status: string
		updatedAt: string
	}
}

// Paginated seller orders - matches backend SellerOrderResponse structure
export type PaginatedSellerOrdersResponse = {
	code: number
	result: {
		data: SellerOrder[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Payout Types (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

export type PayoutStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

export type Payout = {
	id: number
	amount: number
	status: PayoutStatus
	method: string
	externalReference: string | null
	createdAt: string
	paidAt: string | null
	rejectionReason?: string | null  // Admin-provided reason when payout is rejected
	// Seller info (populated for admin view)
	sellerId?: number
	sellerUsername?: string
	sellerDisplayName?: string | null
	sellerEmail?: string
}

export type SellerBalance = {
	totalEarnings: number
	pendingBalance: number
	processingPayouts: number
	completedPayouts: number
	availableForPayout: number
	commissionRate: number
	minPayoutAmount: number // Minimum payout threshold from backend
}

export type PayoutRequest = {
	amount: number
	method: string
}

export type BalanceResponse = {
	code: number
	result: SellerBalance
}

export type PayoutResponse = {
	code: number
	result: Payout
}

export type PayoutsListResponse = {
	code: number
	result: {
		data: Payout[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Settings (Vision 2.0 - F2 Backend Migration)
// ─────────────────────────────────────────────────────────────────────────────

export type ShippingSettings = {
	standardShipping: boolean
	expressShipping: boolean
	localPickup: boolean
	freeShippingThreshold: number
	freeShippingEnabled: boolean
}

export type NotificationSettings = {
	emailNewOrder: boolean
	emailOrderShipped: boolean
	emailLowStock: boolean
	emailWeeklyReport: boolean
	pushNewOrder: boolean
	pushMessages: boolean
}

export type PrivacySettings = {
	showPhone: boolean
	allowMessages: boolean
	showStats: boolean
}

export type SellerSettingsDto = {
	id?: number
	shipping: ShippingSettings
	notifications: NotificationSettings
	privacy: PrivacySettings
	updatedAt?: string
}

export type SellerSettingsUpdateRequest = {
	shipping?: Partial<ShippingSettings>
	notifications?: Partial<NotificationSettings>
	privacy?: Partial<PrivacySettings>
}

export type SellerSettingsResponse = {
	code: number
	result: SellerSettingsDto
}
