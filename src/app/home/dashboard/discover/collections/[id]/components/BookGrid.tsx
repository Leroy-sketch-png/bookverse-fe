'use client'

import BookSlide from '@/components/BookSlide'
import { Button } from '@/components/ui/button'
import { Book } from '@/lib/@types'
import { useState } from 'react'

interface BookGridProps {
	books: Book[]
	onRemove?: (id: string) => void
	itemsPerPage?: number
}

const BookGrid = ({ books, itemsPerPage = 5 }: BookGridProps) => {
	const [page, setPage] = useState(1)

	const totalPages = Math.ceil(books.length / itemsPerPage)
	const startIndex = (page - 1) * itemsPerPage
	const currentBooks = books.slice(startIndex, startIndex + itemsPerPage)

	return (
		<section>
			<section className='relative'>
				<div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
					{currentBooks.map(book => (
						<BookSlide book={book} key={book.id} />
					))}
				</div>

				{totalPages > 1 && (
					<div className='mt-8 flex items-center justify-center gap-4'>
						<Button
							variant='outline'
							disabled={page === 1}
							onClick={() => setPage(p => p - 1)}
						>
							Previous
						</Button>

						<span className='text-sm text-slate-600'>
							Page {page} / {totalPages}
						</span>

						<Button
							variant='outline'
							disabled={page === totalPages}
							onClick={() => setPage(p => p + 1)}
						>
							Next
						</Button>
					</div>
				)}
			</section>
		</section>
	)
}

export default BookGrid
