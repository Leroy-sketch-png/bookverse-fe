'use client'

import { useEffect, useState } from 'react'
import { Listing, GetListingsParams, PaginationMeta } from '@/lib/@types'
import { getBooks } from '@/services/books'

export const useBooks = ({
	q,
	category_id,
	page = 0,
	limit = 20,
}: GetListingsParams = {}) => {
	const [books, setBooks] = useState<Listing[]>([])
	const [pagination, setPagination] = useState<PaginationMeta | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchBooks = async () => {
			try {
				setLoading(true)
				const res = await getBooks({
					q,
					category_id,
					page,
					limit,
				})

				setBooks(res.data)
				setPagination(res.meta)
			} catch {
				setError('Failed to fetch books')
			} finally {
				setLoading(false)
			}
		}

		fetchBooks()
	}, [q, category_id, page, limit])

	return {
		books,
		pagination,
		loading,
		error,
	}
}
