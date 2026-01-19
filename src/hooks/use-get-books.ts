import { BooksResult } from '@/lib/@types'
import { getTrendingBooks } from '@/services/books'
import { useQuery } from '@tanstack/react-query'

export const useGetTrendingBooks = () => {
	return useQuery<BooksResult>({
		queryKey: ['books', 'trending'],
		queryFn: () => getTrendingBooks(),
	})
}

// NOTE: AI Picks uses useRecommendations from hooks/use-ai.ts
// which calls /api/ai/recommendations — REAL AI, not fake getBooks()
