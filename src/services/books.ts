import { apiEndpoints } from '@/configs/apis'
import {
	Book,
	BooksResult,
	CreateReviewDto,
	GetBooksParams,
	ListingDetail,
	ReviewResponse,
	ReviewsListResponse,
	UpdateReviewDto,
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

// Review Services
export const getBookReviews = async (
	bookId: string,
): Promise<ReviewsListResponse> => {
	const response = await api.get<ReviewsListResponse>(
		apiEndpoints.book.reviews.list(bookId),
	)
	return response.data
}

export const createReview = async (
	data: CreateReviewDto,
): Promise<ReviewResponse> => {
	const response = await api.post<ReviewResponse>(
		apiEndpoints.book.reviews.create(String(data.listingId)),
		{ rating: data.rating, comment: data.comment, orderId: data.orderId },
	)
	return response.data
}

export const updateReview = async (
	bookId: string,
	reviewId: string,
	data: UpdateReviewDto,
): Promise<ReviewResponse> => {
	const response = await api.patch<ReviewResponse>(
		apiEndpoints.book.reviews.update(bookId, reviewId),
		data,
	)
	return response.data
}

export const deleteReview = async (
	bookId: string,
	reviewId: string,
): Promise<{ code: number; message: string }> => {
	const response = await api.delete<{ code: number; message: string }>(
		apiEndpoints.book.reviews.delete(bookId, reviewId),
	)
	return response.data
}

export const markReviewHelpful = async (
	bookId: string,
	reviewId: string,
): Promise<ReviewResponse> => {
	const response = await api.post<ReviewResponse>(
		apiEndpoints.book.reviews.helpful(bookId, reviewId),
	)
	return response.data
}
