import { useQuery } from '@tanstack/react-query'
import { bookService, BooksResponse } from '@/services/books'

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
