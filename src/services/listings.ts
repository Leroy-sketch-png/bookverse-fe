import { apiEndpoints } from '@/configs/apis'
import { ApiResponse, Author, Category } from '@/lib/@types'
import { ListingStatus } from '@/lib/enums'
import { api } from '@/lib/axios'

// Types matching backend PagedResponse<ListingResponse>
export type ListingPhoto = {
	id: number
	url: string
	position: number
	createdAt?: string
}

export type ListingItem = {
	id: number
	// Book information
	bookMetaId: number
	bookTitle: string
	authors: Author[]
	bookCoverImage: string | null
	isbn: string
	// Category
	category: Category | null
	// Seller
	sellerId: number
	sellerName: string
	// Listing details
	titleOverride?: string
	price: number
	originalPrice?: number
	finalPrice: number    // Actual selling price (per Vision API_CONTRACTS.md)
	currency: string
	condition: 'NEW' | 'LIKE_NEW' | 'GOOD' | 'ACCEPTABLE'
	quantity: number
	location: string
	status: ListingStatus
	visibility: boolean
	// Stats
	views: number
	likes: number
	soldCount: number
	// Timestamps
	createdAt: string
	updatedAt: string
	// Photos
	photos: ListingPhoto[]
}

/**
 * Pagination metadata matching BE PagedResponse.PaginationMeta
 */
export type ListingsPaginationMeta = {
	page: number
	totalPages: number
	totalItems: number
	limit: number
	hasNext: boolean
	hasPrev: boolean
}

/**
 * Paginated listings response matching BE PagedResponse<ListingResponse>
 */
export type ListingsPagedResponse = {
	data: ListingItem[]
	meta: ListingsPaginationMeta
}

export type GetListingsParams = {
	q?: string // Full-text search query (searches title, author, description)
	sellerId?: number
	bookId?: number
	categoryId?: number
	categorySlug?: string
	status?: ListingStatus
	sortBy?: 'createdAt' | 'price' | 'viewCount' | 'soldCount'
	sortOrder?: 'asc' | 'desc'
	page?: number
	size?: number
}

/**
 * Fetch paginated listings with filters.
 * Used for homepage sections (new releases, trending, popular, etc.)
 */
export const getListings = async (
	params?: GetListingsParams,
): Promise<ListingsPagedResponse> => {
	const res = await api.get<ApiResponse<ListingsPagedResponse>>(
		apiEndpoints.listings.list,
		{
			params: {
				status: 'ACTIVE', // Only show active listings
				page: 0,
				size: 10,
				...params,
			},
		},
	)
	return res.data.result
}

/**
 * Get new releases (newest listings first)
 */
export const getNewReleases = async (limit = 10): Promise<ListingsPagedResponse> => {
	return getListings({
		sortBy: 'createdAt',
		sortOrder: 'desc',
		size: limit,
	})
}

/**
 * Get trending books (most viewed)
 */
export const getTrendingListings = async (limit = 10): Promise<ListingsPagedResponse> => {
	return getListings({
		sortBy: 'viewCount',
		sortOrder: 'desc',
		size: limit,
	})
}

/**
 * Get popular books (best sellers)
 */
export const getPopularListings = async (limit = 10): Promise<ListingsPagedResponse> => {
	return getListings({
		sortBy: 'soldCount',
		sortOrder: 'desc',
		size: limit,
	})
}

/**
 * Get recommended books (for now: random selection via offset)
 * In future: personalized recommendations via ML
 */
export const getRecommendedListings = async (limit = 10): Promise<ListingsPagedResponse> => {
	// Simple randomization: use a random page offset
	const randomPage = Math.floor(Math.random() * 3)
	return getListings({
		sortBy: 'createdAt',
		sortOrder: 'desc',
		page: randomPage,
		size: limit,
	})
}

/**
 * Get listings by category
 * @param categorySlug - The category slug to filter by
 * @param limit - Number of results to return
 */
export const getListingsByCategory = async (
	categorySlug: string,
	limit = 20,
): Promise<ListingsPagedResponse> => {
	return getListings({
		categorySlug,
		sortBy: 'createdAt',
		sortOrder: 'desc',
		size: limit,
	})
}
