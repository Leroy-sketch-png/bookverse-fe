import { Book } from '@/lib/@types'
import { mockBooks } from '@/mocks/data/mockData'
import { useEffect, useState } from 'react'

export const useBooks = () => {
	const [books, setBooks] = useState<Book[]>([])

	useEffect(() => {
		setBooks(mockBooks)
	}, [])

	return { books }
}
