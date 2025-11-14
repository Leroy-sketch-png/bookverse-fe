import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type {
	BooksResponse,
	GetBooksParams,
	ReviewsListResponse,
	CreateReviewDto,
	ReviewResponse,
	UpdateReviewDto,
} from '@/lib/types'

export const getBooks = async (
	params?: GetBooksParams,
): Promise<BooksResponse> => {
	try {
		const requestParams = {
			page: 0,
			limit: 20,
			...params,
		}

		const { data } = await api.get<BooksResponse>(apiEndpoints.book.getBooks, {
			params: requestParams,
		})
		return data
	} catch (error: any) {
		console.error('Error fetching books:', error)
		throw error
	}
}

export const getTrendingBooks = async (): Promise<BooksResponse> => {
	return getBooks({ page: 0, limit: 6 })
}

export const getAIPicks = async (): Promise<BooksResponse> => {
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
		apiEndpoints.book.reviews.create(data.bookId),
		{ rating: data.rating, comment: data.comment },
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

