import { Book } from '@/lib/@types'
import { mockBooks } from '@/mocks/data/mockData'
import { useEffect, useState } from 'react'

export const useRecommendedBooks = (enabled: boolean) => {
	const [books, setBooks] = useState<Book[]>([])
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (!enabled) return

		const fetchData = async () => {
			try {
				setLoading(true)
				// gọi API
				setBooks(mockBooks)
			} finally {
				setLoading(false)
			}
		}

		fetchData()
	}, [enabled])

	return { books, loading }
}
