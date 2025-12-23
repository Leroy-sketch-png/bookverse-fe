import { AccountTypeEnum, RoleEnum } from '@/lib/enums'

export type SignInDto = {
	emailOrUsername: string
	password: string
}

export type SignUpDto = {
	email: string
	password: string
	username: string
}

export type SignInResponse = {
	code: number
	message: string
	result: {
		token: string
		authenticated: boolean
		lastLogin: Date
		user: {
			id: number
			username: string
			email: string
			enabled: boolean
			roles: {
				id: number
				name: RoleEnum
			}[]
		}
	}
}

export type User = {
	id: number
	userId: number
	fullName: string
	location: string
	accountType: string
	preferences: string
}

export type SignUpResponse = {
	code: number
	message: string
	result: string
}

export type VerifyOtpDto = {
	email: string
	otp: string
}

export type VerifyOtpResponse = {
	code: number
	message: string
	result: string
}

export type SendOtpDto = {
	email: string
}

export type SendOtpResponse = {
	code: number
	message: string
	result: string
}

export type SignInGoogleDto = {
	idToken: string
	accessToken?: string
	refreshToken?: string
}

export type SignInGoogleResponse = SignInResponse

export type RefreshTokenDto = {
	token: string
}

export type RefreshTokenResponse = SignInResponse

export type ChangePasswordDto = {
	email: string
	otp: string
	password: string
	confirmPassword: string
}

export type ChangePasswordResponse = SignInResponse

export type GetMeResponse = {
	code: number
	message: string
	result: User
}

export type SetupProfileDto = {
	fullName: string
	location: string
	accountType: AccountTypeEnum
	preferences: string
	phoneNumber: string
	bio?: string
}

export type SetupProfileResponse = GetMeResponse

export interface Book {
	id: string
	title: string
	price: number
	coverImage?: string
	author: string
	category?: string
}

export interface Pagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

export interface BooksResult {
	pagination: Pagination
	data: Book[]
}

export interface BooksResponse {
	code: number
	message: string
	result: BooksResult
}

export interface GetBooksParams {
	q?: string
	author_id?: string
	category_id?: string
	page?: number
	limit?: number
}

// Seller Types
export type SellerRegistrationDto = {
	shopName: string
	shopDescription: string
	returnPolicy: string
	shippingPolicy: string
	responseTime: string
}

export type SellerRegistrationResponse = {
	code: number
	message: string
	result: {
		id: number
		shopName: string
		status: string
	}
}

// PRO Seller Types
export type ProSellerApplicationDto = {
	businessName: string
	businessAddress: string
	businessPhone: string
	taxId: string
	businessLicenseNumber?: string
	businessDescription: string
	yearsInBusiness?: number
	monthlyInventory?: number
	documents?: File[] // Business license, tax docs (optional for demo)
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

export type BookListingDto = {
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	description: string
	images: File[]
	status?: 'active' | 'draft'
}

export type BulkBookUploadDto = {
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	description: string
}

export type BulkBookUploadResponse = BookListingsResponse

export type BookListing = {
	id: string
	sellerId: number
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	conditionNotes?: string
	price: number
	originalPrice?: number
	stock: number
	sold: number
	views?: number // Optional: total page views
	favorites?: number // Optional: users who added to wishlist
	description: string
	images: string[]
	status: 'active' | 'out_of_stock' | 'draft'
	createdAt: Date
	updatedAt: Date
}

export type BookListingResponse = {
	code: number
	message: string
	result: BookListing
}

export type BookListingsResponse = {
	code: number
	message: string
	result: BookListing[]
}

// Paginated seller listings
export type SellerListingsParams = {
	page?: number
	limit?: number
	search?: string
	status?: 'all' | 'active' | 'out_of_stock' | 'draft'
	sortBy?: 'createdAt' | 'price' | 'stock' | 'sold' | 'title'
	sortOrder?: 'asc' | 'desc'
}

export type SellerListingsResult = {
	listings: BookListing[]
	pagination: Pagination
}

export type PaginatedBookListingsResponse = {
	code: number
	message: string
	result: SellerListingsResult
}

export type SellerOrder = {
	id: string
	orderNumber: string
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
	buyerName: string
	buyerEmail: string
	shippingAddress: {
		street: string
		city: string
		state: string
		zipCode: string
	}
	books: Array<{
		listingId: string
		title: string
		image: string
		quantity: number
		price: number
	}>
	totalPrice: number
	trackingNumber?: string
	shippedAt?: Date
	createdAt: Date
	updatedAt: Date
}

export type SellerOrdersResponse = {
	code: number
	message: string
	result: SellerOrder[]
}

export type UpdateOrderStatusDto = {
	status: 'processing' | 'shipped'
	trackingNumber?: string
}

export type UpdateOrderStatusResponse = {
	code: number
	message: string
	result: SellerOrder
}

// Paginated Orders Types
export type SellerOrdersParams = {
	page?: number
	limit?: number
	search?: string
	status?:
		| 'all'
		| 'pending'
		| 'processing'
		| 'shipped'
		| 'delivered'
		| 'cancelled'
	sortBy?: 'createdAt' | 'totalPrice' | 'orderNumber'
	sortOrder?: 'asc' | 'desc'
	dateRange?: '7d' | '30d' | '3mo' | 'all'
}

export type PaginatedSellerOrdersResponse = {
	code: number
	message: string
	result: {
		orders: SellerOrder[]
		pagination: {
			total: number
			page: number
			limit: number
			has_next: boolean
		}
	}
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

// Analytics Types
export type AnalyticsPeriod = '7d' | '30d' | '90d' | '1y'

export type RevenueData = {
	total: number
	trend: number
	byDay: Array<{
		date: string
		amount: number
	}>
}

export type SalesData = {
	total: number
	trend: number
	byDay: Array<{
		date: string
		count: number
	}>
}

export type OrdersBreakdown = {
	pending: number
	processing: number
	shipped: number
	delivered: number
	cancelled?: number
}

export type ListingsStats = {
	active: number
	outOfStock: number
	pending: number
	total: number
}

export type ViewsData = {
	total: number
	trend: number
	uniqueVisitors?: number
}

export type RatingData = {
	average: number
	count: number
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

export type ProductPerformance = {
	productId: string
	title: string
	imageUrl?: string
	price: number
	sales: number
	revenue: number
	views: number
	conversionRate: number
}

export type TopProductsResponse = {
	code: number
	message: string
	result: ProductPerformance[]
}

export type TrafficSource = {
	source: 'direct' | 'organic' | 'social' | 'referral' | 'email'
	percentage: number
	visits: number
}

export type TrafficSourcesData = {
	sources: TrafficSource[]
	totalTraffic: number
	bounceRate: number
}

export type TrafficSourcesResponse = {
	code: number
	message: string
	result: TrafficSourcesData
}

export type ConversionFunnelStep = {
	stage: 'views' | 'wishlist' | 'cart' | 'checkout' | 'purchase'
	count: number
	conversionRate: number
}

export type ConversionFunnelData = {
	steps: ConversionFunnelStep[]
	overallConversionRate: number
}

export type ConversionFunnelResponse = {
	code: number
	message: string
	result: ConversionFunnelData
}

export type CustomerInsights = {
	totalCustomers: number
	repeatCustomers: number
	repeatRate: number
	newCustomers: number
	newCustomersTrend: number
	avgLifetimeValue: number
	topRegions: Array<{
		region: string
		orders: number
		percentage: number
	}>
}

export type CustomerInsightsResponse = {
	code: number
	message: string
	result: CustomerInsights
}

// Revenue Trend Types
export type RevenueTrendDataPoint = {
	date: string // Format: "YYYY-MM-DD"
	revenue: number
	orders: number
}

export type RevenueTrend = {
	data: RevenueTrendDataPoint[]
	summary: {
		totalRevenue: number
		averageRevenue: number
		peakDay: {
			date: string
			revenue: number
		}
		trend: number // Percentage change vs previous period
	}
}

export type RevenueTrendResponse = {
	code: number
	message: string
	result: RevenueTrend
}

// Promotion Types
export type PromotionStatus = 'active' | 'scheduled' | 'expired' | 'paused'

export type Promotion = {
	id: string
	name: string
	discountPercentage: number
	startDate: string // ISO date string
	endDate: string // ISO date string
	status: PromotionStatus
	appliedBooks: string[] // Book listing IDs
	createdAt: string
	updatedAt: string
	totalRevenue?: number
	itemsSold?: number
}

export type CreatePromotionDto = {
	name: string
	discountPercentage: number
	startDate: string
	endDate: string
	appliedBooks: string[]
}

export type UpdatePromotionDto = Partial<CreatePromotionDto> & {
	status?: PromotionStatus
}

export type PromotionResponse = {
	code: number
	message: string
	result: Promotion
}

export type PromotionsListResponse = {
	code: number
	message: string
	result: Promotion[]
}

// Review Types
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
export interface RecommendedBook {
	id: string
	title: string
	author: string
	coverUrl: string
	reason?: string // lý do gợi ý (optional)
}
