'use client'

import BookSlide from '@/components/BookSlide'
import { Listing } from '@/lib/@types'
import { useMemo, useState } from 'react'
import Pagination from './Pagination'

type Props = {
	books: Listing[]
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
			<p className='text-center text-sm text-parchment0 mt-10'>No books found</p>
		)
	}

	return (
		<div className='space-y-8'>
			<div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
				{paginatedBooks.map((listing) => (
					<BookSlide key={listing.id} listing={listing} />
				))}
			</div>

			{totalPages > 1 && (
				<Pagination page={page} totalPages={totalPages} onChange={setPage} />
			)}
		</div>
	)
}
