import { RecommendedBook } from '@/lib/@types'
import { useEffect, useState } from 'react'

export const useRecommendedBooks = (enabled: boolean) => {
	const [books, setBooks] = useState<RecommendedBook[]>([])
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (!enabled) return

		const fetchData = async () => {
			try {
				setLoading(true)

				// TODO: thay bằng API recommendation thật
				const mockData: RecommendedBook[] = [
					{
						id: '1',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Robert C. Martin',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Popular in Software Engineering',
					},
					{
						id: '2',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Don Norman',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Recommended for UX lovers',
					},
					{
						id: '3',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'James Clear',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Best seller this month',
					},
					{
						id: '4',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Cal Newport',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Readers also liked',
					},
					{
						id: '5',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Martin Fowler',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Because you viewed Clean Code',
					},
					{
						id: '6',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Martin Fowler',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Because you viewed Clean Code',
					},
					{
						id: '7',
						title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
						author: 'Martin Fowler',
						coverUrl: '/images/books/it/clean-code.jpg',
						reason: 'Because you viewed Clean Code',
					},
				]

				setBooks(mockData)
			} finally {
				setLoading(false)
			}
		}

		fetchData()
	}, [enabled])

	return { books, loading }
}
