import { Book } from '@/lib/@types'
import { mockBooks } from '@/mocks/data/mockData'
import { useEffect, useState } from 'react'

export const useCategoryBooks = (
	categorySlug: string,
	enabled: boolean = true,
) => {
	const [books, setBooks] = useState<Book[]>([])
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (!enabled || !categorySlug) return

		const fetchData = async () => {
			try {
				setLoading(true)

				const filteredBooks = mockBooks.filter(book =>
					book.categories.some(c => c.slug === categorySlug),
				)

				setBooks(filteredBooks)
			} finally {
				setLoading(false)
			}
		}

		fetchData()
	}, [categorySlug, enabled])

	return { books, loading }
}
