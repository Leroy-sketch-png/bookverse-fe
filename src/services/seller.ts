import { apiEndpoints } from '@/configs/apis'
import {
	AnalyticsPeriod,
	BookListing,
	BookListingDto,
	BookListingResponse,
	BookListingsResponse,
	BulkBookUploadDto,
	BulkBookUploadResponse,
	ConversionFunnelResponse,
	CreatePromotionDto,
	CustomerInsightsResponse,
	ListingApiResponse,
	PaginatedBookListingsResponse,
	PaginatedListingApiResponse,
	PaginatedSellerOrdersResponse,
	ProApplicationStatusResponse,
	PromotionResponse,
	PromotionsListResponse,
	ProSellerApplicationDto,
	ProSellerApplicationResponse,
	RevenueTrendResponse,
	SellerListingsParams,
	SellerOrdersParams,
	SellerOrdersResponse,
	SellerProfileListingsResponse,
	SellerProfileResponse,
	SellerProfileReviewsResponse,
	SellerRegistrationDto,
	SellerRegistrationResponse,
	SellerStatsResponse,
	TopProductsResponse,
	TrafficSourcesResponse,
	UpdateOrderStatusDto,
	UpdateOrderStatusResponse,
	UpdatePromotionDto,
} from '@/lib/@types'
import { api } from '@/lib/axios'

// ─────────────────────────────────────────────────────────────────────────────
// Transform Functions (Backend → Frontend)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Transform backend ListingResponse (nested structure) to frontend BookListing (flat).
 * Backend: { book: { title, authors }, seller: { id }, stats: { views, sold } }
 * Frontend: { title, author, sellerId, views, sold }
 */
function transformListingApiToBookListing(response: ListingApiResponse): BookListing {
	return {
		id: response.id,
		sellerId: response.seller.id,
		title: response.book?.title || 'Untitled',
		author: response.book?.authors?.map(a => a.name).join(', ') || 'Unknown Author',
		isbn: response.book?.isbn,
		publisher: '', // Not in API response
		publishYear: 0, // Not in API response  
		category: response.category?.name || '',
		condition: response.condition,
		conditionNotes: undefined,
		price: response.price,
		originalPrice: response.originalPrice,
		stock: response.quantity ?? 0,
		sold: response.stats?.soldCount ?? 0,
		views: response.stats?.views ?? 0,
		favorites: response.stats?.favorites ?? 0,
		description: '', // Not in list response
		images: response.photos ?? [],
		status: response.status,
		createdAt: new Date(response.createdAt),
		updatedAt: new Date(response.createdAt), // Not provided separately
	}
}

// ─────────────────────────────────────────────────────────────────────────────

// Helper to convert period string to days number (BE uses 'days' param)
const periodToDays = (period: AnalyticsPeriod): number => {
	switch (period) {
		case '7d': return 7
		case '30d': return 30
		case '90d': return 90
		case '1y': return 365
		default: return 30
	}
}

export const registerAsSeller = async (
	data: SellerRegistrationDto,
): Promise<SellerRegistrationResponse> => {
	// Map FE fields to BE expected format
	const payload = {
		acceptTerms: true, // Always true when form is submitted (termsAccepted validation in form)
		shopName: data.shopName,
		shopDescription: data.shopDescription,
		returnPolicy: data.returnPolicy,
		shippingPolicy: data.shippingPolicy,
		responseTime: data.responseTime,
	}
	const response = await api.patch<SellerRegistrationResponse>(
		apiEndpoints.seller.register,
		payload,
	)
	return response.data
}

export const getSellerListings = async (): Promise<BookListingsResponse> => {
	// Backend returns nested ListingApiResponse[], transform to flat BookListing[]
	const response = await api.get<{ code: number; result: ListingApiResponse[] }>(
		apiEndpoints.seller.sellerListings,
	)
	
	return {
		code: response.data.code,
		result: response.data.result.map(transformListingApiToBookListing),
	}
}

export const getSellerListingsPaginated = async (
	params: SellerListingsParams = {},
): Promise<PaginatedBookListingsResponse> => {
	const queryParams = new URLSearchParams()

	if (params.page) queryParams.append('page', params.page.toString())
	if (params.limit) queryParams.append('limit', params.limit.toString())
	if (params.search) queryParams.append('search', params.search)
	if (params.status && params.status !== 'all')
		queryParams.append('status', params.status)
	if (params.sortBy) queryParams.append('sortBy', params.sortBy)
	if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder)

	const queryString = queryParams.toString()
	const url = queryString
		? `${apiEndpoints.seller.sellerListings}?${queryString}`
		: apiEndpoints.seller.sellerListings

	// Backend returns nested ListingApiResponse, transform to flat BookListing
	const response = await api.get<PaginatedListingApiResponse>(url)
	
	const transformedData = response.data.result.data.map(transformListingApiToBookListing)
	
	return {
		code: response.data.code,
		result: {
			data: transformedData,
			meta: response.data.result.meta,
		},
	}
}

export const createBookListing = async (
	data: BookListingDto,
): Promise<BookListingResponse> => {
	const formData = new FormData()

	formData.append('title', data.title)
	formData.append('author', data.author)
	if (data.isbn) formData.append('isbn', data.isbn)
	if (data.publisher) formData.append('publisher', data.publisher)
	if (data.publishYear) formData.append('publishYear', data.publishYear.toString())
	formData.append('category', data.category)
	// Backend expects UPPERCASE enum: NEW, LIKE_NEW, VERY_GOOD, GOOD, ACCEPTABLE
	formData.append('condition', data.condition.toUpperCase())
	if (data.conditionNotes) formData.append('conditionNotes', data.conditionNotes)
	formData.append('price', data.price.toString())
	if (data.originalPrice) formData.append('originalPrice', data.originalPrice.toString())
	formData.append('stock', data.stock.toString())
	formData.append('description', data.description)
	formData.append('status', data.status || 'ACTIVE')

	data.images.forEach(image => {
		formData.append('images', image)
	})

	const response = await api.post<BookListingResponse>(
		apiEndpoints.seller.createListing,
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	)
	return response.data
}

export const getBookListing = async (
	id: number,
): Promise<BookListingResponse> => {
	const response = await api.get<BookListingResponse>(
		apiEndpoints.seller.listing(id),
	)
	return response.data
}

export const updateBookListing = async (
	id: number,
	data: BookListingDto,
): Promise<BookListingResponse> => {
	const formData = new FormData()

	formData.append('title', data.title)
	formData.append('author', data.author)
	if (data.isbn) formData.append('isbn', data.isbn)
	if (data.publisher) formData.append('publisher', data.publisher)
	if (data.publishYear) formData.append('publishYear', data.publishYear.toString())
	formData.append('category', data.category)
	// Backend expects UPPERCASE enum: NEW, LIKE_NEW, VERY_GOOD, GOOD, ACCEPTABLE
	formData.append('condition', data.condition.toUpperCase())
	formData.append('price', data.price.toString())
	if (data.originalPrice) formData.append('originalPrice', data.originalPrice.toString())
	formData.append('stock', data.stock.toString())
	formData.append('description', data.description)
	if (data.status) formData.append('status', data.status)

	data.images.forEach(image => {
		formData.append('images', image)
	})

	const response = await api.put<BookListingResponse>(
		apiEndpoints.seller.listing(id),
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	)
	return response.data
}

export const deleteBookListing = async (
	id: number,
): Promise<{ code: number; message: string }> => {
	const response = await api.delete<{ code: number; message: string }>(
		apiEndpoints.seller.listing(id),
	)
	return response.data
}

export const getSellerOrders = async (): Promise<SellerOrdersResponse> => {
	const response = await api.get<SellerOrdersResponse>(
		apiEndpoints.seller.orders,
	)
	return response.data
}

export const getSellerOrdersPaginated = async (
	params: SellerOrdersParams = {},
): Promise<PaginatedSellerOrdersResponse> => {
	const queryParams = new URLSearchParams()

	if (params.page) queryParams.append('page', params.page.toString())
	if (params.limit) queryParams.append('limit', params.limit.toString())
	if (params.search) queryParams.append('search', params.search)
	if (params.status && params.status !== 'all')
		queryParams.append('status', params.status)
	if (params.sortBy) queryParams.append('sortBy', params.sortBy)
	if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder)
	if (params.dateRange && params.dateRange !== 'all')
		queryParams.append('dateRange', params.dateRange)

	const queryString = queryParams.toString()
	const url = queryString
		? `${apiEndpoints.seller.orders}?${queryString}`
		: apiEndpoints.seller.orders

	const response = await api.get<PaginatedSellerOrdersResponse>(url)
	return response.data
}

export const updateOrderStatus = async (
	id: number,
	data: UpdateOrderStatusDto,
): Promise<UpdateOrderStatusResponse> => {
	const response = await api.patch<UpdateOrderStatusResponse>(
		apiEndpoints.seller.orderStatus(id),
		data,
	)
	return response.data
}

// Analytics Services (BE uses auth to identify seller)
export const getSellerStats = async (
	period: AnalyticsPeriod = '30d',
): Promise<SellerStatsResponse> => {
	const response = await api.get<SellerStatsResponse>(
		apiEndpoints.seller.analytics.stats,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const getTopProducts = async (
	period: AnalyticsPeriod = '30d',
): Promise<TopProductsResponse> => {
	const response = await api.get<TopProductsResponse>(
		apiEndpoints.seller.analytics.topProducts,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const getTrafficSources = async (
	period: AnalyticsPeriod = '30d',
): Promise<TrafficSourcesResponse> => {
	const response = await api.get<TrafficSourcesResponse>(
		apiEndpoints.seller.analytics.trafficSources,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const getConversionFunnel = async (
	period: AnalyticsPeriod = '30d',
): Promise<ConversionFunnelResponse> => {
	const response = await api.get<ConversionFunnelResponse>(
		apiEndpoints.seller.analytics.conversionFunnel,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const getCustomerInsights = async (
	period: AnalyticsPeriod = '30d',
): Promise<CustomerInsightsResponse> => {
	const response = await api.get<CustomerInsightsResponse>(
		apiEndpoints.seller.analytics.customerInsights,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const getRevenueTrend = async (
	period: AnalyticsPeriod = '30d',
): Promise<RevenueTrendResponse> => {
	const response = await api.get<RevenueTrendResponse>(
		apiEndpoints.seller.analytics.revenueTrend,
		{
			params: { days: periodToDays(period) },
		},
	)
	return response.data
}

export const applyForProSeller = async (
	data: ProSellerApplicationDto,
): Promise<ProSellerApplicationResponse> => {
	const formData = new FormData()

	// Append basic fields
	formData.append('businessName', data.businessName)
	formData.append('businessAddress', data.businessAddress)
	formData.append('businessPhone', data.businessPhone)
	formData.append('taxId', data.taxId)
	formData.append('businessDescription', data.businessDescription)

	// Append optional fields
	if (data.businessLicenseNumber) {
		formData.append('businessLicenseNumber', data.businessLicenseNumber)
	}
	if (data.yearsInBusiness !== undefined) {
		formData.append('yearsInBusiness', data.yearsInBusiness.toString())
	}
	if (data.monthlyInventory !== undefined) {
		formData.append('monthlyInventory', data.monthlyInventory.toString())
	}

	// Append documents
	data.documents?.forEach(doc => {
		formData.append('documents', doc)
	})

	const response = await api.post<ProSellerApplicationResponse>(
		apiEndpoints.seller.pro.apply,
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	)
	return response.data
}

export const getProApplicationStatus =
	async (): Promise<ProApplicationStatusResponse> => {
		const response = await api.get<ProApplicationStatusResponse>(
			apiEndpoints.seller.pro.status,
		)
		return response.data
	}

export const bulkUploadBooks = async (
	books: BulkBookUploadDto[],
): Promise<BulkBookUploadResponse> => {
	const response = await api.post<BulkBookUploadResponse>(
		apiEndpoints.seller.bulkUpload,
		{ books },
	)
	return response.data
}

// Promotion Services
export const getPromotions = async (): Promise<PromotionsListResponse> => {
	const response = await api.get<PromotionsListResponse>(
		apiEndpoints.seller.promotions.list,
	)
	return response.data
}

export const getPromotion = async (id: number): Promise<PromotionResponse> => {
	const response = await api.get<PromotionResponse>(
		apiEndpoints.seller.promotions.get(id),
	)
	return response.data
}

export const createPromotion = async (
	data: CreatePromotionDto,
): Promise<PromotionResponse> => {
	const response = await api.post<PromotionResponse>(
		apiEndpoints.seller.promotions.create,
		data,
	)
	return response.data
}

export const updatePromotion = async (
	id: number,
	data: UpdatePromotionDto,
): Promise<PromotionResponse> => {
	const response = await api.patch<PromotionResponse>(
		apiEndpoints.seller.promotions.update(id),
		data,
	)
	return response.data
}

export const deletePromotion = async (
	id: number,
): Promise<{ code: number; message: string }> => {
	const response = await api.delete<{ code: number; message: string }>(
		apiEndpoints.seller.promotions.delete(id),
	)
	return response.data
}

// Public Seller Profile Services
export const getSellerProfile = async (
	sellerSlug: string,
): Promise<SellerProfileResponse> => {
	const response = await api.get<SellerProfileResponse>(
		apiEndpoints.seller.profile.info(sellerSlug),
	)
	return response.data
}

export const getSellerProfileListings = async (
	sellerSlug: string,
): Promise<SellerProfileListingsResponse> => {
	const response = await api.get<SellerProfileListingsResponse>(
		apiEndpoints.seller.profile.listings(sellerSlug),
	)
	return response.data
}

export const getSellerProfileReviews = async (
	sellerSlug: string,
): Promise<SellerProfileReviewsResponse> => {
	const response = await api.get<SellerProfileReviewsResponse>(
		apiEndpoints.seller.profile.reviews(sellerSlug),
	)
	return response.data
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Payout Services (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

import { BalanceResponse, PayoutRequest, PayoutResponse, PayoutsListResponse, SellerSettingsResponse, SellerSettingsUpdateRequest } from '@/lib/@types/seller.type'

export const getSellerBalance = async (): Promise<BalanceResponse> => {
	const response = await api.get<BalanceResponse>(apiEndpoints.payouts.balance)
	return response.data
}

export const getPayoutHistory = async (page = 1, limit = 10): Promise<PayoutsListResponse> => {
	const response = await api.get<PayoutsListResponse>(apiEndpoints.payouts.list, {
		params: { page, limit },
	})
	return response.data
}

export const requestPayout = async (data: PayoutRequest): Promise<PayoutResponse> => {
	const response = await api.post<PayoutResponse>(apiEndpoints.payouts.request, data)
	return response.data
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Settings Services (F2 Backend Migration - Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

export const getSellerSettings = async (): Promise<SellerSettingsResponse> => {
	const response = await api.get<SellerSettingsResponse>(apiEndpoints.seller.settings)
	return response.data
}

export const updateSellerSettings = async (
	data: SellerSettingsUpdateRequest,
): Promise<SellerSettingsResponse> => {
	const response = await api.patch<SellerSettingsResponse>(apiEndpoints.seller.settings, data)
	return response.data
}
