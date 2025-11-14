import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import {
	getBookReviews,
	createReview,
	updateReview,
	deleteReview,
	markReviewHelpful,
} from '@/services/books'
import { handleAxiosError } from '@/lib/utils'
import type { CreateReviewDto, UpdateReviewDto } from '@/lib/types'

export function useGetBookReviews(bookId: string) {
	return useQuery({
		queryKey: ['book-reviews', bookId],
		queryFn: () => getBookReviews(bookId),
		enabled: !!bookId,
	})
}

export function useCreateReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createReview,
		onSuccess: (data, variables) => {
			toast.success('Review submitted successfully!')
			queryClient.invalidateQueries({
				queryKey: ['book-reviews', variables.bookId],
			})
		},
		onError: error => handleAxiosError(error),
	})
}

export function useUpdateReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({
			bookId,
			reviewId,
			data,
		}: {
			bookId: string
			reviewId: string
			data: UpdateReviewDto
		}) => updateReview(bookId, reviewId, data),
		onSuccess: (data, variables) => {
			toast.success('Review updated successfully!')
			queryClient.invalidateQueries({
				queryKey: ['book-reviews', variables.bookId],
			})
		},
		onError: error => handleAxiosError(error),
	})
}

export function useDeleteReview() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ bookId, reviewId }: { bookId: string; reviewId: string }) =>
			deleteReview(bookId, reviewId),
		onSuccess: (data, variables) => {
			toast.success('Review deleted successfully!')
			queryClient.invalidateQueries({
				queryKey: ['book-reviews', variables.bookId],
			})
		},
		onError: error => handleAxiosError(error),
	})
}

export function useMarkReviewHelpful() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ bookId, reviewId }: { bookId: string; reviewId: string }) =>
			markReviewHelpful(bookId, reviewId),
		onSuccess: (data, variables) => {
			queryClient.invalidateQueries({
				queryKey: ['book-reviews', variables.bookId],
			})
		},
		onError: error => handleAxiosError(error),
	})
}
