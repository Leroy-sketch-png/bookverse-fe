import {
	BookListing,
	ListingStatus,
	ListingsStats,
	OrdersBreakdown,
	Pagination,
	RatingData,
	RevenueData,
	SalesData,
	ViewsData,
} from '@/lib/@types'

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
	message: string
	result: {
		applicationId: number
		status: 'pending' | 'approved' | 'rejected'
		submittedAt: Date
	}
}

export type ProApplicationStatus =
	| 'pending'
	| 'under_review'
	| 'approved'
	| 'rejected'
	| 'additional_info_needed'

export type ProApplicationStatusResponse = {
	code: number
	message: string
	result: {
		applicationId: number
		status: ProApplicationStatus
		businessName: string
		submittedAt: string
		reviewStartedAt?: string
		reviewedAt?: string
		reason?: string // For rejected applications
		canReapplyAfter?: string // ISO date when user can reapply
	} | null // null if no application exists
}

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

// Public Seller Profile Types
export type SellerProfileListing = {
	id: string
	title: string
	price: number
	image?: string
	condition: string
	rating?: number
	soldCount?: number
	category?: string
}

export type SellerProfileReview = {
	id: string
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
	id: string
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
	message: string
	result: SellerProfile
}

export type SellerProfileListingsResponse = {
	code: number
	message: string
	result: SellerProfileListing[]
}

export type SellerProfileReviewsResponse = {
	code: number
	message: string
	result: {
		reviews: SellerProfileReview[]
		stats: {
			averageRating: number
			totalReviews: number
			ratingDistribution: Record<'5' | '4' | '3' | '2' | '1', number>
		}
	}
}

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
	message: string
	result: SellerStats
}
