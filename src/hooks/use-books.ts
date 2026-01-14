'use client'

import { useEffect, useState } from 'react'
import { Listing, PaginationMeta } from '@/lib/@types'
import { getListings, GetListingsParams } from '@/services/listings'

/**
 * Hook to fetch listings (books for sale) from the API.
 * 
 * IMPORTANT: This fetches LISTINGS (seller offers), not abstract BookMeta.
 * Each listing has: book info, seller info, price, condition, stats.
 */
export const useBooks = ({
	q,
	categoryId,
	page = 0,
	size = 20,
}: {
	q?: string
	categoryId?: number
	page?: number
	size?: number
} = {}) => {
	const [books, setBooks] = useState<Listing[]>([])
	const [pagination, setPagination] = useState<PaginationMeta | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchBooks = async () => {
			try {
				setLoading(true)
				const params: GetListingsParams = {
					q,
					categoryId,
					page,
					size,
				}
				const res = await getListings(params)

				setBooks(res.data)
				setPagination(res.meta)
			} catch {
				setError('Failed to fetch books')
			} finally {
				setLoading(false)
			}
		}

		fetchBooks()
	}, [q, categoryId, page, size])

	return {
		books,
		pagination,
		loading,
		error,
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// TanStack Query hooks for book detail
// ─────────────────────────────────────────────────────────────────────────────

import { useQuery } from '@tanstack/react-query'
import queryKeys from '@/configs/query-keys'
import { getBookById } from '@/services/books'

/**
 * Hook to fetch a book with ALL listings from ALL sellers.
 * This is the MARKETPLACE view - allows comparing sellers for the same book.
 * 
 * @param bookId - The book metadata ID (not listing ID)
 */
export function useBookDetail(bookId: number | null) {
	return useQuery({
		queryKey: queryKeys.books.detail(bookId ?? 0),
		queryFn: () => getBookById(bookId!),
		enabled: !!bookId && bookId > 0,
	})
}
