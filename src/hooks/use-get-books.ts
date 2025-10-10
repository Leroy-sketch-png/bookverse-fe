import type { BooksResponse } from '@/lib/types'
import { getAIPicks, getTrendingBooks } from '@/services/books'
import { useQuery } from '@tanstack/react-query'

export const useGetTrendingBooks = () => {
	return useQuery<BooksResponse>({
		queryKey: ['books', 'trending'],
		queryFn: () => getTrendingBooks(),
	})
}

export const useGetAIPicks = () => {
	return useQuery<BooksResponse>({
		queryKey: ['books', 'ai-picks'],
		queryFn: getAIPicks,
	})
}
