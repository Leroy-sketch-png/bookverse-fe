import { apiEndpoints } from '@/configs/apis'
import { ApiResponse, Listing, PaginationMeta } from '@/lib/@types'
import { ListingStatus } from '@/lib/enums'
import { api } from '@/lib/axios'

/**
 * Paginated listings response matching BE PagedResponse<ListingResponse>
 * Uses canonical Listing type from lib/@types (nested structure).
 * 
 * Backend returns: book.title, seller.name, stats.views, photos: string[]
 */
export type ListingsPagedResponse = {
	data: Listing[]
	meta: PaginationMeta
}

// Re-export Listing for backward compatibility during migration
export type { Listing } from '@/lib/@types'
/** @deprecated Use Listing from @/lib/@types instead */
export type ListingItem = Listing

export type GetListingsParams = {
	q?: string // Full-text search query (searches title, author, description)
	sellerId?: number
	bookId?: number
	categoryId?: number
	categorySlug?: string
	authorId?: number // Filter by author ID
	condition?: string // Filter by condition (NEW, LIKE_NEW, GOOD, ACCEPTABLE)
	minPrice?: number // Minimum price filter (AI search integration)
	maxPrice?: number // Maximum price filter (AI search: "under 50000" → maxPrice=50000)
	status?: ListingStatus
	sortBy?: 'createdAt' | 'price' | 'viewCount' | 'soldCount' | 'publishedDate'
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
 * Get new releases (newest books by published date, not listing creation)
 * This shows books that were recently published, not recently listed
 */
export const getNewReleases = async (limit = 10): Promise<ListingsPagedResponse> => {
	return getListings({
		sortBy: 'publishedDate',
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
