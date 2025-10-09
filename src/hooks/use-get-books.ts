import { useQuery } from '@tanstack/react-query'
import bookService from '@/services/books'
import type { BooksResponse } from '@/lib/types'

export const useGetTrendingBooks = () => {
	return useQuery<BooksResponse>({
		queryKey: ['books', 'trending'],
		queryFn: () => bookService.getTrendingBooks(),
	})
}

export const useGetAIPicks = () => {
	return useQuery<BooksResponse>({
		queryKey: ['books', 'ai-picks'],
		queryFn: () => bookService.getAIPicks(),
	})
}
