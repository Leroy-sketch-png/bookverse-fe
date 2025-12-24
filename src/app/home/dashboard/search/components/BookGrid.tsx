'use client'

import { useMemo, useState } from 'react'
import BookCard from './BookCard'
import Pagination from './Pagination'
import { Book } from '@/app/home/dashboard/search/data/books'

type Props = {
	books: Book[]
	pageSize?: number
}

export default function BookGrid({ books, pageSize = 8 }: Props) {
	const [page, setPage] = useState(1)

	const totalPages = Math.ceil(books.length / pageSize)

	const paginatedBooks = useMemo(() => {
		const start = (page - 1) * pageSize
		return books.slice(start, start + pageSize)
	}, [books, page, pageSize])

	if (!books.length) {
		return (
			<p className='text-center text-sm text-gray-500 mt-10'>No books found</p>
		)
	}

	return (
		<div className='space-y-8'>
			{/* GRID */}
			<div className='grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4'>
				{paginatedBooks.map((book, i) => (
					<BookCard key={i} book={book} />
				))}
			</div>

			{totalPages > 1 && (
				<Pagination page={page} totalPages={totalPages} onChange={setPage} />
			)}
		</div>
	)
}
