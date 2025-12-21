import { useState, useEffect } from 'react'

export interface Book {
	id: string
	title: string
	author: string
	cover: string
	rating: number
	price: number
	category: string
	discount?: number
}

export const useBooks = () => {
	const [books, setBooks] = useState<Book[]>([])

	useEffect(() => {
		const mockBooks: Book[] = [
			{
				id: '1',
				title: 'The Psychology of Money',
				author: 'Morgan Housel',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.5,
				price: 24.99,
				discount: 20,
				category: 'Business',
			},
			{
				id: '2',
				title: 'Atomic Habits',
				author: 'James Clear',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.8,
				price: 19.99,
				category: 'Self-Help',
			},
			{
				id: '3',
				title: 'The Midnight Library',
				author: 'Matt Haig',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.3,
				price: 22.99,
				discount: 15,
				category: 'Fiction',
			},
			{
				id: '4',
				title: 'Deep Work',
				author: 'Cal Newport',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.6,
				price: 26.99,
				category: 'Productivity',
			},
			{
				id: '5',
				title: 'Project Hail Mary',
				author: 'Andy Weir',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.7,
				price: 28.99,
				discount: 25,
				category: 'Science Fiction',
			},
			{
				id: '6',
				title: 'Sapiens',
				author: 'Yuval Noah Harari',
				cover: '/images/books/it/clean-code.jpg',
				rating: 4.4,
				price: 21.99,
				discount: 10,
				category: 'History',
			},
		]

		setBooks(mockBooks)
	}, [])

	return { books }
}
