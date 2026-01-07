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
}

export type SellerProfile = {
	id: number
	username: string
	displayName: string
	avatarUrl?: string
	coverImageUrl?: string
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

// Paginated seller orders (alias to SellerOrdersResponse)
export type PaginatedSellerOrdersResponse = {
	code: number
	result: {
		data: Array<{
			id: number
			orderNumber: string
			status: OrderStatus
			buyer: { id: number; name: string }
			items: Array<{
				id: number
				listing: {
					id: number
					book: { title: string; coverImage: string }
					condition: string
				}
				quantity: number
				priceAtPurchase: number
			}>
			summary: { subtotal: number; shipping: number; discount: number; total: number }
			shippingAddress: {
				fullName: string
				phone: string
				addressLine1: string
				addressLine2?: string
				city: string
				postalCode?: string
				country?: string
			}
			createdAt: string
		}>
		meta: {
			page: number
			totalPages: number
			totalItems: number
		}
	}
}
