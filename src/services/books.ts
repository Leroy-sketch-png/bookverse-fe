import { apiEndpoints } from '@/configs/apis'
import {
	Book,
	BooksResult,
	GetBooksParams,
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

export const getListingById = async (id: string): Promise<ListingDetail> => {
	const res = await api.get<ApiResponse<ListingDetail>>(apiEndpoints.book.getById(id))
	return res.data.result
}

export const getTrendingBooks = async (): Promise<BooksResult> => {
	return getBooks({ page: 0, limit: 6 })
}

export const getAIPicks = async (): Promise<BooksResult> => {
	return getBooks({ page: 0, limit: 6 })
}

// Note: Review services have moved to reviews.ts
// Reviews are now transaction-based (on order items, not books)
