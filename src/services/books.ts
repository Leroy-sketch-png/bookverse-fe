import { apiEndpoints } from '@/configs/apis'
import {
	BooksResult,
	GetBooksParams,
	BookDetail,
	ListingDetail,
	ApiResponse,
} from '@/lib/@types'
import { api } from '@/lib/axios'

export const getBooks = async (
	params?: GetBooksParams,
): Promise<BooksResult> => {
	const res = await api.get<ApiResponse<BooksResult>>(
		apiEndpoints.book.getBooks,
		{
			params: {
				page: 0,
				limit: 20,
				...params,
			},
		},
	)
	return res.data.result
}

/**
 * Get book detail with ALL listings from ALL sellers
 * This is the MARKETPLACE view - compare sellers for the same book
 */
export const getBookById = async (id: number): Promise<BookDetail> => {
	const res = await api.get<ApiResponse<BookDetail>>(apiEndpoints.book.getById(id))
	return res.data.result
}

/**
 * @deprecated Use getBookById for marketplace view (compare sellers)
 * This returns a single listing, not the book with all listings
 */
export const getListingById = async (id: string): Promise<ListingDetail> => {
	const res = await api.get<ApiResponse<ListingDetail>>(apiEndpoints.listings.get(id))
	return res.data.result
}

export const getTrendingBooks = async (): Promise<BooksResult> => {
	return getBooks({ page: 0, limit: 6 })
}

// NOTE: AI-powered recommendations use services/ai.ts → getRecommendations()
// which calls /api/ai/recommendations — REAL AI with personalization

// Note: Review services have moved to reviews.ts
// Reviews are now transaction-based (on order items, not books)

