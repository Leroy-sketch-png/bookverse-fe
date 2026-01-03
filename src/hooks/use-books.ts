'use client'

import { useEffect, useState } from 'react'
import { Book, GetBooksParams } from '@/lib/@types'
import { getBooks } from '@/services/books'
import { Pagination } from '@/lib/@types'

export const useBooks = ({
	q,
	category_id,
	page = 0,
	limit = 20,
}: GetBooksParams = {}) => {
	const [books, setBooks] = useState<Book[]>([])
	const [pagination, setPagination] = useState<Pagination | null>(null)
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
				setPagination(res.pagination)
			} catch (err) {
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
